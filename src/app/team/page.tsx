
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "fa" | "en";
type Role = "Admin" | "Operator" | "Viewer";
type Status = "Active" | "Inactive";

type Member = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  initials: string;
  color: string;
  joined: string;
};

const translations = {
  fa: {
    title: "مدیریت اعضای تیم",
    subtitle: "اعضای تیم و سطح دسترسی آن‌ها را مدیریت کنید.",
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    addMember: "افزودن عضو",
    total: "کل اعضا",
    admins: "مدیران",
    operators: "اپراتورها",
    active: "اعضای فعال",
    search: "جستجوی نام یا ایمیل...",
    all: "همه",
    admin: "مدیر",
    operator: "اپراتور",
    viewer: "مشاهده‌گر",
    name: "نام",
    email: "ایمیل",
    role: "نقش",
    status: "وضعیت",
    joined: "تاریخ عضویت",
    actions: "عملیات",
    activeStatus: "فعال",
    inactiveStatus: "غیرفعال",
    edit: "ویرایش",
    delete: "حذف",
    cancel: "انصراف",
    save: "ذخیره تغییرات",
    invite: "افزودن عضو",
    namePlaceholder: "نام و نام خانوادگی",
    emailPlaceholder: "example@email.com",
    selectRole: "انتخاب نقش",
    empty: "عضوی پیدا نشد.",
    required: "نام و ایمیل را وارد کنید.",
    invalidEmail: "فرمت ایمیل صحیح نیست.",
    added: "عضو جدید اضافه شد.",
    updated: "اطلاعات عضو ویرایش شد.",
    deleted: "عضو حذف شد.",
    confirmDelete: "آیا از حذف این عضو مطمئن هستید؟",
    teamAccess: "سطوح دسترسی",
    adminDesc: "مدیریت کامل تنظیمات و اعضای تیم",
    operatorDesc: "مدیریت مکالمات و پاسخ‌گویی به مشتریان",
    viewerDesc: "مشاهده اطلاعات و گزارش‌ها بدون امکان ویرایش",
    note: "نسخه نمایشی: اطلاعات اعضا فعلاً فقط در حافظه صفحه نگهداری می‌شوند. دعوت واقعی و کنترل دسترسی در مراحل بعد اضافه خواهد شد.",
  },
  en: {
    title: "Team Management",
    subtitle: "Manage team members and their access permissions.",
    dashboard: "Dashboard",
    inbox: "Unified Inbox",
    addMember: "Add Member",
    total: "Total Members",
    admins: "Administrators",
    operators: "Operators",
    active: "Active Members",
    search: "Search name or email...",
    all: "All",
    admin: "Admin",
    operator: "Operator",
    viewer: "Viewer",
    name: "Name",
    email: "Email",
    role: "Role",
    status: "Status",
    joined: "Joined",
    actions: "Actions",
    activeStatus: "Active",
    inactiveStatus: "Inactive",
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel",
    save: "Save Changes",
    invite: "Add Member",
    namePlaceholder: "Full name",
    emailPlaceholder: "example@email.com",
    selectRole: "Select role",
    empty: "No team members found.",
    required: "Please enter a name and email.",
    invalidEmail: "Please enter a valid email address.",
    added: "New member added.",
    updated: "Member information updated.",
    deleted: "Member deleted.",
    confirmDelete: "Are you sure you want to delete this member?",
    teamAccess: "Access Levels",
    adminDesc: "Full management of settings and team members",
    operatorDesc: "Manage conversations and respond to customers",
    viewerDesc: "View information and reports without editing",
    note: "Demo version: member data is currently stored only in page memory. Real invitations and access control will be added later.",
  },
};

const initialMembers: Member[] = [
  {
    id: 1,
    name: "Kobra Farshidi",
    email: "admin@example.com",
    role: "Admin",
    status: "Active",
    initials: "KF",
    color: "bg-violet-100 text-violet-700",
    joined: "2026-11-01",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Operator",
    status: "Active",
    initials: "SJ",
    color: "bg-pink-100 text-pink-700",
    joined: "2026-11-10",
  },
  {
    id: 3,
    name: "Michael Smith",
    email: "michael@example.com",
    role: "Operator",
    status: "Active",
    initials: "MS",
    color: "bg-blue-100 text-blue-700",
    joined: "2026-11-15",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    role: "Viewer",
    status: "Inactive",
    initials: "EW",
    color: "bg-emerald-100 text-emerald-700",
    joined: "2026-11-20",
  },
];

