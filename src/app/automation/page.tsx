
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";

type Workflow = {
  id: number;
  name: string;
  description: string;
  trigger: string;
  action: string;
  icon: string;
  color: string;
  enabled: boolean;
  runs: number;
};

const translations = {
  en: {
    title: "Automation Center",
    subtitle: "Manage and monitor your business automation workflows.",
    dashboard: "Dashboard",
    inbox: "Inbox",
    crm: "CRM",
    ai: "AI Management",
    total: "Total Workflows",
    active: "Active Workflows",
    executions: "Total Executions",
    success: "Success Rate",
    workflows: "Your Workflows",
    workflowsDescription: "Manage the automated processes of your business.",
    create: "Create Workflow",
    search: "Search workflows...",
    all: "All",
    running: "Active",
    paused: "Paused",
    trigger: "Trigger",
    action: "Action",
    runs: "Executions",
    status: "Status",
    edit: "Edit",
    delete: "Delete",
    noResults: "No workflows found.",
    builder: "Workflow Builder",
    builderDescription: "A workflow connects an event to one or more automated actions.",
    event: "When something happens",
    process: "Process the event",
    result: "Perform an action",
    triggerNode: "Trigger",
    conditionNode: "Condition",
    actionNode: "Action",
    save: "Save Workflow",
    cancel: "Cancel",
    name: "Workflow Name",
    namePlaceholder: "Enter a workflow name...",
    chooseTrigger: "Select a trigger",
    chooseAction: "Select an action",
    instagramComment: "New Instagram comment",
    newMessage: "New Instagram message",
    keyword: "Message contains a keyword",
    newFollower: "New follower",
    sendDM: "Send direct message",
    aiReply: "Generate AI response",
    createLead: "Create CRM contact",
    humanReview: "Send to human operator",
    workflowCreated: "Workflow created successfully.",
    demo: "Demo mode: workflows are not connected to n8n yet.",
    activity: "Recent Automation Activity",
    noActivity: "No real execution history is available yet.",
    sample: "Sample",
  },
  fa: {
    title: "مرکز اتوماسیون",
    subtitle: "مدیریت و نظارت بر گردش‌کارهای خودکار کسب‌وکار.",
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    crm: "مدیریت مشتریان",
    ai: "مدیریت هوش مصنوعی",
    total: "کل گردش‌کارها",
    active: "گردش‌کارهای فعال",
    executions: "مجموع اجراها",
    success: "نرخ موفقیت",
    workflows: "گردش‌کارهای شما",
    workflowsDescription: "فرایندهای خودکار کسب‌وکار خود را مدیریت کنید.",
    create: "ساخت گردش‌کار",
    search: "جستجوی گردش‌کار...",
    all: "همه",
    running: "فعال",
    paused: "متوقف",
    trigger: "محرک",
    action: "عملیات",
    runs: "تعداد اجرا",
    status: "وضعیت",
    edit: "ویرایش",
    delete: "حذف",
    noResults: "گردش‌کاری پیدا نشد.",
    builder: "طراحی گردش‌کار",
    builderDescription: "هر گردش‌کار یک رویداد را به یک یا چند عملیات خودکار متصل می‌کند.",
    event: "وقتی رویدادی رخ می‌دهد",
    process: "پردازش رویداد",
    result: "اجرای عملیات",
    triggerNode: "محرک",
    conditionNode: "شرط",
    actionNode: "عملیات",
    save: "ذخیره گردش‌کار",
    cancel: "انصراف",
    name: "نام گردش‌کار",
    namePlaceholder: "نام گردش‌کار را وارد کنید...",
    chooseTrigger: "انتخاب محرک",
    chooseAction: "انتخاب عملیات",
    instagramComment: "ثبت کامنت جدید در اینستاگرام",
    newMessage: "دریافت پیام جدید اینستاگرام",
    keyword: "وجود کلمه مشخص در پیام",
    newFollower: "دریافت دنبال‌کننده جدید",
    sendDM: "ارسال پیام دایرکت",
    aiReply: "تولید پاسخ با هوش مصنوعی",
    createLead: "ثبت مخاطب در CRM",
    humanReview: "ارجاع به اپراتور انسانی",
    workflowCreated: "گردش‌کار با موفقیت ساخته شد.",
    demo: "حالت نمایشی: گردش‌کارها هنوز به n8n متصل نیستند.",
    activity: "فعالیت‌های اخیر اتوماسیون",
    noActivity: "هنوز سابقه اجرای واقعی در دسترس نیست.",
    sample: "نمونه",
  },
};

