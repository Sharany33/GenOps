"use client";
// i just have to use use client at the top of the file and it will act as client side rendering and allow me to use react hooks
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
// in nextjs we use useRouter from next/navigation instead of rect-router-dom and
import axios from "axios";
export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        username: "",
        email: "",
        password: ""
    });

    const onLogin = async () => {
    }
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-3xl font-semibold text-black dark:text-zinc-50 ">Login</h1>
            <hr/>
            <div className="bg-white p-2 rounded shadow-md dark:bg-zinc-800 gap-4">
                <div className="grid grid-cols-2 items-center justify-center gap-2 border border-zinc-100 p-4 rounded">
                    <label htmlFor="username">Username</label>
                    <input type="text" value={user.username} id="username" placeholder="username" onChange={(e) => setUser({ ...user, username: e.target.value })}></input>
                    <label htmlFor="email">Email</label>
                    <input type="text" value={user.email} id="email" placeholder="email" onChange={(e) => setUser({ ...user, email: e.target.value })}></input>
                    <label htmlFor="password">Password</label>
                    <input type="password" value={user.password} id="password" placeholder="password" onChange={(e) => setUser({ ...user, password: e.target.value })}></input>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={onLogin}>Login</button>
                    <Link href="/signup" className="text-blue-500 hover:underline">"yaa thats what i thought go back and create account"</Link>
                </div>
            </div>
        </div>
    )
}