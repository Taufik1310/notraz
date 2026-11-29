"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL!;


export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: f.get("email"), password: f.get("password") }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.errors?.email?.[0] ?? json.message ?? "Login gagal");
      localStorage.setItem("notraz_token", json.token);
      localStorage.setItem("notraz_role", json.user.role);
      router.replace("/admin");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 bg-paper p-8">
        <h1 className="text-xl font-bold uppercase">Admin Login</h1>
        <input name="email" type="email" required placeholder="Email" aria-label="Email" className="w-full border border-steel/30 px-3 py-2" />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" className="w-full border border-steel/30 px-3 py-2" />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full bg-ink py-2.5 font-bold uppercase text-paper disabled:opacity-50">
          {loading ? "Memproses…" : "Masuk"}
        </button>
      </form>
    </div>
  );
}