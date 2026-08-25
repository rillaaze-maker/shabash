"use client";

import { motion } from "motion/react";
import { KeyRound, Loader2 } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/Button";
import { saveToken } from "@/lib/admin";
import { adminLogin } from "@/lib/data";

export function PasswordGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!password || pending) return;

    setPending(true);
    setError(null);

    try {
      // Verified by PHP — a wrong password never gets a token.
      const token = await adminLogin(password);
      saveToken(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود.");
      setPending(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center px-5 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <form
          onSubmit={submit}
          className="rounded-card border border-line bg-paper p-7 text-center shadow-soft sm:p-9"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blush-mist">
            <KeyRound className="h-6 w-6 text-blush" />
          </div>

          <h1 className="mt-6 text-2xl font-black">پنل تالار</h1>
          <p className="mt-2.5 text-sm leading-7 text-ink-soft">
            برای دیدن مراسم‌ها و مدیریت عکس‌ها رمز عبور را وارد کنید.
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(null);
            }}
            placeholder="رمز عبور"
            autoFocus
            dir="ltr"
            className="mt-7 h-13 w-full rounded-2xl border border-line px-4 text-center transition-colors placeholder:text-ink-soft/50 focus:border-blush focus:outline-none"
          />

          {error ? (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm font-bold text-blush-deep"
            >
              {error}
            </motion.p>
          ) : null}

          <Button type="submit" disabled={pending} size="lg" className="mt-6 w-full">
            {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : "ورود"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
