
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isSignup) {
        const { data, error: signupError } =
          await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: {
                full_name: fullName.trim(),
              },
              emailRedirectTo: `${window.location.origin}/auth/callback?next=/`,
            },
          });

        if (signupError) {
          console.error("Signup error:", signupError);
          setError(signupError.message);
          return;
        }

        if (data.session) {
          window.location.assign("/");
          return;
        }

        setMessage(
          "ثبت‌نام انجام شد. لطفاً ایمیل خود را بررسی و حساب خود را تأیید کنید."
        );

        return;
      }

      // Login
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        console.error("Login error:", loginError);
        setError(loginError.message);
        return;
      }

      if (!data.session || !data.user) {
        console.error("Login session was not created:", data);

        setError(
          "ورود انجام شد، اما نشست کاربری ایجاد نشد. لطفاً دوباره تلاش کنید."
        );

        return;
      }

      // Verify that the browser can read the authenticated session.
      const {
        data: sessionData,
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        console.error("Session verification error:", sessionError);
        setError(sessionError.message);
        return;
      }

      if (!sessionData.session) {
        setError(
          "نشست ورود ذخیره نشده است. لطفاً دوباره تلاش کنید."
        );
        return;
      }

      // Navigate to dashboard.
      window.location.href = "/";

    } catch (err) {
      console.error("Authentication error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          {isSignup
            ? "ایجاد حساب کاربری"
            : "ورود به حساب کاربری"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Smart Instagram AI Manager
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {isSignup && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              نام کامل
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              autoComplete="name"
              placeholder="نام و نام خانوادگی"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            ایمیل
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="example@email.com"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-left text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            dir="ltr"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            رمز عبور
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={isSignup ? 8 : undefined}
            autoComplete={
              isSignup ? "new-password" : "current-password"
            }
            placeholder={isSignup ? "حداقل ۸ کاراکتر" : "رمز عبور"}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            dir="ltr"
          />

          {!isSignup && (
            <div className="mt-2 text-left">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                رمز عبور را فراموش کرده‌اید؟
              </Link>
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-7 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm leading-7 text-green-700">
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "لطفاً صبر کنید..."
            : isSignup
              ? "ثبت‌نام"
              : "ورود"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        {isSignup ? (
          <>
            قبلاً حساب ساخته‌اید؟{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              وارد شوید
            </Link>
          </>
        ) : (
          <>
            هنوز حساب ندارید؟{" "}
            <Link
              href="/signup"
              className="font-semibold text-blue-600 hover:underline"
            >
              ثبت‌نام کنید
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
