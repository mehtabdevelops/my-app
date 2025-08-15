"use client";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const role = session?.user?.role;

  return (
    <header className="border-b bg-white">
      <nav className="max-w-5xl mx-auto flex items-center justify-between p-3">
        <Link href="/" className="font-semibold">Techstore</Link>
        <div className="flex items-center gap-3">
          <Link href="/" className="hover:underline">Products</Link>
          {role === "admin" && <Link href="/admin" className="hover:underline">Admin</Link>}
          {!session
            ? <button onClick={()=>signIn()} className="px-3 py-1 rounded bg-black text-white">Login</button>
            : <button onClick={()=>signOut()} className="px-3 py-1 rounded border">Logout</button>}
        </div>
      </nav>
    </header>
  );
}