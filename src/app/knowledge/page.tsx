
"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";
type Category = "Products" | "Shipping" | "Returns" | "General";

type KnowledgeItem = {
  id: number;
  question: string;
  answer: string;
  category: Category;
  updated: string;
};

const translations = {
  en: {
    title: "Knowledge Base",
    subtitle: "Manage the information your AI assistant uses to answer customers.",
    dashboard: "Dashboard",
    inbox: "Inbox",
    crm: "CRM",
    ai: "AI Management",
    automation: "Automation",
    documents: "Knowledge Documents",
    documentsDescription: "Add business documents and reference files.",
    upload: "Choose File",
    noFile: "No file selected",
    uploadNote: "File selection is a preview only. Actual document processing will be added later.",
    faq: "Frequently Asked Questions",
    faqDescription: "Manage common customer questions and approved answers.",
    addFaq: "Add FAQ",
    search: "Search questions...",
    all: "All",
    products: "Products",
    shipping: "Shipping",
    returns: "Returns",
    general: "General",
    question: "Question",
    answer: "Answer",
    category: "Category",
    save: "Save FAQ",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    questionPlaceholder: "Enter the customer question...",
    answerPlaceholder: "Enter the approved answer...",
    empty: "No questions found.",
    sources: "Knowledge Sources",
    total: "Total Entries",
    productEntries: "Product Entries",
    faqEntries: "FAQ Entries",
    lastUpdated: "Last Updated",
    status: "Status",
    ready: "Ready",
    sample: "Sample",
    saved: "FAQ saved successfully.",
    deleted: "FAQ deleted.",
    required: "Please complete both question and answer.",
    aiUsage: "How AI Uses This Knowledge",
    aiUsageDescription: "The assistant should search relevant knowledge before answering a customer.",
    stepOne: "Customer asks a question",
    stepTwo: "Search relevant information",
    stepThree: "Generate a grounded response",
    note: "Demo mode: information is stored only in this page session. Database storage, document indexing and RAG will be implemented later.",
  },
  fa: {
    title: "پایگاه دانش",
    subtitle: "مدیریت اطلاعاتی که دستیار هوشمند برای پاسخ به مشتریان استفاده می‌کند.",
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    crm: "مدیریت مشتریان",
    ai: "مدیریت هوش مصنوعی",
    automation: "اتوماسیون",
    documents: "اسناد و فایل‌های دانش",
    documentsDescription: "اسناد و فایل‌های مرجع کسب‌وکار را انتخاب کنید.",
    upload: "انتخاب فایل",
    noFile: "فایلی انتخاب نشده است",
    uploadNote: "انتخاب فایل فعلاً فقط پیش‌نمایش است؛ پردازش واقعی اسناد در مراحل بعد اضافه می‌شود.",
    faq: "سؤالات متداول",
    faqDescription: "سؤالات رایج مشتریان و پاسخ‌های تأییدشده را مدیریت کنید.",
    addFaq: "افزودن سؤال",
    search: "جستجوی سؤال...",
    all: "همه",
    products: "محصولات",
    shipping: "ارسال",
    returns: "مرجوعی",
    general: "عمومی",
    question: "سؤال",
    answer: "پاسخ",
    category: "دسته‌بندی",
    save: "ذخیره سؤال",
    cancel: "انصراف",
    edit: "ویرایش",
    delete: "حذف",
    questionPlaceholder: "سؤال مشتری را وارد کنید...",
    answerPlaceholder: "پاسخ تأییدشده را وارد کنید...",
    empty: "سؤالی پیدا نشد.",
    sources: "منابع دانش",
    total: "کل اطلاعات",
    productEntries: "اطلاعات محصولات",
    faqEntries: "سؤالات متداول",
    lastUpdated: "آخرین به‌روزرسانی",
    status: "وضعیت",
    ready: "آماده",
    sample: "نمونه",
    saved: "سؤال با موفقیت ذخیره شد.",
    deleted: "سؤال حذف شد.",
    required: "لطفاً سؤال و پاسخ را تکمیل کنید.",
    aiUsage: "نحوه استفاده AI از پایگاه دانش",
    aiUsageDescription: "دستیار باید پیش از پاسخ‌گویی، اطلاعات مرتبط را جستجو کند.",
    stepOne: "مشتری سؤال می‌پرسد",
    stepTwo: "جستجوی اطلاعات مرتبط",
    stepThree: "تولید پاسخ مبتنی بر اطلاعات",
    note: "حالت نمایشی: اطلاعات فقط در نشست فعلی صفحه نگهداری می‌شوند. ذخیره‌سازی دیتابیس، نمایه‌سازی اسناد و RAG در مراحل بعد پیاده‌سازی می‌شوند.",
  },
};

