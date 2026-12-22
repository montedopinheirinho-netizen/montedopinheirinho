"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { ADMIN_EMAIL } from "../../../lib/site-config";

// Página aberta a partir do link "Esqueci-me da palavra-passe" (e de
// confirmação). O Supabase cria a sessão a partir do link; aqui o
// Francisco define a nova palavra-passe.
export default function Redefinir() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    let alive = true;
    const check = async () => {
      const { data } = await supabase.auth.getSession();
      if (!alive) return;
      if (data.session?.user?.email?.toLowerCase() === ADMIN_EMAIL) setReady(true);
    };
    check();
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user?.email?.toLowerCase() === ADMIN_EMAIL) setReady(true);
    });
    const t = setTimeout(() => {
      if (alive && !ready) {
        setMsg({ ok: false, text: "Este link já não é válido ou expirou. Volta ao login e pede um novo em «Esqueci-me da palavra-passe»." });
      }
    }, 4000);
    return () => { alive = false; sub.subscription.unsubscribe(); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (password.length < 8) { setMsg({ ok: false, text: "A palavra-passe deve ter pelo menos 8 caracteres." }); return; }
    if (password !== password2) { setMsg({ ok: false, text: "As palavras-passe não coincidem." }); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { setMsg({ ok: false, text: "Não foi possível guardar. Pede um novo link e tenta outra vez." }); return; }
    setMsg({ ok: true, text: "Palavra-passe definida. A entrar no admin…" });
    setTimeout(() => router.push("/admin"), 800);
  }

  const input = "w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white text-base rounded-none";
  return (
    <main className="max-w-md mx-auto px-4 py-14">
      <h1 className="text-xl font-light uppercase tracking-widest text-[#084063] text-center mb-8">Nova palavra-passe</h1>
      <form onSubmit={submit} className="bg-white border border-stone-200 p-6 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Nova palavra-passe</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} autoComplete="new-password" disabled={!ready} />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Repetir</label>
          <input type="password" required value={password2} onChange={(e) => setPassword2(e.target.value)} className={input} autoComplete="new-password" disabled={!ready} />
        </div>
        {msg && <p className={`text-sm font-light px-3 py-2 ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
        <button disabled={busy || !ready} className="w-full py-3.5 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase disabled:opacity-50">
          {ready ? "Guardar palavra-passe" : "A verificar o link…"}
        </button>
        <a href="/admin/login" className="block text-center text-xs text-stone-500 underline font-light">Voltar ao login</a>
      </form>
    </main>
  );
}
