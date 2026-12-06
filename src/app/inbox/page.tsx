
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";
type ReplyMode = "ai" | "approval" | "human";

type Message = {
  id: number;
  text: string;
  sender: "customer" | "agent";
  time: string;
};

type Conversation = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  color: string;
  lastMessage: string;
  time: string;
  unread: number;
  status: string;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "@sarah_design",
    avatar: "SJ",
    color: "bg-pink-100 text-pink-700",
    lastMessage: "Do you have this in black?",
    time: "10:42",
    unread: 2,
    status: "New Lead",
    messages: [
      { id: 1, text: "Hello! I saw your latest collection.", sender: "customer", time: "10:35" },
      { id: 2, text: "Welcome! How can we help you?", sender: "agent", time: "10:38" },
      { id: 3, text: "Do you have this in black?", sender: "customer", time: "10:42" },
    ],
  },
  {
    id: 2,
    name: "Michael Smith",
    username: "@michael_store",
    avatar: "MS",
    color: "bg-blue-100 text-blue-700",
    lastMessage: "Thank you for your help!",
    time: "10:18",
    unread: 0,
    status: "Customer",
    messages: [
      { id: 1, text: "I need help with my order.", sender: "customer", time: "10:10" },
      { id: 2, text: "Of course! Please share your order number.", sender: "agent", time: "10:14" },
      { id: 3, text: "Thank you for your help!", sender: "customer", time: "10:18" },
    ],
  },
  {
    id: 3,
    name: "Emma Wilson",
    username: "@emma_style",
    avatar: "EW",
    color: "bg-emerald-100 text-emerald-700",
    lastMessage: "What are your delivery options?",
    time: "09:56",
    unread: 1,
    status: "Interested",
    messages: [
      { id: 1, text: "Hi, I want to know more about your products.", sender: "customer", time: "09:50" },
      { id: 2, text: "What are your delivery options?", sender: "customer", time: "09:56" },
    ],
  },
  {
    id: 4,
    name: "David Brown",
    username: "@david_brown",
    avatar: "DB",
    color: "bg-amber-100 text-amber-700",
    lastMessage: "I will think about it.",
    time: "Yesterday",
    unread: 0,
    status: "Existing Customer",
    messages: [
      { id: 1, text: "Can you tell me about the available plans?", sender: "customer", time: "15:20" },
      { id: 2, text: "Here are our available plans.", sender: "agent", time: "15:25" },
      { id: 3, text: "I will think about it.", sender: "customer", time: "15:30" },
    ],
  },
];

const translations = {
  en: {
    title: "Unified Inbox",
    subtitle: "Manage all your customer conversations in one place.",
    dashboard: "Dashboard",
    search: "Search conversations...",
    all: "All",
    unread: "Unread",
    assigned: "Assigned",
    conversations: "Conversations",
    details: "Customer Details",
    message: "Type your message...",
    send: "Send",
    ai: "AI Auto Reply",
    approval: "Human Approval",
    human: "Human Takeover",
    mode: "Reply Mode",
    profile: "Instagram Profile",
    customer: "Customer Status",
    lead: "New Lead",
    connected: "Not connected yet",
    demo: "Demo data — Instagram is not connected.",
    online: "Online",
    select: "Select a conversation",
    selectHint: "Choose a customer to view the conversation.",
    note: "Internal Notes",
    noteText: "No notes have been added yet.",
    today: "Today",
    placeholder: "Write an internal note...",
    customerName: "Customer",
  },
  fa: {
    title: "صندوق یکپارچه پیام‌ها",
    subtitle: "تمام مکالمات مشتریان را در یک محیط مدیریت کنید.",
    dashboard: "داشبورد",
    search: "جستجوی مکالمات...",
    all: "همه",
    unread: "خوانده‌نشده",
    assigned: "ارجاع‌شده",
    conversations: "مکالمات",
    details: "اطلاعات مشتری",
    message: "پیام خود را بنویسید...",
    send: "ارسال",
    ai: "پاسخ خودکار AI",
    approval: "تأیید انسانی",
    human: "مدیریت اپراتور",
    mode: "حالت پاسخ‌گویی",
    profile: "پروفایل اینستاگرام",
    customer: "وضعیت مشتری",
    lead: "مشتری بالقوه",
    connected: "هنوز متصل نشده",
    demo: "اطلاعات نمایشی است؛ اینستاگرام هنوز متصل نشده است.",
    online: "آنلاین",
    select: "یک مکالمه انتخاب کنید",
    selectHint: "برای مشاهده گفتگو، یکی از مشتریان را انتخاب کنید.",
    note: "یادداشت داخلی",
    noteText: "هنوز یادداشتی ثبت نشده است.",
    today: "امروز",
    placeholder: "یادداشت داخلی بنویسید...",
    customerName: "مشتری",
  },
};