export default function TeamPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Operator");
  const [status, setStatus] = useState<Status>("Active");

  const t = translations[language];

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        member.role === filter ||
        member.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [members, search, filter]);

  const stats = [
    {
      label: t.total,
      value: members.length,
      icon: "♙",
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: t.admins,
      value: members.filter((m) => m.role === "Admin").length,
      icon: "♛",
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: t.operators,
      value: members.filter((m) => m.role === "Operator").length,
      icon: "♧",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: t.active,
      value: members.filter((m) => m.status === "Active").length,
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  function resetForm() {
    setName("");
    setEmail("");
    setRole("Operator");
    setStatus("Active");
    setEditingId(null);
    setError("");
  }

  function openAddModal() {
    resetForm();
    setNotice("");
    setModalOpen(true);
  }

  function openEditModal(member: Member) {
    setEditingId(member.id);
    setName(member.name);
    setEmail(member.email);
    setRole(member.role);
    setStatus(member.status);
    setError("");
    setNotice("");
    setModalOpen(true);
  }

  function saveMember() {
    if (!name.trim() || !email.trim()) {
      setError(t.required);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError(t.invalidEmail);
      return;
    }

    const duplicate = members.some(
      (member) =>
        member.email.toLowerCase() === email.trim().toLowerCase() &&
        member.id !== editingId
    );

    if (duplicate) {
      setError(
        isFa
          ? "این ایمیل قبلاً ثبت شده است."
          : "This email is already registered."
      );
      return;
    }

    if (editingId !== null) {
      setMembers((previous) =>
        previous.map((member) =>
          member.id === editingId
            ? {
                ...member,
                name: name.trim(),
                email: email.trim(),
                role,
                status,
                initials: name
                  .trim()
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase(),
              }
            : member
        )
      );

      setNotice(t.updated);
    } else {
      const initials = name
        .trim()
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      const colors = [
        "bg-blue-100 text-blue-700",
        "bg-violet-100 text-violet-700",
        "bg-emerald-100 text-emerald-700",
        "bg-pink-100 text-pink-700",
      ];

      const newMember: Member = {
        id: Math.max(0, ...members.map((m) => m.id)) + 1,
        name: name.trim(),
        email: email.trim(),
        role,
        status,
        initials,
        color: colors[members.length % colors.length],
        joined: new Date().toISOString().slice(0, 10),
      };

      setMembers((previous) => [newMember, ...previous]);
      setNotice(t.added);
    }

    setModalOpen(false);
    resetForm();
  }

  function deleteMember(id: number) {
    if (!window.confirm(t.confirmDelete)) return;

    setMembers((previous) => previous.filter((m) => m.id !== id));
    setNotice(t.deleted);
  }

  function roleLabel(value: Role) {
    if (value === "Admin") return t.admin;
    if (value === "Operator") return t.operator;
    return t.viewer;
  }

  function statusLabel(value: Status) {
    return value === "Active" ? t.activeStatus : t.inactiveStatus;
  }

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      <div className="mx-auto max-w-[1450px] p-5 md:p-8">

        {/* HEADER */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            >
              {isFa ? "→" : "←"}
            </Link>

            <div>
              <p className="mb-1 text-[10px] font-bold tracking-widest text-indigo-600">
                SMART INSTAGRAM AI
              </p>
              <h1 className="text-xl font-bold text-slate-900 md:text-2xl">
                {t.title}
              </h1>
              <p className="mt-1 text-xs text-slate-400">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                onClick={() => setLanguage("fa")}
                className={`rounded-lg px-3 py-2 text-[11px] font-bold ${
                  language === "fa"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                FA
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-3 py-2 text-[11px] font-bold ${
                  language === "en"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={openAddModal}
              className="rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              + {t.addMember}
            </button>
          </div>
        </header>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400">
                  {stat.label}
                </p>
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${stat.color}`}>
                  {stat.icon}
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </p>
            </article>
          ))}
        </section>

        {/* TEAM LIST */}
        <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold">{t.title}</h2>
              <p className="mt-1 text-[11px] text-slate-400">
                {members.length} {isFa ? "عضو ثبت‌شده" : "registered members"}
              </p>
            </div>
          </div>

          {notice && (
            <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">
              {notice}
            </p>
          )}

          {/* SEARCH AND FILTER */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-none focus:border-indigo-400 lg:max-w-sm"
            />

            <div className="flex flex-wrap gap-2">
              {[
                { id: "All", label: t.all },
                { id: "Admin", label: t.admin },
                { id: "Operator", label: t.operator },
                { id: "Viewer", label: t.viewer },
                { id: "Active", label: t.activeStatus },
                { id: "Inactive", label: t.inactiveStatus },
              ].map((item) => (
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

          {/* TABLE */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[750px] text-start">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] text-slate-400">
                  <th className="px-3 py-4 text-start font-semibold">{t.name}</th>
                  <th className="px-3 py-4 text-start font-semibold">{t.email}</th>
                  <th className="px-3 py-4 text-start font-semibold">{t.role}</th>
                  <th className="px-3 py-4 text-start font-semibold">{t.status}</th>
                  <th className="px-3 py-4 text-start font-semibold">{t.joined}</th>
                  <th className="px-3 py-4 text-start font-semibold">{t.actions}</th>
                </tr>
              </thead>

              <tbody>
                {filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-slate-50 transition hover:bg-slate-50/80"
                  >
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${member.color}`}>
                          {member.initials}
                        </div>
                        <span className="text-xs font-semibold text-slate-800">
                          {member.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-4 text-xs text-slate-500">
                      {member.email}
                    </td>

                    <td className="px-3 py-4">
                      <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-[10px] font-semibold text-indigo-700">
                        {roleLabel(member.role)}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${
                          member.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        ● {statusLabel(member.status)}
                      </span>
                    </td>

                    <td className="px-3 py-4 text-xs text-slate-400">
                      {member.joined}
                    </td>

                    <td className="px-3 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(member)}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          {t.edit}
                        </button>
                        <button
                          onClick={() => deleteMember(member.id)}
                          className="rounded-lg border border-rose-100 px-3 py-2 text-[10px] font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          {t.delete}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredMembers.length === 0 && (
              <div className="p-10 text-center text-xs text-slate-400">
                {t.empty}
              </div>
            )}
          </div>
        </section>

        {/* ACCESS LEVELS */}
        <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-sm font-bold">{t.teamAccess}</h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                role: t.admin,
                description: t.adminDesc,
                icon: "♛",
                color: "bg-violet-50 text-violet-600",
              },
              {
                role: t.operator,
                description: t.operatorDesc,
                icon: "♧",
                color: "bg-blue-50 text-blue-600",
              },
              {
                role: t.viewer,
                description: t.viewerDesc,
                icon: "◉",
                color: "bg-emerald-50 text-emerald-600",
              },
            ].map((item) => (
              <article
                key={item.role}
                className="rounded-xl border border-slate-100 p-4"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${item.color}`}>
                  {item.icon}
                </div>
                <h3 className="mt-4 text-xs font-bold">{item.role}</h3>
                <p className="mt-2 text-[11px] leading-6 text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* NOTICE */}
        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs leading-6 text-indigo-900">
          {t.note}
        </div>

        <footer className="mt-8 flex flex-wrap justify-between gap-2 text-[10px] text-slate-400">
          <span>© 2026 Smart Instagram AI Manager</span>
          <span>Team Management · Version 1.0.0</span>
        </footer>
      </div>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">
                {editingId !== null ? t.edit : t.addMember}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold">{t.name}</label>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.email}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.role}</label>
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value as Role)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs outline-none focus:border-indigo-500"
                >
                  <option value="Admin">{t.admin}</option>
                  <option value="Operator">{t.operator}</option>
                  <option value="Viewer">{t.viewer}</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">{t.status}</label>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as Status)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs outline-none focus:border-indigo-500"
                >
                  <option value="Active">{t.activeStatus}</option>
                  <option value="Inactive">{t.inactiveStatus}</option>
                </select>
              </div>

              {error && (
                <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700">
                  {error}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={saveMember}
                  className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  {editingId !== null ? t.save : t.invite}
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
