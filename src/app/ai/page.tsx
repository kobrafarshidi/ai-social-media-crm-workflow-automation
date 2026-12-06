
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";
type ReplyMode = "auto" | "approval" | "human";

const translations = {
  en: {
    title: "AI Management",
    subtitle: "Configure how your AI assistant communicates with customers.",
    dashboard: "Dashboard",
    inbox: "Inbox",
    crm: "CRM",
    overview: "AI Overview",
    assistant: "AI Assistant",
    enabled: "Assistant Enabled",
    enabledDescription: "Allow AI to process incoming customer messages.",
    replyMode: "Response Mode",
    replyModeDescription: "Choose how AI handles incoming conversations.",
    auto: "AI Auto Reply",
    autoDescription: "AI generates and sends responses automatically.",
    approval: "Human Approval",
    approvalDescription: "AI prepares a response. A manager approves it before sending.",
    human: "Human Takeover",
    humanDescription: "AI stops replying. A human operator handles the conversation.",
    capabilities: "AI Capabilities",
    capabilitiesDescription: "Choose which AI features are enabled.",
    intent: "Intent Classification",
    sentiment: "Sentiment Analysis",
    spam: "Spam Detection",
    languageDetection: "Language Detection",
    summary: "Conversation Summary",
    leadScoring: "Lead Scoring",
    settings: "Response Settings",
    confidence: "Minimum Confidence",
    confidenceDescription: "AI responses below this confidence level should be reviewed.",
    tone: "Response Tone",
    friendly: "Friendly",
    professional: "Professional",
    concise: "Concise",
    preview: "Response Preview",
    customerMessage: "Customer message",
    sampleQuestion: "Hello! Do you have this product in black?",
    aiResponse: "AI suggested response",
    sampleAnswer: "Hello! Yes, this product is available in black. Would you like me to share more details?",
    regenerate: "Generate another example",
    save: "Save Settings",
    saved: "Settings updated in this page session.",
    active: "Active",
    inactive: "Inactive",
    demo: "Demo mode: settings are not connected to an AI model or database yet.",
    modeNotice: "This selection is a prototype setting. Conversation-level human takeover will be implemented in the Inbox workflow.",
  },
  fa: {
    title: "مدیریت هوش مصنوعی",
    subtitle: "تنظیم نحوه ارتباط دستیار هوشمند با مشتریان.",
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    crm: "مدیریت مشتریان",
    overview: "نمای کلی هوش مصنوعی",
    assistant: "دستیار هوشمند",
    enabled: "فعال بودن دستیار",
    enabledDescription: "اجازه پردازش پیام‌های دریافتی مشتریان توسط AI.",
    replyMode: "حالت پاسخ‌گویی",
    replyModeDescription: "نحوه مدیریت مکالمات توسط هوش مصنوعی را انتخاب کنید.",
    auto: "پاسخ خودکار AI",
    autoDescription: "هوش مصنوعی پاسخ را تولید و به‌صورت خودکار ارسال می‌کند.",
    approval: "تأیید مدیر",
    approvalDescription: "هوش مصنوعی پاسخ را آماده می‌کند و مدیر قبل از ارسال آن را تأیید می‌کند.",
    human: "کنترل انسانی",
    humanDescription: "هوش مصنوعی پاسخ نمی‌دهد و اپراتور مکالمه را مدیریت می‌کند.",
    capabilities: "قابلیت‌های هوش مصنوعی",
    capabilitiesDescription: "قابلیت‌هایی را که می‌خواهید فعال باشند انتخاب کنید.",
    intent: "تشخیص هدف پیام",
    sentiment: "تحلیل احساسات",
    spam: "تشخیص پیام‌های اسپم",
    languageDetection: "تشخیص زبان",
    summary: "خلاصه‌سازی مکالمه",
    leadScoring: "امتیازدهی مشتری بالقوه",
    settings: "تنظیمات پاسخ‌گویی",
    confidence: "حداقل میزان اطمینان",
    confidenceDescription: "پاسخ‌هایی با اطمینان کمتر از این مقدار باید بررسی شوند.",
    tone: "لحن پاسخ‌گویی",
    friendly: "دوستانه",
    professional: "حرفه‌ای",
    concise: "مختصر",
    preview: "پیش‌نمایش پاسخ",
    customerMessage: "پیام مشتری",
    sampleQuestion: "سلام! آیا این محصول را به رنگ مشکی دارید؟",
    aiResponse: "پاسخ پیشنهادی هوش مصنوعی",
    sampleAnswer: "سلام! بله، این محصول به رنگ مشکی موجود است. مایل هستید اطلاعات بیشتری برایتان ارسال کنم؟",
    regenerate: "ساخت نمونه دیگر",
    save: "ذخیره تنظیمات",
    saved: "تنظیمات در همین نشست صفحه به‌روزرسانی شدند.",
    active: "فعال",
    inactive: "غیرفعال",
    demo: "حالت نمایشی: تنظیمات هنوز به مدل هوش مصنوعی یا دیتابیس متصل نیستند.",
    modeNotice: "این انتخاب فعلاً نمایشی است. کنترل انسانی برای هر مکالمه به‌صورت مستقل در گردش کار Inbox پیاده‌سازی خواهد شد.",
  },
};

