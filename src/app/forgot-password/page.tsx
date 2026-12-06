
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");
    setSubmitted(false);

    try {
      const normalizedEmail = email.trim();

      if (!normalizedEmail) {
        setError("لطفاً آدرس ایمیل خود را وارد کنید.");
        return;
      }

      const redirectUrl =
        `${window.location.origin}/auth/callback?next=/reset-password`;

      console.log("Password recovery redirect URL:", redirectUrl);

      const { data, error: recoveryError } =
        await supabase.auth.resetPasswordForEmail(
          normalizedEmail,
          {
            redirectTo: redirectUrl,
          }
        );

      if (recoveryError) {
        console.error(
          "Supabase password recovery error:",
          recoveryError
        );

        setError(
          `خطای Supabase: ${recoveryError.message}`
        );

        return;
      }

      console.log("Password recovery request:", data);

      setSubmitted(true);

      setMessage(
        "درخواست بازیابی ثبت شد. اگر حسابی با این ایمیل وجود داشته باشد، لینک بازیابی برای شما ارسال می‌شود. لطفاً صندوق ورودی و پوشه Spam را بررسی کنید."
      );

    } catch (err) {
      console.error("Unexpected recovery error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "خطای غیرمنتظره‌ای رخ داد."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10"
    >
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
            ✉
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            بازیابی رمز عبور
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            ایمیلی را که هنگام ثبت‌نام استفاده کرده‌اید وارد کنید.
            لینک بازیابی رمز عبور برای شما ارسال خواهد شد.
          </p>
        </div>

        {!submitted && (
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                آدرس ایمیل
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                autoComplete="email"
                dir="ltr"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-left text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-7 text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "در حال ارسال درخواست..."
                : "ارسال لینک بازیابی"}
            </button>

          </form>
        )}

        {message && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm leading-7 text-green-800">
            {message}
          </div>
        )}

        <div className="mt-6 text-center text-sm">
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            بازگشت به صفحه ورود
          </Link>
        </div>

      </div>
    </main>
  );
}
