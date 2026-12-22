"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { ADMIN_EMAIL } from "../../../lib/site-config";

type Mode = "entrar" | "primeira" | "esqueci";

export default function AdminLogin() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("entrar");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const isAdmin = email.trim().toLowerCase() === ADMIN_EMAIL;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    // Só o email do Francisco pode entrar/registar-se. Para os outros,
    // mensagem genérica (não revela qual é o email autorizado).
    if (mode !== "esqueci" && !isAdmin) {
      setMsg({ ok: false, text: "Este email não tem acesso ao admin." });
      return;
    }
    setBusy(true);
    try {
      if (mode === "entrar") {
        const { error } = await supabase.auth.signInWithPassword({
          email: ADMIN_EMAIL, password,
        });
        if (error) throw new Error("Email ou palavra-passe incorretos. Se é a primeira vez, usa «Primeira vez — definir palavra-passe».");
        router.push("/admin");
      } else if (mode === "primeira") {
        if (password.length < 8) throw new Error("A palavra-passe deve ter pelo menos 8 caracteres.");
        if (password !== password2) throw new Error("As palavras-passe não coincidem.");
        const { data, error } = await supabase.auth.signUp({
          email: ADMIN_EMAIL, password,
          options: { emailRedirectTo: `${window.location.origin}/admin/login` },
        });
        if (error) throw new Error("Não foi possível criar o acesso. Se já tens conta, entra normalmente ou usa «Esqueci-me da palavra-passe».");
        if (data.session) {
          router.push("/admin");
        } else {
          setMsg({ ok: true, text: `Conta criada. Enviámos um email de confirmação para ${ADMIN_EMAIL} — abre-o, toca no link e depois entra aqui com a palavra-passe que definiste.` });
          setMode("entrar");
        }
      } else {
        // Esqueci-me: só envia para o email do admin; resposta sempre
        // igual, para não revelar se outros emails existem.
        if (isAdmin) {
          await supabase.auth.resetPasswordForEmail(ADMIN_EMAIL, {
            redirectTo: `${window.location.origin}/admin/redefinir`,
          });
        }
        setMsg({ ok: true, text: "Se esse email tiver acesso, vais receber um link para definir uma nova palavra-passe. Verifica a caixa de entrada (e o spam)." });
      }
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Algo correu mal. Tenta outra vez." });
    } finally {
      setBusy(false);
    }
  }

  const input = "w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white text-base rounded-none";
  const tab = (m: Mode, label: string) => (
    <button type="button" onClick={() => { setMode(m); setMsg(null); }}
      className={`flex-1 px-2 py-2.5 text-[11px] uppercase tracking-widest ${mode === m ? "bg-[#084063] text-white" : "bg-white text-stone-600 border border-stone-200"}`}>
      {label}
    </button>
  );

  return (
    <main className="max-w-md mx-auto px-4 py-14">
      <h1 className="text-xl font-light uppercase tracking-widest text-[#084063] text-center mb-2">Admin</h1>
      <p className="text-sm text-stone-600 font-light text-center mb-8">Monte do Pinheirinho — gestão do website</p>
      <div className="flex gap-2 mb-6">
        {tab("entrar", "Entrar")}
        {tab("primeira", "Primeira vez")}
        {tab("esqueci", "Esqueci-me")}
      </div>
      <form onSubmit={submit} className="bg-white border border-stone-200 p-6 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} autoComplete="email" />
        </div>
        {mode !== "esqueci" && (
          <div>
            <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">
              {mode === "primeira" ? "Definir palavra-passe" : "Palavra-passe"}
            </label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input}
              autoComplete={mode === "primeira" ? "new-password" : "current-password"} />
          </div>
        )}
        {mode === "primeira" && (
          <div>
            <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Repetir palavra-passe</label>
            <input type="password" required value={password2} onChange={(e) => setPassword2(e.target.value)} className={input} autoComplete="new-password" />
            <p className="text-xs text-stone-500 font-light mt-2">
              Na primeira vez defines aqui a tua palavra-passe. Depois recebes um email de confirmação — toca no link e entra.
            </p>
          </div>
        )}
        {mode === "esqueci" && (
          <p className="text-xs text-stone-500 font-light">Enviamos um link para definires uma nova palavra-passe.</p>
        )}
        {msg && (
          <p className={`text-sm font-light px-3 py-2 ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>
        )}
        <button disabled={busy} className="w-full py-3.5 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase disabled:opacity-50">
          {busy ? "Aguarda…" : mode === "entrar" ? "Entrar" : mode === "primeira" ? "Criar acesso" : "Enviar link de reposição"}
        </button>
        {mode === "entrar" && (
          <button type="button" onClick={() => setMode("esqueci")} className="w-full text-xs text-stone-500 underline font-light">
            Esqueci-me da palavra-passe
          </button>
        )}
      </form>
    </main>
  );
}
