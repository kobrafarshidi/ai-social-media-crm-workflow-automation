
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "fa" | "en";
type Period = "week" | "month";

const translations = {
  fa: {
    title: "گزارش‌ها و تحلیل",
    subtitle: "تحلیل عملکرد کسب‌وکار و فعالیت‌های اینستاگرام",
    dashboard: "داشبورد",
    demo: "داده‌های نمایشی",
    week: "این هفته",
    month: "این ماه",
    totalMessages: "مجموع پیام‌ها",
    aiRate: "نرخ پاسخ‌گویی AI",
    newCustomers: "مشتریان جدید",
    conversion: "نرخ تبدیل",
    activity: "روند فعالیت",
    activityDescription: "تعداد پیام‌های دریافتی در بازه زمانی انتخاب‌شده",
    channels: "کانال‌های ارتباطی",
    channelsDescription: "توزیع پیام‌ها بر اساس کانال",
    automation: "عملکرد اتوماسیون‌ها",
    automationDescription: "وضعیت اجرای گردش‌کارها",
    totalExecutions: "مجموع اجراها",
    successful: "موفق",
    failed: "ناموفق",
    pending: "در انتظار",
    funnel: "قیف تبدیل مشتری",
    funnelDescription: "مراحل تبدیل مخاطب به مشتری",
    visitors: "مخاطبان",
    engaged: "مخاطبان علاقه‌مند",
    leads: "سرنخ‌های فروش",
    customers: "مشتریان",
    performance: "عملکرد دستیار هوشمند",
    answered: "پاسخ‌های خودکار",
    human: "ارجاع به اپراتور",
    satisfaction: "رضایت مشتریان",
    instagramDM: "پیام مستقیم",
    comments: "کامنت‌ها",
    storyReplies: "پاسخ استوری",
    messagesUnit: "پیام",
    vsPrevious: "نسبت به دوره قبل",
    footer: "نسخه نمایشی گزارش‌ها",
    days: ["ش", "ی", "د", "س", "چ", "پ", "ج"],
    months: ["هفته ۱", "هفته ۲", "هفته ۳", "هفته ۴"],
  },
  en: {
    title: "Analytics & Reports",
    subtitle: "Business performance and Instagram activity insights",
    dashboard: "Dashboard",
    demo: "Demo data",
    week: "This week",
    month: "This month",
    totalMessages: "Total Messages",
    aiRate: "AI Response Rate",
    newCustomers: "New Customers",
    conversion: "Conversion Rate",
    activity: "Activity Overview",
    activityDescription: "Incoming messages during the selected period",
    channels: "Communication Channels",
    channelsDescription: "Message distribution by channel",
    automation: "Automation Performance",
    automationDescription: "Workflow execution status",
    totalExecutions: "Total Executions",
    successful: "Successful",
    failed: "Failed",
    pending: "Pending",
    funnel: "Customer Conversion Funnel",
    funnelDescription: "How audiences become customers",
    visitors: "Visitors",
    engaged: "Engaged Users",
    leads: "Leads",
    customers: "Customers",
    performance: "AI Assistant Performance",
    answered: "AI Responses",
    human: "Human Handoffs",
    satisfaction: "Customer Satisfaction",
    instagramDM: "Direct Messages",
    comments: "Comments",
    storyReplies: "Story Replies",
    messagesUnit: "messages",
    vsPrevious: "vs previous period",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    months: ["Week 1", "Week 2", "Week 3", "Week 4"],
    footer: "Analytics Demo Version",
  },
};

const weeklyData = [42, 68, 52, 85, 60, 95, 72];
const monthlyData = [55, 72, 48, 90];

const channels = [
  { key: "instagramDM", value: 58, color: "bg-indigo-500" },
  { key: "comments", value: 27, color: "bg-violet-400" },
  { key: "storyReplies", value: 15, color: "bg-emerald-400" },
] as const;