export default function InboxPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [replyMode, setReplyMode] = useState<ReplyMode>("ai");
  const [message, setMessage] = useState("");

  const t = translations[language];

  const selected = conversations.find((item) => item.id === selectedId);

  const filtered = conversations.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.username.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "all" || item.unread > 0;

    return matchesSearch && matchesFilter;
  });

  function sendMessage() {
    if (!message.trim() || !selected) return;

    const newMessage: Message = {
      id: Date.now(),
      text: message.trim(),
      sender: "agent",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setConversations((previous) =>
      previous.map((item) =>
        item.id === selectedId
          ? {
              ...item,
              messages: [...item.messages, newMessage],
              lastMessage: newMessage.text,
              time: newMessage.time,
            }
          : item
      )
    );

    setMessage("");
  }

  function selectConversation(id: number) {
    setSelectedId(id);
    setConversations((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, unread: 0 } : item
      )
    );
  }

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              ← {t.dashboard}
            </Link>
            <h1 className="text-lg font-bold">{t.title}</h1>
          </div>
          <p className="mt-1 hidden text-xs text-slate-400 sm:block">
            {t.subtitle}
          </p>
        </div>

        <button
          onClick={() => setLanguage(isFa ? "en" : "fa")}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-indigo-700"
        >
          {isFa ? "EN" : "FA"}
        </button>
      </header>

      <div className="p-4 md:p-6">
        <div className="grid min-h-[calc(100vh-125px)] grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)_260px]">

          {/* CONVERSATION LIST */}
          <aside className="flex min-h-[400px] flex-col border-b border-slate-200 lg:border-b-0 lg:border-e">
            <div className="border-b border-slate-100 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">{t.conversations}</h2>
                <span className="rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-600">
                  {conversations.length}
                </span>
              </div>

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.search}
                className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs outline-none focus:border-indigo-400"
              />

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`rounded-lg px-3 py-2 text-[11px] font-semibold ${
                    filter === "all"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {t.all}
                </button>
                <button
                  onClick={() => setFilter("unread")}
                  className={`rounded-lg px-3 py-2 text-[11px] font-semibold ${
                    filter === "unread"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {t.unread}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  onClick={() => selectConversation(item.id)}
                  className={`flex w-full items-center gap-3 border-b border-slate-100 p-4 text-start transition ${
                    selectedId === item.id
                      ? "bg-indigo-50/80"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${item.color}`}>
                    {item.avatar}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="truncate text-xs font-bold">
                        {item.name}
                      </p>
                      <span className="shrink-0 text-[9px] text-slate-400">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[10px] text-slate-500">
                      {item.lastMessage}
                    </p>
                    <p className="mt-1 truncate text-[9px] text-slate-400">
                      {item.username}
                    </p>
                  </div>

                  {item.unread > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[9px] font-bold text-white">
                      {item.unread}
                    </span>
                  )}
                </button>
              ))}

              {filtered.length === 0 && (
                <p className="p-5 text-center text-xs text-slate-400">
                  No conversations found.
                </p>
              )}
            </div>
          </aside>

          {/* CHAT WINDOW */}
          <section className="flex min-h-[560px] min-w-0 flex-col">
            {selected ? (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${selected.color}`}>
                      {selected.avatar}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold">{selected.name}</h3>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {selected.username}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-600">
                    ● {t.online}
                  </span>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto bg-[#fafbff] p-5">
                  <p className="text-center text-[10px] text-slate-400">
                    {t.today}
                  </p>

                  {selected.messages.map((item) => (
                    <div
                      key={item.id}
                      className={`flex ${
                        item.sender === "agent"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          item.sender === "agent"
                            ? "rounded-ee-sm bg-indigo-600 text-white"
                            : "rounded-es-sm border border-slate-200 bg-white text-slate-700"
                        }`}
                      >
                        <p className="text-xs leading-6">{item.text}</p>
                        <p className={`mt-2 text-[9px] ${
                          item.sender === "agent"
                            ? "text-indigo-200"
                            : "text-slate-400"
                        }`}>
                          {item.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 bg-white p-4">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold text-slate-400">
                      {t.mode}:
                    </span>
                    {([
                      ["ai", t.ai],
                      ["approval", t.approval],
                      ["human", t.human],
                    ] as const).map(([value, label]) => (
                      <button
                        key={value}
                        onClick={() => setReplyMode(value)}
                        className={`rounded-lg px-2.5 py-1.5 text-[9px] font-semibold ${
                          replyMode === value
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-500 hover:bg-indigo-50"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
                    <input
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") sendMessage();
                      }}
                      placeholder={t.message}
                      className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!message.trim()}
                      className="rounded-lg bg-indigo-600 px-4 py-2.5 text-[11px] font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                    >
                      {t.send}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <span className="text-4xl">✉</span>
                <h3 className="mt-4 text-sm font-bold">{t.select}</h3>
                <p className="mt-2 text-xs text-slate-400">{t.selectHint}</p>
              </div>
            )}
          </section>

          {/* CUSTOMER DETAILS */}
          <aside className="hidden border-s border-slate-200 p-5 xl:block">
            <h3 className="text-xs font-bold">{t.details}</h3>

            {selected && (
              <>
                <div className="mt-7 flex flex-col items-center text-center">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold ${selected.color}`}>
                    {selected.avatar}
                  </div>
                  <h4 className="mt-3 text-sm font-bold">{selected.name}</h4>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {selected.username}
                  </p>
                  <span className="mt-3 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-700">
                    {selected.status}
                  </span>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-5">
                  <p className="text-[10px] font-bold text-slate-400">
                    {t.profile}
                  </p>
                  <p className="mt-2 text-xs font-medium">
                    {selected.username}
                  </p>
                  <p className="mt-2 text-[10px] text-slate-400">
                    {t.connected}
                  </p>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <p className="text-[10px] font-bold text-slate-400">
                    {t.customer}
                  </p>
                  <p className="mt-2 text-xs font-semibold">
                    {selected.status}
                  </p>
                </div>

                <div className="mt-7 rounded-xl bg-amber-50 p-3">
                  <p className="text-[10px] font-bold text-amber-800">
                    {t.note}
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-amber-700">
                    {t.noteText}
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>

        <p className="mt-4 text-center text-[10px] text-slate-400">
          {t.demo}
        </p>
      </div>
    </main>
  );
}