const initialWorkflows: Workflow[] = [
  {
    id: 1,
    name: "Comment to DM",
    description: "Send a direct message after a qualifying comment.",
    trigger: "instagramComment",
    action: "sendDM",
    icon: "✉",
    color: "violet",
    enabled: true,
    runs: 1248,
  },
  {
    id: 2,
    name: "AI Message Assistant",
    description: "Prepare AI responses for incoming customer messages.",
    trigger: "newMessage",
    action: "aiReply",
    icon: "✧",
    color: "blue",
    enabled: true,
    runs: 856,
  },
  {
    id: 3,
    name: "New Lead Detection",
    description: "Create a CRM contact when a new lead is identified.",
    trigger: "keyword",
    action: "createLead",
    icon: "♙",
    color: "emerald",
    enabled: true,
    runs: 342,
  },
  {
    id: 4,
    name: "Human Escalation",
    description: "Forward sensitive conversations to a human operator.",
    trigger: "newMessage",
    action: "humanReview",
    icon: "♧",
    color: "orange",
    enabled: false,
    runs: 96,
  },
];

const colorStyles: Record<string, string> = {
  violet: "bg-violet-50 text-violet-600",
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-600",
};

export default function AutomationPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [workflows, setWorkflows] = useState(initialWorkflows);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [builderOpen, setBuilderOpen] = useState(false);
  const [workflowName, setWorkflowName] = useState("");
  const [selectedTrigger, setSelectedTrigger] = useState("newMessage");
  const [selectedAction, setSelectedAction] = useState("aiReply");
  const [notice, setNotice] = useState("");

  const t = translations[language];

  const triggerOptions = [
    { id: "instagramComment", label: t.instagramComment },
    { id: "newMessage", label: t.newMessage },
    { id: "keyword", label: t.keyword },
    { id: "newFollower", label: t.newFollower },
  ];

  const actionOptions = [
    { id: "sendDM", label: t.sendDM },
    { id: "aiReply", label: t.aiReply },
    { id: "createLead", label: t.createLead },
    { id: "humanReview", label: t.humanReview },
  ];

  const filteredWorkflows = workflows.filter((workflow) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "running" && workflow.enabled) ||
      (filter === "paused" && !workflow.enabled);

    const matchesSearch = workflow.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const activeCount = workflows.filter((item) => item.enabled).length;
  const totalRuns = workflows.reduce((sum, item) => sum + item.runs, 0);

  function toggleWorkflow(id: number) {
    setWorkflows((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  }

  function createWorkflow() {
    if (!workflowName.trim()) {
      setNotice(isFa ? "لطفاً نام گردش‌کار را وارد کنید." : "Please enter a workflow name.");
      return;
    }

    const newWorkflow: Workflow = {
      id: Math.max(0, ...workflows.map((item) => item.id)) + 1,
      name: workflowName.trim(),
      description: isFa ? "گردش‌کار جدید شما" : "Your newly created workflow.",
      trigger: selectedTrigger,
      action: selectedAction,
      icon: "⟳",
      color: "violet",
      enabled: false,
      runs: 0,
    };

    setWorkflows((previous) => [newWorkflow, ...previous]);
    setWorkflowName("");
    setBuilderOpen(false);
    setNotice(t.workflowCreated);
    setFilter("all");
    setSearch("");
  }

  function getTriggerLabel(id: string) {
    return triggerOptions.find((item) => item.id === id)?.label ?? id;
  }

  function getActionLabel(id: string) {
    return actionOptions.find((item) => item.id === id)?.label ?? id;
  }

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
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
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold text-indigo-600">AUTOMATION WORKSPACE</p>
            <h1 className="text-2xl font-bold text-slate-900">{t.title}</h1>
            <p className="mt-2 text-sm text-slate-400">{t.subtitle}</p>
          </div>

          <button
            onClick={() => {
              setNotice("");
              setBuilderOpen(true);
            }}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
          >
            + {t.create}
          </button>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: t.total, value: workflows.length, icon: "⟳", color: "violet" },
            { label: t.active, value: activeCount, icon: "✓", color: "emerald" },
            { label: t.executions, value: totalRuns.toLocaleString(), icon: "▤", color: "blue" },
            { label: t.success, value: "98.2%", icon: "↗", color: "orange" },
          ].map((item) => (
            <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400">{item.label}</p>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${colorStyles[item.color]}`}>
                  {item.icon}
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">{item.value}</p>
            </article>
          ))}
        </div>

        {/* WORKFLOW LIST */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold">{t.workflows}</h2>
              <p className="mt-1 text-xs text-slate-400">{t.workflowsDescription}</p>
            </div>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-none focus:border-indigo-400 sm:w-64"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { id: "all", label: t.all },
              { id: "running", label: t.running },
              { id: "paused", label: t.paused },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  filter === item.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-indigo-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {filteredWorkflows.map((workflow) => (
              <article
                key={workflow.id}
                className="rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-slate-50/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${colorStyles[workflow.color]}`}>
                      {workflow.icon}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-bold">{workflow.name}</h3>
                      <p className="mt-1 text-[10px] text-slate-400">{workflow.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden text-end sm:block">
                      <p className="text-[10px] text-slate-400">{t.runs}</p>
                      <p className="mt-1 text-xs font-bold">{workflow.runs.toLocaleString()}</p>
                    </div>

                    <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${
                      workflow.enabled
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      {workflow.enabled ? t.running : t.paused}
                    </span>

                    <button
                      role="switch"
                      aria-checked={workflow.enabled}
                      aria-label={`${workflow.name} ${t.status}`}
                      onClick={() => toggleWorkflow(workflow.id)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        workflow.enabled ? "bg-indigo-600" : "bg-slate-300"
                      }`}
                    >
                      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                        workflow.enabled
                          ? isFa ? "right-1" : "left-6"
                          : isFa ? "right-6" : "left-1"
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 text-[9px] font-semibold text-slate-400">{t.trigger}</p>
                    <p className="text-[10px] font-medium text-slate-600">{getTriggerLabel(workflow.trigger)}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-[9px] font-semibold text-slate-400">{t.action}</p>
                    <p className="text-[10px] font-medium text-slate-600">{getActionLabel(workflow.action)}</p>
                  </div>
                </div>
              </article>
            ))}

            {filteredWorkflows.length === 0 && (
              <div className="rounded-xl bg-slate-50 p-8 text-center text-xs text-slate-400">
                {t.noResults}
              </div>
            )}
          </div>
        </section>

        {/* WORKFLOW CONCEPT */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-sm font-bold">{t.builder}</h2>
          <p className="mt-1 text-xs text-slate-400">{t.builderDescription}</p>

          <div className="mt-6 grid grid-cols-1 items-center gap-3 md:grid-cols-3">
            {[
              { icon: "⚡", title: t.triggerNode, detail: t.event, color: "bg-amber-50 text-amber-600" },
              { icon: "◇", title: t.conditionNode, detail: t.process, color: "bg-violet-50 text-violet-600" },
              { icon: "✓", title: t.actionNode, detail: t.result, color: "bg-emerald-50 text-emerald-600" },
            ].map((node, index) => (
              <div key={node.title} className="relative flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${node.color}`}>
                  {node.icon}
                </span>
                <div>
                  <p className="text-xs font-bold">{node.title}</p>
                  <p className="mt-1 text-[10px] text-slate-400">{node.detail}</p>
                </div>
                {index < 2 && (
                  <span className="absolute -bottom-5 start-1/2 z-10 hidden -translate-x-1/2 text-slate-300 md:block">
                    {isFa ? "↓" : "→"}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ACTIVITY AND NOTICE */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold">{t.activity}</h2>
            <p className="mt-4 rounded-xl bg-slate-50 p-5 text-xs text-slate-400">
              {t.noActivity}
            </p>
          </section>

          <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg text-indigo-600">
                ⓘ
              </span>
              <h2 className="text-sm font-bold text-indigo-900">{t.demo}</h2>
            </div>
            <p className="mt-3 text-xs leading-6 text-indigo-800/70">
              {isFa
                ? "در مرحله اتصال n8n، این گردش‌کارها به فرآیندهای واقعی تبدیل می‌شوند و وضعیت اجرا، خطاها و گزارش‌ها از سیستم دریافت خواهند شد."
                : "In the n8n integration phase, these workflows will become real processes, and execution status, errors, and reports will come from the automation engine."}
            </p>
          </section>
        </div>

        <footer className="mt-8 flex flex-wrap justify-between gap-2 text-[10px] text-slate-400">
          <span>© 2026 Smart Instagram AI Manager</span>
          <span>Automation Center · Version 1.0.0</span>
        </footer>
      </div>

      {/* CREATE WORKFLOW MODAL */}
      {builderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">{t.builder}</h2>
              <button
                onClick={() => setBuilderOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold">{t.name}</label>
                <input
                  value={workflowName}
                  onChange={(event) => setWorkflowName(event.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.chooseTrigger}</label>
                <select
                  value={selectedTrigger}
                  onChange={(event) => setSelectedTrigger(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs outline-none focus:border-indigo-500"
                >
                  {triggerOptions.map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.chooseAction}</label>
                <select
                  value={selectedAction}
                  onChange={(event) => setSelectedAction(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs outline-none focus:border-indigo-500"
                >
                  {actionOptions.map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </select>
              </div>

              {notice && (
                <p className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
                  {notice}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={createWorkflow}
                  className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  {t.save}
                </button>
                <button
                  onClick={() => setBuilderOpen(false)}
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
