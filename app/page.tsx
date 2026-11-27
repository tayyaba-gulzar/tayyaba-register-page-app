'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const FIXED_EMAIL = "tayyabagulzar@gmail.com";

  const validName = fullName.trim().length >= 3;
  const validPassword = password === "tayyaba"; // <-- YE FIX KIYA HAI
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  function handleSubmit(e: any) {
    e.preventDefault();
    if (!validName) return alert("characters must be greater than 3");
    if (!emailValid) return alert("Write correct email");
    if (email !== FIXED_EMAIL) return alert(`only allowed: ${FIXED_EMAIL}`);
    if (!validPassword) return alert("Password must be tayyaba");
    
    alert(`Registered!\nName: ${fullName}\nEmail: ${email}`);
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen bg-linear-to-br from-purple-700 to-pink-500 items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="grid w-full max-w-md gap-4 rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Create Account</h1>
        <div className="grid gap-2">
          <label>Full Name</label>
          <input type="text" className="rounded border p-3" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          {fullName && !validName && <p className="text-red-500 text-sm">Name must be larger than three characters</p>}
        </div>
        <div className="grid gap-2">
          <label>Email</label>
          <input type="email" className="rounded border p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="grid gap-2">
          <label>Password</label>
          <input type="password" className="rounded border p-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {password && !validPassword && <p className="text-red-500 text-sm">Password must be tayyaba</p>}
        </div>
        <button type="submit" className="mt-2 w-full rounded-lg bg-red-800 p-3 font-bold text-white">Register</button>
      </form>
    </main>
  );
}