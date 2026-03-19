import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "@/lib/db";
import { User } from "@/models/user";
import { Profile } from "@/models/profile";

// ─── Environment validation ───────────────────────────────────────────────────
// Fail loudly at startup rather than at runtime inside a callback.

const requiredEnvVars = [
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "NEXTAUTH_SECRET",
];

for (const key of requiredEnvVars) {
    if (!process.env[key]) {
        throw new Error(`[Auth] Missing required environment variable: ${key}`);
    }
}

async function findOrCreateUser(googleProfile) {
    await connectDB();

    let user = await User.findOne({ email: googleProfile.email });

    if (!user) {
        // Create User + Profile in one logical operation.
        // If Profile.create fails we delete the User to avoid orphaned records.
        user = await User.create({
            email: googleProfile.email,
            firstName: googleProfile.given_name,
            lastName: googleProfile.family_name ?? "",
            image: googleProfile.picture ?? "",
            lastLoginAt: new Date(),
        });

        try {
            await Profile.create({ userId: user._id });
        } catch (profileErr) {
            // Roll back the User to keep data consistent
            await User.findByIdAndDelete(user._id);
            throw new Error(
                `[Auth] Profile creation failed, rolled back User: ${profileErr.message}`
            );
        }
    } else {
        // Refresh mutable fields that Google owns
        user.image = googleProfile.picture ?? user.image;
        user.lastLoginAt = new Date();
        await user.save();
    }

    return user;
}


export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                    // Request only the scopes your app actually needs
                    scope: "openid email profile",
                },
            },
        }),
    ],

    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60,     // 30 days
        updateAge: 24 * 60 * 60,        // re-issue token once per day
    },

    // ── JWT ───────────────────────────────────────────────────────────────────

    jwt: {
        // Tokens are signed (and optionally encrypted) using NEXTAUTH_SECRET.
        // No extra config needed — NextAuth handles key derivation automatically.
        maxAge: 30 * 24 * 60 * 60,
    },

    // ── Pages ─────────────────────────────────────────────────────────────────

    pages: {
        signIn: "/login",
        error: "/login",     // ?error=... query param is appended automatically
    },

    // ── Callbacks ─────────────────────────────────────────────────────────────

    callbacks: {

        /**
         * signIn
         * Gate keeper — returning false aborts the sign-in flow.
         * Runs before jwt/session, so we upsert the user here and
         * attach the DB id to the account object for the jwt callback.
         */
        async signIn({ account, profile }) {
            // Only handle the Google provider
            if (account?.provider !== "google") return true;

            // Require a verified Google email
            if (!profile?.email_verified) {
                console.warn("[Auth] Sign-in rejected: email not verified", profile?.email);
                return false;
            }

            try {
                const user = await findOrCreateUser(profile);
                // Stash the DB _id on the account object so the jwt
                // callback can read it without an extra DB round-trip.
                account._dbId = user._id.toString();
                account._role = user.role;
                return true;
            } catch (err) {
                console.error("[Auth] signIn callback error:", err.message);
                // Returning a string redirects to /login?error=<string>
                return `/login?error=DatabaseError`;
            }
        },

        /**
         * jwt
         * Runs after signIn. Persists custom claims into the encrypted token.
         * Only enriched on the initial sign-in (when `account` is present).
         */
        async jwt({ token, account }) {
            if (account) {
                // account._dbId was set in the signIn callback above
                token.id = account._dbId;
                token.role = account._role;
            }
            return token;
        },

        /**
         * session
         * Exposes a safe subset of the token to the client.
         * Never put sensitive fields (e.g. access tokens) here.
         */
        async session({ session, token }) {
            if (token?.id) {
                session.user.id = token.id;
                session.user.role = token.role ?? "Client";
            }
            return session;
        },
    },

    // ── Events (fire-and-forget, non-blocking) ────────────────────────────────

    events: {
        async signOut({ token }) {
            // Optional: record sign-out timestamp
            if (!token?.id) return;
            try {
                await connectDB();
                await User.findByIdAndUpdate(token.id, { lastLoginAt: new Date() });
            } catch (err) {
                console.error("[Auth] signOut event error:", err.message);
            }
        },
    },

    // ── Misc ──────────────────────────────────────────────────────────────────

    secret: process.env.NEXTAUTH_SECRET,

    // Set to true only during active development — leaks token details to logs
    debug: process.env.NODE_ENV === "development",
};