const initialItems: KnowledgeItem[] = [
  {
    id: 1,
    question: "What payment methods do you accept?",
    answer: "We accept online payment through the available payment gateway.",
    category: "General",
    updated: "2026-12-01",
  },
  {
    id: 2,
    question: "How long does delivery take?",
    answer: "Delivery usually takes 2–4 business days, depending on the destination.",
    category: "Shipping",
    updated: "2026-12-02",
  },
  {
    id: 3,
    question: "Can I return a product?",
    answer: "Products can be returned according to the store's return policy.",
    category: "Returns",
    updated: "2026-12-02",
  },
  {
    id: 4,
    question: "Is this product available in black?",
    answer: "Please check the product options for current color availability.",
    category: "Products",
    updated: "2026-12-03",
  },
];

const categoryLabels: Record<Category, { en: string; fa: string }> = {
  Products: { en: "Products", fa: "محصولات" },
  Shipping: { en: "Shipping", fa: "ارسال" },
  Returns: { en: "Returns", fa: "مرجوعی" },
  General: { en: "General", fa: "عمومی" },
};

export default function KnowledgePage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState<Category>("General");
  const [notice, setNotice] = useState("");
  const [fileName, setFileName] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const t = translations[language];

  const categories = [
    { id: "all", label: t.all },
    { id: "Products", label: t.products },
    { id: "Shipping", label: t.shipping },
    { id: "Returns", label: t.returns },
    { id: "General", label: t.general },
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        filter === "all" || item.category === filter;

      const term = search.toLowerCase();

      const matchesSearch =
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [items, filter, search]);

  function openNewFaq() {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setCategory("General");
    setNotice("");
    setModalOpen(true);
  }

  function openEditFaq(item: KnowledgeItem) {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
    setCategory(item.category);
    setNotice("");
    setModalOpen(true);
  }

  function saveFaq() {
    if (!question.trim() || !answer.trim()) {
      setNotice(t.required);
      return;
    }

    if (editingId !== null) {
      setItems((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? {
                ...item,
                question: question.trim(),
                answer: answer.trim(),
                category,
                updated: new Date().toISOString().slice(0, 10),
              }
            : item
        )
      );
    } else {
      const newItem: KnowledgeItem = {
        id: Math.max(0, ...items.map((item) => item.id)) + 1,
        question: question.trim(),
        answer: answer.trim(),
        category,
        updated: new Date().toISOString().slice(0, 10),
      };

      setItems((previous) => [newItem, ...previous]);
    }

    setModalOpen(false);
    setNotice(t.saved);
  }

  function deleteFaq(id: number) {
    setItems((previous) => previous.filter((item) => item.id !== id));
    setNotice(t.deleted);
  }

  function getCategoryLabel(value: Category) {
    return categoryLabels[value][language];
  }

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      {/* HEADER */}
      <header className="flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 md:px-8">
        <div>
          <div className="flex flex-wrap gap-2">
            <Link href="/" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600">
              ← {t.dashboard}
            </Link>
            <Link href="/inbox" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600">
              {t.inbox}
            </Link>
            <Link href="/crm" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600">
              {t.crm}
            </Link>
            <Link href="/ai" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600">
              {t.ai}
            </Link>
            <Link href="/automation" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600">
              {t.automation}
            </Link>
          </div>
          <p className="mt-2 text-xs font-semibold text-slate-400">{t.title}</p>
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
            <p className="mb-2 text-xs font-semibold text-indigo-600">
              AI KNOWLEDGE WORKSPACE
            </p>
            <h1 className="text-2xl font-bold text-slate-900">{t.title}</h1>
            <p className="mt-2 text-sm text-slate-400">{t.subtitle}</p>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-2 text-[10px] font-semibold text-emerald-700">
            ● {t.ready}
          </span>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: t.total, value: items.length, icon: "▤", color: "blue" },
            { label: t.productEntries, value: items.filter((x) => x.category === "Products").length, icon: "◇", color: "violet" },
            { label: t.faqEntries, value: items.length, icon: "?", color: "emerald" },
            { label: t.lastUpdated, value: "Today", icon: "◷", color: "orange" },
          ].map((stat) => (
            <article key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                  stat.color === "blue" ? "bg-blue-50 text-blue-600" :
                  stat.color === "violet" ? "bg-violet-50 text-violet-600" :
                  stat.color === "emerald" ? "bg-emerald-50 text-emerald-600" :
                  "bg-orange-50 text-orange-600"
                }`}>
                  {stat.icon}
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-900">{stat.value}</p>
            </article>
          ))}
        </div>

        {/* DOCUMENTS */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold">{t.documents}</h2>
              <p className="mt-1 text-xs text-slate-400">{t.documentsDescription}</p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-700">
              {t.sample}
            </span>
          </div>

          <div className="mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-7 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl text-indigo-600">
              ↑
            </div>

            <p className="mt-3 text-xs font-semibold">
              {fileName || t.noFile}
            </p>

            <p className="mt-2 max-w-md text-[10px] leading-5 text-slate-400">
              {t.uploadNote}
            </p>

            <input
              ref={fileInput}
              type="file"
              accept=".pdf,.txt,.doc,.docx,.csv,.xlsx"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />

            <button
              onClick={() => fileInput.current?.click()}
              className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-700"
            >
              + {t.upload}
            </button>
          </div>
        </section>

        {/* FAQ TABLE */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold">{t.faq}</h2>
              <p className="mt-1 text-xs text-slate-400">{t.faqDescription}</p>
            </div>

            <button
              onClick={openNewFaq}
              className="rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700"
            >
              + {t.addFaq}
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-none focus:border-indigo-400 lg:max-w-xs"
            />

            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg px-3 py-2 text-[10px] font-semibold transition ${
                    filter === item.id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-indigo-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {notice && (
            <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
              {notice}
            </p>
          )}

          <div className="mt-5 space-y-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-50 px-2 py-1 text-[9px] font-semibold text-indigo-700">
                        {getCategoryLabel(item.category)}
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {item.updated}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xs font-bold text-slate-800">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      {item.answer}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => openEditFaq(item)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      {t.edit}
                    </button>
                    <button
                      onClick={() => deleteFaq(item.id)}
                      className="rounded-lg border border-rose-100 px-3 py-2 text-[10px] font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      {t.delete}
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {filteredItems.length === 0 && (
              <div className="rounded-xl bg-slate-50 p-8 text-center text-xs text-slate-400">
                {t.empty}
              </div>
            )}
          </div>
        </section>

        {/* AI KNOWLEDGE FLOW */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-sm font-bold">{t.aiUsage}</h2>
          <p className="mt-1 text-xs text-slate-400">{t.aiUsageDescription}</p>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {[
              { icon: "✉", title: t.stepOne, color: "bg-blue-50 text-blue-600" },
              { icon: "⌕", title: t.stepTwo, color: "bg-violet-50 text-violet-600" },
              { icon: "✧", title: t.stepThree, color: "bg-emerald-50 text-emerald-600" },
            ].map((step, index) => (
              <div key={step.title} className="flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${step.color}`}>
                  {step.icon}
                </span>
                <div>
                  <p className="text-[9px] font-bold text-slate-400">
                    STEP {index + 1}
                  </p>
                  <p className="mt-1 text-xs font-semibold">{step.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs leading-6 text-indigo-900">
          {t.note}
        </div>

        <footer className="mt-8 flex flex-wrap justify-between gap-2 text-[10px] text-slate-400">
          <span>© 2026 Smart Instagram AI Manager</span>
          <span>Knowledge Base · Version 1.0.0</span>
        </footer>
      </div>

      {/* FAQ MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">{t.addFaq}</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold">{t.question}</label>
                <textarea
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder={t.questionPlaceholder}
                  rows={3}
                  className="w-full resize-y rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.answer}</label>
                <textarea
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  placeholder={t.answerPlaceholder}
                  rows={4}
                  className="w-full resize-y rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.category}</label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value as Category)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs outline-none focus:border-indigo-500"
                >
                  <option value="Products">{t.products}</option>
                  <option value="Shipping">{t.shipping}</option>
                  <option value="Returns">{t.returns}</option>
                  <option value="General">{t.general}</option>
                </select>
              </div>

              {notice && (
                <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">
                  {notice}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={saveFaq}
                  className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  {t.save}
                </button>
                <button
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-500"
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
