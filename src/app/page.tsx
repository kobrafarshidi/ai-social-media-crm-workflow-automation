
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";

const translations = {
  en: {
    dashboard: "Dashboard",
    inbox: "Unified Inbox",
    crm: "CRM & Contacts",
    ai: "AI Management",
    automation: "Automation Center",
    analytics: "Analytics",
    knowledge: "Knowledge Base",
    team: "Team Management",
    settings: "Settings",
    mainMenu: "MAIN MENU",
    overview: "Business Overview",
    welcome: "Welcome back! Here's what's happening with your business.",
    search: "Search anything...",
    notifications: "Notifications",
    messages: "Total Messages",
    customers: "Total Customers",
    aiResponses: "AI Response Rate",
    automations: "Active Automations",
    weeklyActivity: "Weekly Activity",
    week: "This week",
    month: "This month",
    recentActivity: "Recent Activity",
    viewAll: "View all",
    systemStatus: "System Status",
    instagram: "Instagram Account",
    connected: "Connected",
    aiAssistant: "AI Assistant",
    active: "Active",
    automationStatus: "Automation Engine",
    running: "Running",
    newMessage: "New message received",
    aiReply: "AI response sent",
    newCustomer: "New customer added",
    minutesAgo: "minutes ago",
    hoursAgo: "hour ago",
    today: "Today",
    admin: "Administrator",
    greeting: "Good morning",
    online: "All systems operational",
    demoNotice: "Demo dashboard — connect your accounts to see real data.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  fa: {
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    crm: "مدیریت مشتریان",
    ai: "مدیریت هوش مصنوعی",
    automation: "مرکز اتوماسیون",
    analytics: "گزارش‌ها و تحلیل",
    knowledge: "پایگاه دانش",
    team: "مدیریت تیم",
    settings: "تنظیمات",
    mainMenu: "منوی اصلی",
    overview: "نمای کلی کسب‌وکار",
    welcome: "خوش آمدید! در ادامه وضعیت فعالیت کسب‌وکار شما را می‌بینید.",
    search: "جستجو...",
    notifications: "اعلان‌ها",
    messages: "مجموع پیام‌ها",
    customers: "تعداد مشتریان",
    aiResponses: "نرخ پاسخ‌گویی AI",
    automations: "اتوماسیون‌های فعال",
    weeklyActivity: "فعالیت هفتگی",
    week: "این هفته",
    month: "این ماه",
    recentActivity: "فعالیت‌های اخیر",
    viewAll: "مشاهده همه",
    systemStatus: "وضعیت سیستم",
    instagram: "حساب اینستاگرام",
    connected: "متصل",
    aiAssistant: "دستیار هوشمند",
    active: "فعال",
    automationStatus: "موتور اتوماسیون",
    running: "در حال اجرا",
    newMessage: "پیام جدید دریافت شد",
    aiReply: "پاسخ هوش مصنوعی ارسال شد",
    newCustomer: "مشتری جدید اضافه شد",
    minutesAgo: "دقیقه پیش",
    hoursAgo: "ساعت پیش",
    today: "امروز",
    admin: "مدیر سیستم",
    greeting: "صبح بخیر",
    online: "تمام سیستم‌ها فعال هستند",
    demoNotice: "داشبورد نمایشی است؛ برای مشاهده اطلاعات واقعی باید حساب‌های خود را متصل کنید.",
    days: ["ش", "ی", "د", "س", "چ", "پ", "ج"],
  },
};

const menuItems = [
  { key: "dashboard", icon: "▦", href: "/" },
  { key: "inbox", icon: "✉", href: "/inbox" },
  { key: "crm", icon: "♙", href: "/crm" },
  { key: "ai", icon: "✧", href: "/ai" },
  { key: "automation", icon: "⟳", href: "/automation" },
  { key: "analytics", icon: "▥", href: "/analytics" },
  { key: "knowledge", icon: "▤", href: "/knowledge" },
  { key: "team", icon: "♧", href: "/team" },
  { key: "settings", icon: "⚙" },
] as const;