export default function AnalyticsPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [period, setPeriod] = useState<Period>("week");

  const t = translations[language];

  const chartData = period === "week" ? weeklyData : monthlyData;
  const chartLabels = period === "week" ? t.days : t.months;

  const stats = [
    {
      title: t.totalMessages,
      value: "12,845",
      change: "+12.8%",
      icon: "✉",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: t.aiRate,
      value: "94.8%",
      change: "+5.2%",
      icon: "✧",
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: t.newCustomers,
      value: "342",
      change: "+18.4%",
      icon: "♙",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: t.conversion,
      value: "8.6%",
      change: "+2.1%",
      icon: "↗",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      <div className="mx-auto max-w-[1500px] p-5 md:p-8">

        {/* HEADER */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600"
            >
              {isFa ? "→" : "←"}
            </Link>

            <div>
              <p className="mb-1 text-[11px] font-medium text-indigo-600">
                SMART INSTAGRAM AI
              </p>
              <h1 className="text-xl font-bold text-slate-900 md:text-2xl">
                {t.title}
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-amber-50 px-3 py-2 text-[10px] font-semibold text-amber-700">
              ● {t.demo}
            </span>

            <div className="flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                onClick={() => setLanguage("fa")}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                  language === "fa"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                FA
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                  language === "en"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* PERIOD FILTER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              {t.activity}
            </h2>
            <p className="mt-1 text-[11px] text-slate-400">
              {t.activityDescription}
            </p>
          </div>

          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              onClick={() => setPeriod("week")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                period === "week"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {t.week}
            </button>
            <button
              onClick={() => setPeriod("month")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                period === "month"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {t.month}
            </button>
          </div>
        </div>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    {stat.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                    {stat.value}
                  </h2>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
                  ↗ {stat.change}
                </span>
                <span className="text-[10px] text-slate-400">
                  {t.vsPrevious}
                </span>
              </div>
            </article>
          ))}
        </section>

        {/* CHART AND CHANNELS */}
        <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">

          {/* ACTIVITY CHART */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">{t.activity}</h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  {t.activityDescription}
                </p>
              </div>
              <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-[10px] font-bold text-indigo-600">
                {period === "week" ? t.week : t.month}
              </span>
            </div>

            <div className="mt-8 flex h-[230px] items-end justify-around gap-3 border-b border-slate-100 pb-2">
              {chartData.map((value, index) => (
                <div
                  key={chartLabels[index]}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <span className="text-[10px] font-semibold text-slate-500">
                    {value * 100}
                  </span>
                  <div
                    className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-indigo-600 to-violet-400 transition-all duration-500 hover:opacity-75"
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-[10px] text-slate-400">
                    {chartLabels[index]}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* CHANNEL DISTRIBUTION */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold">{t.channels}</h3>
            <p className="mt-1 text-[11px] text-slate-400">
              {t.channelsDescription}
            </p>

            <div className="mt-8 flex h-32 items-center justify-center">
              <div
                className="relative h-32 w-32 rounded-full"
                style={{
                  background:
                    "conic-gradient(#6366f1 0% 58%, #a78bfa 58% 85%, #34d399 85% 100%)",
                }}
              >
                <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-xl font-bold text-slate-900">
                    100%
                  </span>
                  <span className="text-[9px] text-slate-400">
                    Messages
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {channels.map((channel) => (
                <div key={channel.key}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${channel.color}`} />
                      <span className="text-xs text-slate-600">
                        {t[channel.key]}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      {channel.value}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${channel.color}`}
                      style={{ width: `${channel.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* AUTOMATION AND AI PERFORMANCE */}
        <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* AUTOMATION */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold">{t.automation}</h3>
            <p className="mt-1 text-[11px] text-slate-400">
              {t.automationDescription}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 p-4 text-center">
                <p className="text-2xl font-bold text-slate-900">2,542</p>
                <p className="mt-2 text-[10px] text-slate-400">
                  {t.totalExecutions}
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50 p-4 text-center">
                <p className="text-2xl font-bold text-emerald-600">2,486</p>
                <p className="mt-2 text-[10px] text-emerald-700">
                  {t.successful}
                </p>
              </div>

              <div className="rounded-xl bg-rose-50 p-4 text-center">
                <p className="text-2xl font-bold text-rose-600">56</p>
                <p className="mt-2 text-[10px] text-rose-700">
                  {t.failed}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-xs">
                <span className="font-medium text-slate-600">
                  {t.successful}
                </span>
                <span className="font-bold text-emerald-600">97.8%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[97.8%] rounded-full bg-emerald-500" />
              </div>
            </div>
          </article>

          {/* AI PERFORMANCE */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold">{t.performance}</h3>
            <p className="mt-1 text-[11px] text-slate-400">
              {t.aiRate}
            </p>

            <div className="mt-7 flex items-center justify-center">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[12px] border-slate-100">
                <div className="absolute inset-[-12px] rounded-full border-[12px] border-transparent border-t-indigo-600 border-r-indigo-600 border-b-indigo-600 rotate-[-35deg]" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-slate-900">94.8%</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    AI Rate
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="text-xl font-bold text-indigo-700">1,248</p>
                <p className="mt-1 text-[10px] text-indigo-600">
                  {t.answered}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4">
                <p className="text-xl font-bold text-amber-700">68</p>
                <p className="mt-1 text-[10px] text-amber-600">
                  {t.human}
                </p>
              </div>
            </div>
          </article>
        </section>

        {/* CUSTOMER CONVERSION FUNNEL */}
        <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold">{t.funnel}</h3>
          <p className="mt-1 text-[11px] text-slate-400">
            {t.funnelDescription}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: t.visitors,
                value: "5,240",
                percent: 100,
                color: "bg-indigo-500",
              },
              {
                label: t.engaged,
                value: "2,860",
                percent: 55,
                color: "bg-violet-500",
              },
              {
                label: t.leads,
                value: "920",
                percent: 35,
                color: "bg-blue-500",
              },
              {
                label: t.customers,
                value: "342",
                percent: 18,
                color: "bg-emerald-500",
              },
            ].map((item, index) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {item.label}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">
                    {index + 1}/4
                  </span>
                </div>

                <p className="mt-4 text-2xl font-bold text-slate-900">
                  {item.value}
                </p>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
          <span>© 2026 Smart Instagram AI Manager</span>
          <span>{t.footer} · Version 1.0.0</span>
        </footer>
      </div>
    </main>
  );
}
