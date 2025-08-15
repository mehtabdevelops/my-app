"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState(null);
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    const r = await fetch("/api/signup", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ name, email, password })
    });
    if (!r.ok) {
      const d = await r.json().catch(()=>({error:"Signup failed"}));
      setErr(d.error || "Signup failed");
      return;
    }
    router.push("/login");
  }

  return (
    <main className="min-h-screen grid place-items-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3 bg-white p-6 rounded-xl shadow">
        <h1 className="text-xl font-semibold">Sign up</h1>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full p-2 rounded bg-black text-white">Create account</button>
      </form>
    </main>
  );
}