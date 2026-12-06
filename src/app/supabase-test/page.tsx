
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function SupabaseTestPage() {
  const [status, setStatus] = useState("در حال بررسی اتصال...");
  const [details, setDetails] = useState("");

  useEffect(() => {
    async function testConnection() {
      try {
        const { error } = await supabase.auth.getSession();

        if (error) {
          setStatus("اتصال با خطا مواجه شد");
          setDetails(error.message);
          return;
        }

        setStatus("اتصال به Supabase موفق بود!");
        setDetails("Supabase Auth پاسخ معتبر برگرداند.");
      } catch (error) {
        setStatus("اتصال برقرار نشد");
        setDetails(
          error instanceof Error ? error.message : "خطای ناشناخته"
        );
      }
    }

    testConnection();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-xl border p-8 shadow-sm">
        <h1 className="text-2xl font-bold mb-4">
          Supabase Connection Test
        </h1>

        <p className="text-lg font-semibold">{status}</p>

        <p className="mt-3 text-sm text-gray-600 break-words">
          {details}
        </p>
      </div>
    </main>
  );
}
