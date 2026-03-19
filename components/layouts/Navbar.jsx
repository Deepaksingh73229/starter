"use client";

import { useEffect, useState } from "react";
import Link from 'next/link'
// import { signIn } from "next-auth/react";
// import { useSession, signOut } from "next-auth/react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Stethoscope } from "lucide-react";
import Profile from "@/components/layouts/navbar/Profile";
// import { useAppDispatch, useAppSelector } from "@/lib/store/hooks/index";
// import { setSessions, addSession } from "@/lib/store/features/sessionSlice";


// import logo from "@/app/icon0.svg"

export default function Navbar() {
    const [auth, setAuth] = useState(false);
    // const dispatch = useAppDispatch();

    // useEffect(() => {
    //     const fetchSessions = async () => {
    //         const response = await fetch('/api/session', {
    //             method: 'GET'
    //         });

    //         const { sessionsData } = await response.json()
    //         console.log("Session Details: ", sessionsData)

    //         dispatch(setSessions(sessionsData));

    //         // console.log("All Sessions are: ", sessions)
    //     }

    //     fetchSessions()
    // }, [])

    return (
        <nav className="place-self-center w-full max-w-4xl fixed top-3 z-50 border rounded-4xl border-black/20 dark:border-gray-800 bg-white/10 dark:bg-neutral-950/50 backdrop-blur-lg">
            <div className="flex items-center justify-between px-5 py-1.5">
                <Link href="/" className="text-sky-600">
                    <Stethoscope />
                </Link>

                <p className="font-sans font-black text-neutral-500 dark:text-neutral-400">Starter Pack</p>

                <div className=" flex items-center gap-5">
                    <ThemeToggle />

                    <Profile />

                    {/* <Button asChild className="font-mono font-semibold rounded-3xl bg-neutral-100/20 hover:bg-neutral-100/10 border text-neutral-700 dark:text-neutral-100">
                        <Link href="/login">Sign In</Link>
                    </Button> */}
                </div>
            </div>
        </nav>
    );
}