const statistics = [
  {
    key: "messages",
    value: "12,845",
    change: "+12.8%",
    icon: "✉",
    color: "blue",
    bars: [35, 55, 42, 75, 58, 88, 68],
  },
  {
    key: "customers",
    value: "2,456",
    change: "+8.4%",
    icon: "♙",
    color: "violet",
    bars: [40, 50, 65, 48, 78, 70, 90],
  },
  {
    key: "aiResponses",
    value: "94.8%",
    change: "+5.2%",
    icon: "✧",
    color: "emerald",
    bars: [45, 65, 55, 78, 65, 85, 95],
  },
  {
    key: "automations",
    value: "18",
    change: "+3 new",
    icon: "⟳",
    color: "orange",
    bars: [30, 45, 38, 65, 55, 75, 90],
  },
] as const;

const activities = [
  {
    title: "newMessage",
    detail: "@sarah_design",
    time: "5",
    icon: "✉",
    color: "blue",
  },
  {
    title: "aiReply",
    detail: "@michael_store",
    time: "18",
    icon: "✧",
    color: "violet",
  },
  {
    title: "newCustomer",
    detail: "@emma_style",
    time: "60",
    icon: "♙",
    color: "emerald",
  },
] as const;

export default function Home() {
  const { language, setLanguage, isFa } = useLanguage();
  const [period, setPeriod] = useState<"week" | "month">("week");

  const t = translations[language];

  const colorStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[255px] shrink-0 flex-col border-e border-slate-200/80 bg-white px-5 py-6 md:flex">

          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
              S
            </div>
            <div>
              <h1 className="text-[15px] font-bold tracking-tight">
                Smart Instagram
              </h1>
              <p className="text-xs text-slate-400">
                AI Management Platform
              </p>
            </div>
          </div>

          <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
            {t.mainMenu}
          </p>

          <nav className="flex flex-1 flex-col gap-1">
            {menuItems.map((item) => {
              const label = t[item.key];

              const className =
                "flex items-center gap-3 rounded-xl px-3 py-3 text-start text-[13px] font-medium text-slate-500 transition-all hover:bg-indigo-50 hover:text-indigo-600";

              if ("href" in item) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`${className} ${
                      item.key === "dashboard"
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 hover:text-white"
                        : ""
                    }`}
                  >
                    <span className="w-6 text-center text-lg">
                      {item.icon}
                    </span>
                    <span>{label}</span>

                    {item.key === "inbox" && (
                      <span className="ms-auto rounded-full bg-rose-500 px-2 py-0.5 text-[10px] text-white">
                        8
                      </span>
                    )}
                  </Link>
                );
              }

              return (
                <button
                  key={item.key}
                  onClick={() =>
                    window.alert(
                      isFa
                        ? "این بخش در مراحل بعدی ساخته می‌شود."
                        : "This section will be developed in a later step."
                    )
                  }
                  className={className}
                >
                  <span className="w-6 text-center text-lg">
                    {item.icon}
                  </span>
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-4 text-white">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-lg">✧</span>
              <span className="rounded-full bg-white/20 px-2 py-1 text-[9px] font-semibold">
                AI POWERED
              </span>
            </div>
            <p className="text-sm font-semibold">
              {t.aiAssistant}
            </p>
            <p className="mt-1 text-[11px] leading-5 text-indigo-100">
              {isFa
                ? "مدیریت هوشمند مکالمات و مشتریان"
                : "Intelligent customer conversation management"}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-indigo-100">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              {t.active}
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="min-w-0 flex-1">

          {/* HEADER */}
          <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">

            <div className="flex items-center gap-3">
              <div className="hidden h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 md:flex">
                ▦
              </div>
              <div>
                <h2 className="text-sm font-bold">{t.dashboard}</h2>
                <p className="text-[11px] text-slate-400">
                  {isFa ? "فضای مدیریت کسب‌وکار" : "Business workspace"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">

              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 lg:flex">
                <span className="text-slate-400">⌕</span>
                <input
                  placeholder={t.search}
                  className="w-36 bg-transparent text-xs outline-none"
                />
              </div>

              {/* LANGUAGE SWITCHER */}
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  onClick={() => setLanguage("en")}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                    language === "en"
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("fa")}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                    language === "fa"
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  FA
                </button>
              </div>

              <button
                aria-label={t.notifications}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl text-lg text-slate-500 hover:bg-slate-100"
              >
                ♧
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
              </button>

              <div className="flex items-center gap-2 border-s border-slate-200 ps-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white ring-2 ring-indigo-100">
                  KF
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-bold">Kobra Farshidi</p>
                  <p className="text-[10px] text-slate-400">{t.admin}</p>
                </div>
              </div>
            </div>
          </header>

          {/* DASHBOARD BODY */}
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-medium text-indigo-600">
                  {t.greeting} 👋
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-[28px]">
                  {t.overview}
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  {t.welcome}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold text-emerald-700">
                  {t.online}
                </span>
              </div>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statistics.map((stat) => (
                <article
                  key={stat.key}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[12px] font-medium text-slate-400">
                        {t[stat.key]}
                      </p>
                      <h2 className="mt-3 text-[28px] font-bold tracking-tight text-slate-900">
                        {stat.value}
                      </h2>
                    </div>
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${colorStyles[stat.color]}`}>
                      {stat.icon}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
                      ↗ {stat.change}
                    </span>
                    <div className="flex h-8 items-end gap-1">
                      {stat.bars.map((height, index) => (
                        <span
                          key={index}
                          style={{ height: `${height}%` }}
                          className="w-1.5 rounded-full bg-indigo-200"
                        />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* CHART AND STATUS */}
            <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">

              <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold">{t.weeklyActivity}</h3>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {isFa ? "نمایش فعالیت کاربران" : "User activity overview"}
                    </p>
                  </div>

                  <div className="flex rounded-lg bg-slate-100 p-1">
                    <button
                      onClick={() => setPeriod("week")}
                      className={`rounded-md px-3 py-1.5 text-[10px] font-semibold ${
                        period === "week"
                          ? "bg-white text-indigo-600 shadow-sm"
                          : "text-slate-400"
                      }`}
                    >
                      {t.week}
                    </button>
                    <button
                      onClick={() => setPeriod("month")}
                      className={`rounded-md px-3 py-1.5 text-[10px] font-semibold ${
                        period === "month"
                          ? "bg-white text-indigo-600 shadow-sm"
                          : "text-slate-400"
                      }`}
                    >
                      {t.month}
                    </button>
                  </div>
                </div>

                <div className="mt-8 flex h-[190px] items-end justify-around gap-3 border-b border-slate-100 pb-2">
                  {[35, 55, 42, 70, 52, 85, 65].map((value, index) => (
                    <div
                      key={index}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div
                        style={{
                          height: `${period === "week" ? value : Math.min(value + 10, 95)}%`,
                        }}
                        className="w-5 rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-400 transition-all hover:opacity-75 sm:w-8"
                      />
                      <span className="text-[10px] text-slate-400">
                        {t.days[index]}
                      </span>
                    </div>
                  ))}
                </div>
              </article>

              {/* SYSTEM STATUS */}
              <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{t.systemStatus}</h3>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600">
                    ONLINE
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    { title: t.instagram, detail: t.connected, icon: "◎" },
                    { title: t.aiAssistant, detail: t.active, icon: "✧" },
                    { title: t.automationStatus, detail: t.running, icon: "⟳" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs font-semibold">{item.title}</p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-xl bg-slate-50 p-3">
                  <p className="text-[10px] leading-5 text-slate-500">
                    {t.demoNotice}
                  </p>
                </div>
              </article>
            </div>

            {/* RECENT ACTIVITY */}
            <article className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold">{t.recentActivity}</h3>
                  <p className="mt-1 text-[11px] text-slate-400">{t.today}</p>
                </div>
                <Link
                  href="/inbox"
                  className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  {t.viewAll} ←
                </Link>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${colorStyles[activity.color]}`}>
                        {activity.icon}
                      </div>
                      <div>
                        <p className="text-xs font-semibold">
                          {t[activity.title]}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {activity.detail}
                        </p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap text-[10px] text-slate-400">
                      {activity.time}{" "}
                      {Number(activity.time) === 60
                        ? t.hoursAgo
                        : t.minutesAgo}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
              <span>© 2026 Smart Instagram AI Manager</span>
              <span>Version 1.0.0 · Dashboard Preview</span>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
