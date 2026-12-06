
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر داشته باشد.");
      return;
    }

    if (password !== confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Check whether a valid recovery session exists.
      const {
        data: sessionData,
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        setError(
          `خطا در بررسی نشست کاربر: ${sessionError.message}`
        );
        return;
      }

      if (!sessionData.session) {
        setError(
          "نشست بازیابی معتبر نیست یا منقضی شده است. لطفاً دوباره از صفحه فراموشی رمز عبور درخواست لینک کنید."
        );
        return;
      }

      // Step 2: Update the password.
      const {
        data: updateData,
        error: updateError,
      } = await supabase.auth.updateUser({
        password: password,
      });

      if (updateError) {
        console.error("Password update error:", updateError);

        setError(
          `تغییر رمز عبور انجام نشد: ${updateError.message}`
        );
        return;
      }

      if (!updateData.user) {
        setError(
          "رمز عبور به‌روزرسانی نشد. اطلاعات کاربر از سرور دریافت نشد."
        );
        return;
      }

      // Step 3: Show success message.
      setSuccess(true);

      // Step 4: Sign out so the user can log in again.
      const { error: signOutError } =
        await supabase.auth.signOut();

      if (signOutError) {
        console.error("Sign out error:", signOutError);
      }

      // Step 5: Return to login page.
      window.setTimeout(() => {
        window.location.assign("/login?password=updated");
      }, 2500);

    } catch (err) {
      console.error("Unexpected password reset error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10"
      >
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            رمز عبور با موفقیت تغییر کرد
          </h1>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            رمز عبور جدید شما ذخیره شد.
            اکنون می‌توانید با رمز جدید وارد حساب کاربری خود شوید.
          </p>

          <p className="mt-5 text-sm text-gray-500">
            در حال انتقال به صفحه ورود...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10"
    >
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
            🔒
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            تعیین رمز عبور جدید
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            لطفاً رمز عبور جدید خود را وارد کنید.
            برای اطمینان، آن را یک بار دیگر تکرار کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              رمز عبور جدید
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="حداقل ۸ کاراکتر"
              dir="ltr"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              تکرار رمز عبور جدید
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="رمز عبور را دوباره وارد کنید"
              dir="ltr"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
              ? "در حال تغییر رمز عبور..."
              : "ذخیره رمز عبور جدید"}
          </button>

        </form>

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
