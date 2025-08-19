"use client";
import { useState } from "react";
import { api } from "@/lib/api";
export default function LoginPage() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [msg, setMsg] = useState<string | null>(null);
const onSubmit = async (e: React.FormEvent) => {
e.preventDefault();
try {
const res = await api<{ token: string }>("/auth/login", { method: "POST",
body: JSON.stringify({ email, password }) });
localStorage.setItem("token", res.token);
setMsg(" ;("تم تسجيل الدخول
} catch (e: any) {
setMsg(e.message);
}
};
return (
<form onSubmit={onSubmit} className="max-w-md mx-auto space-y-4">
<h1 className="text-2xl font-bold"> الدخول تسجيل </h1>
<input className="w-full border rounded-xl px-3 py-2" placeholder="email"
value={email} onChange={e => setEmail(e.target.value)} />
<input className="w-full border rounded-xl px-3 py-2" type="password"
placeholder="password" value={password} onChange={e =>
setPassword(e.target.value)} />
<button className="px-5 py-3 rounded-xl bg-black text-white"> دخول </button>
{msg && <p className="text-sm text-gray-600">{msg}</p>}
</form>
);
}