const capabilityItems = [
  { key: "intent", icon: "⌕" },
  { key: "sentiment", icon: "♡" },
  { key: "spam", icon: "⊘" },
  { key: "languageDetection", icon: "文" },
  { key: "summary", icon: "▤" },
  { key: "leadScoring", icon: "★" },
] as const;

const samples = [
  {
    question: "Hello! Do you have this product in black?",
    answer:
      "Hello! Yes, this product is available in black. Would you like me to share more details?",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Thank you for your question! Delivery usually takes 2–4 business days. Would you like help with an order?",
  },
  {
    question: "Can I get more information about this product?",
    answer:
      "Of course! I'd be happy to help. Could you tell me which product you're interested in?",
  },
];

export default function AIManagementPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [assistantEnabled, setAssistantEnabled] = useState(true);
  const [mode, setMode] = useState<ReplyMode>("approval");
  const [confidence, setConfidence] = useState(80);
  const [tone, setTone] = useState("friendly");
  const [sampleIndex, setSampleIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const [capabilities, setCapabilities] = useState({
    intent: true,
    sentiment: true,
    spam: true,
    languageDetection: true,
    summary: true,
    leadScoring: false,
  });

  const t = translations[language];

  const modeOptions: {
    id: ReplyMode;
    title: string;
    description: string;
    icon: string;
  }[] = [
    {
      id: "auto",
      title: t.auto,
      description: t.autoDescription,
      icon: "✧",
    },
    {
      id: "approval",
      title: t.approval,
      description: t.approvalDescription,
      icon: "✓",
    },
    {
      id: "human",
      title: t.human,
      description: t.humanDescription,
      icon: "♙",
    },
  ];

  const toneOptions = [
    { id: "friendly", label: t.friendly },
    { id: "professional", label: t.professional },
    { id: "concise", label: t.concise },
  ];

  function toggleCapability(key: keyof typeof capabilities) {
    setCapabilities((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
    setSaved(false);
  }

  function handleSave() {
    setSaved(true);
  }

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      {/* HEADER */}
      <header className="flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 md:px-8">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              ← {t.dashboard}
            </Link>

            <Link
              href="/inbox"
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              {t.inbox}
            </Link>

            <Link
              href="/crm"
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              {t.crm}
            </Link>
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-400">
            {t.title}
          </p>
        </div>

        <button
          onClick={() => setLanguage(isFa ? "en" : "fa")}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-indigo-700"
        >
          {isFa ? "EN" : "FA"}
        </button>
      </header>

      <div className="mx-auto max-w-[1450px] p-4 md:p-8">

        {/* INTRO */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <span className="text-lg">✧</span>
              AI WORKSPACE
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              {t.title}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                assistantEnabled ? "bg-emerald-500" : "bg-slate-300"
              }`}
            />
            <span className="text-xs font-semibold">
              {assistantEnabled ? t.active : t.inactive}
            </span>
          </div>
        </div>

        {/* ASSISTANT STATUS */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl text-white shadow-lg shadow-indigo-100">
                ✧
              </div>
              <div>
                <h2 className="text-sm font-bold">{t.assistant}</h2>
                <p className="mt-1 text-xs text-slate-400">
                  {t.enabledDescription}
                </p>
              </div>
            </div>

            <button
              role="switch"
              aria-checked={assistantEnabled}
              onClick={() => {
                setAssistantEnabled((value) => !value);
                setSaved(false);
              }}
              className={`relative h-7 w-12 rounded-full transition ${
                assistantEnabled ? "bg-indigo-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  assistantEnabled
                    ? isFa
                      ? "right-1"
                      : "left-6"
                    : isFa
                      ? "right-6"
                      : "left-1"
                }`}
              />
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* LEFT COLUMN */}
          <div className="space-y-6 xl:col-span-2">

            {/* RESPONSE MODE */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5">
                <h2 className="text-sm font-bold">{t.replyMode}</h2>
                <p className="mt-1 text-xs text-slate-400">
                  {t.replyModeDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                {modeOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setMode(option.id);
                      setSaved(false);
                    }}
                    className={`rounded-xl border p-4 text-start transition ${
                      mode === option.id
                        ? "border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-200"
                        : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                          mode === option.id
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {option.icon}
                      </span>

                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                          mode === option.id
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-300 text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                    </div>

                    <h3 className="mt-4 text-xs font-bold">
                      {option.title}
                    </h3>
                    <p className="mt-2 text-[10px] leading-5 text-slate-400">
                      {option.description}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-amber-50 p-3 text-[10px] leading-5 text-amber-800">
                {t.modeNotice}
              </div>
            </section>

            {/* CAPABILITIES */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5">
                <h2 className="text-sm font-bold">{t.capabilities}</h2>
                <p className="mt-1 text-xs text-slate-400">
                  {t.capabilitiesDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {capabilityItems.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-lg text-indigo-600 shadow-sm">
                        {item.icon}
                      </span>
                      <span className="text-xs font-semibold">
                        {t[item.key]}
                      </span>
                    </div>

                    <button
                      role="switch"
                      aria-checked={capabilities[item.key]}
                      onClick={() => toggleCapability(item.key)}
                      className={`relative h-6 w-11 rounded-full transition ${
                        capabilities[item.key]
                          ? "bg-indigo-600"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                          capabilities[item.key]
                            ? isFa
                              ? "right-1"
                              : "left-6"
                            : isFa
                              ? "right-6"
                              : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* RESPONSE SETTINGS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="text-sm font-bold">{t.settings}</h2>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold">
                    {t.confidence}
                  </label>
                  <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                    {confidence}%
                  </span>
                </div>

                <p className="mt-2 text-[10px] leading-5 text-slate-400">
                  {t.confidenceDescription}
                </p>

                <input
                  type="range"
                  min="50"
                  max="100"
                  step="5"
                  value={confidence}
                  onChange={(event) => {
                    setConfidence(Number(event.target.value));
                    setSaved(false);
                  }}
                  className="mt-5 w-full accent-indigo-600"
                />

                <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-6">
                <label className="text-xs font-semibold">{t.tone}</label>

                <div className="mt-3 flex flex-wrap gap-2">
                  {toneOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        setTone(option.id);
                        setSaved(false);
                      }}
                      className={`rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                        tone === option.id
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">

            {/* PREVIEW */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">{t.preview}</h2>
                <span className="rounded-full bg-violet-50 px-2 py-1 text-[9px] font-bold text-violet-600">
                  AI PREVIEW
                </span>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-[10px] font-semibold text-slate-400">
                  {t.customerMessage}
                </p>
                <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-4 text-xs leading-6 text-slate-700">
                  {isFa
                    ? "سلام! آیا این محصول را به رنگ مشکی دارید؟"
                    : samples[sampleIndex].question}
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-[10px] font-semibold text-indigo-600">
                  {t.aiResponse}
                </p>
                <div className="rounded-2xl rounded-tr-sm bg-indigo-600 p-4 text-xs leading-7 text-white">
                  {isFa
                    ? "سلام! بله، این محصول به رنگ مشکی موجود است. مایل هستید اطلاعات بیشتری برایتان ارسال کنم؟"
                    : samples[sampleIndex].answer}
                </div>
              </div>

              <button
                onClick={() =>
                  setSampleIndex((previous) => (previous + 1) % samples.length)
                }
                className="mt-5 w-full rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                ↻ {t.regenerate}
              </button>
            </section>

            {/* CURRENT CONFIGURATION */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-bold">{t.overview}</h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{t.assistant}</span>
                  <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                    assistantEnabled
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}>
                    {assistantEnabled ? t.active : t.inactive}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{t.replyMode}</span>
                  <span className="text-[10px] font-semibold text-indigo-600">
                    {modeOptions.find((option) => option.id === mode)?.title}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{t.confidence}</span>
                  <span className="text-xs font-bold">{confidence}%</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">{t.tone}</span>
                  <span className="text-xs font-semibold">
                    {toneOptions.find((option) => option.id === tone)?.label}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="mb-3 text-[10px] font-semibold text-slate-400">
                    {t.capabilities}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {capabilityItems
                      .filter((item) => capabilities[item.key])
                      .map((item) => (
                        <span
                          key={item.key}
                          className="rounded-lg bg-indigo-50 px-2 py-1.5 text-[9px] font-semibold text-indigo-700"
                        >
                          {t[item.key]}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SAVE */}
            <section className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
              <button
                onClick={handleSave}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700"
              >
                ✓ {t.save}
              </button>

              {saved && (
                <p className="mt-3 text-center text-[10px] font-semibold text-emerald-700">
                  {t.saved}
                </p>
              )}

              <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
                {t.demo}
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
