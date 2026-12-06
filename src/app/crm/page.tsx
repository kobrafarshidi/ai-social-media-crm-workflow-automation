
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

type Language = "en" | "fa";
type CustomerStatus = "Lead" | "Customer" | "Interested" | "Inactive";

type Customer = {
  id: number;
  name: string;
  username: string;
  initials: string;
  color: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  interest: string;
  lastContact: string;
  totalMessages: number;
  notes: string;
};

const initialCustomers: Customer[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "@sarah_design",
    initials: "SJ",
    color: "bg-pink-100 text-pink-700",
    email: "sarah@example.com",
    phone: "+1 202 555 0101",
    status: "Lead",
    interest: "Black handbag",
    lastContact: "Today",
    totalMessages: 12,
    notes: "Interested in the new collection. Follow up about black color availability.",
  },
  {
    id: 2,
    name: "Michael Smith",
    username: "@michael_store",
    initials: "MS",
    color: "bg-blue-100 text-blue-700",
    email: "michael@example.com",
    phone: "+1 202 555 0102",
    status: "Customer",
    interest: "Online order",
    lastContact: "Today",
    totalMessages: 24,
    notes: "Previous customer. Asked about order delivery.",
  },
  {
    id: 3,
    name: "Emma Wilson",
    username: "@emma_style",
    initials: "EW",
    color: "bg-emerald-100 text-emerald-700",
    email: "emma@example.com",
    phone: "+1 202 555 0103",
    status: "Interested",
    interest: "Product delivery",
    lastContact: "Today",
    totalMessages: 8,
    notes: "Interested in delivery options.",
  },
  {
    id: 4,
    name: "David Brown",
    username: "@david_brown",
    initials: "DB",
    color: "bg-amber-100 text-amber-700",
    email: "david@example.com",
    phone: "+1 202 555 0104",
    status: "Inactive",
    interest: "Subscription plans",
    lastContact: "Yesterday",
    totalMessages: 6,
    notes: "Needs another follow-up in the future.",
  },
  {
    id: 5,
    name: "Olivia Taylor",
    username: "@olivia_taylor",
    initials: "OT",
    color: "bg-violet-100 text-violet-700",
    email: "olivia@example.com",
    phone: "+1 202 555 0105",
    status: "Lead",
    interest: "New products",
    lastContact: "Yesterday",
    totalMessages: 15,
    notes: "Asked about available products and prices.",
  },
];

const translations = {
  en: {
    title: "CRM & Contacts",
    subtitle: "Manage customer profiles and relationships.",
    dashboard: "Dashboard",
    inbox: "Inbox",
    search: "Search customers...",
    all: "All",
    leads: "Leads",
    customers: "Customers",
    interested: "Interested",
    inactive: "Inactive",
    totalContacts: "Total Contacts",
    newLeads: "New Leads",
    activeCustomers: "Active Customers",
    followUps: "Follow-ups",
    contacts: "Contacts",
    customerDetails: "Customer Details",
    instagram: "Instagram Username",
    email: "Email Address",
    phone: "Phone Number",
    status: "Customer Status",
    interest: "Main Interest",
    lastContact: "Last Contact",
    messages: "Total Messages",
    notes: "Customer Notes",
    editNotes: "Edit Notes",
    saveNotes: "Save Notes",
    cancel: "Cancel",
    noNotes: "No notes available.",
    notePlaceholder: "Write customer notes...",
    lead: "New Lead",
    customer: "Customer",
    interestedStatus: "Interested",
    inactiveStatus: "Inactive",
    noResults: "No customers found.",
    demo: "Demo data — customer information is not saved to a database yet.",
    addCustomer: "Add Customer",
    addLater: "This feature will be available in a future step.",
    today: "Today",
    yesterday: "Yesterday",
    profile: "Profile",
  },
  fa: {
    title: "مدیریت مشتریان و مخاطبین",
    subtitle: "مدیریت اطلاعات و ارتباط با مشتریان.",
    dashboard: "داشبورد",
    inbox: "صندوق پیام‌ها",
    search: "جستجوی مشتری...",
    all: "همه",
    leads: "مشتریان بالقوه",
    customers: "خریداران",
    interested: "علاقه‌مند",
    inactive: "غیرفعال",
    totalContacts: "کل مخاطبین",
    newLeads: "مشتریان بالقوه",
    activeCustomers: "مشتریان فعال",
    followUps: "نیازمند پیگیری",
    contacts: "فهرست مخاطبین",
    customerDetails: "اطلاعات مشتری",
    instagram: "شناسه اینستاگرام",
    email: "آدرس ایمیل",
    phone: "شماره تلفن",
    status: "وضعیت مشتری",
    interest: "موضوع مورد علاقه",
    lastContact: "آخرین ارتباط",
    messages: "تعداد پیام‌ها",
    notes: "یادداشت‌های مشتری",
    editNotes: "ویرایش یادداشت",
    saveNotes: "ذخیره یادداشت",
    cancel: "لغو",
    noNotes: "یادداشتی ثبت نشده است.",
    notePlaceholder: "یادداشت مشتری را بنویسید...",
    lead: "مشتری بالقوه",
    customer: "خریدار",
    interestedStatus: "علاقه‌مند",
    inactiveStatus: "غیرفعال",
    noResults: "مشتری‌ای پیدا نشد.",
    demo: "اطلاعات نمایشی است و هنوز در دیتابیس ذخیره نمی‌شود.",
    addCustomer: "افزودن مشتری",
    addLater: "این قابلیت در مراحل بعدی اضافه می‌شود.",
    today: "امروز",
    yesterday: "دیروز",
    profile: "پروفایل",
  },
};

export default function CRMPage() {
  const { language, setLanguage, isFa } = useLanguage();
  const [customers, setCustomers] = useState(initialCustomers);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");

  const t = translations[language];

  const selected = customers.find((item) => item.id === selectedId);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.username.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        customer.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filter]);

  const statusLabels: Record<CustomerStatus, string> = {
    Lead: t.lead,
    Customer: t.customer,
    Interested: t.interestedStatus,
    Inactive: t.inactiveStatus,
  };

  const statusColors: Record<CustomerStatus, string> = {
    Lead: "bg-blue-50 text-blue-700",
    Customer: "bg-emerald-50 text-emerald-700",
    Interested: "bg-violet-50 text-violet-700",
    Inactive: "bg-slate-100 text-slate-500",
  };

  function startEditingNotes() {
    if (!selected) return;
    setNotesDraft(selected.notes);
    setEditingNotes(true);
  }

  function saveNotes() {
    if (!selected) return;

    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === selectedId
          ? { ...customer, notes: notesDraft }
          : customer
      )
    );

    setEditingNotes(false);
  }

  function changeStatus(status: CustomerStatus) {
    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === selectedId
          ? { ...customer, status }
          : customer
      )
    );
  }

  const stats = [
    {
      label: t.totalContacts,
      value: customers.length,
      icon: "♙",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: t.newLeads,
      value: customers.filter((c) => c.status === "Lead").length,
      icon: "✧",
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: t.activeCustomers,
      value: customers.filter((c) => c.status === "Customer").length,
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: t.followUps,
      value: customers.filter(
        (c) => c.status === "Interested" || c.status === "Inactive"
      ).length,
      icon: "◷",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f7f8fc] text-slate-800"
    >
      <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
        <div>
          <div className="flex flex-wrap items-center gap-3">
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

            <h1 className="text-base font-bold">{t.title}</h1>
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

      <div className="mx-auto max-w-[1500px] p-4 md:p-7">

        {/* PAGE INTRODUCTION */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {t.subtitle}
            </p>
          </div>

          <button
            onClick={() => window.alert(t.addLater)}
            className="rounded-xl bg-indigo-600 px-4 py-3 text-xs font-semibold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700"
          >
            + {t.addCustomer}
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                  <h3 className="mt-3 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* MAIN CRM AREA */}
        <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">

          {/* CONTACT TABLE */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold">{t.contacts}</h3>
                <span className="text-[11px] text-slate-400">
                  {filteredCustomers.length} / {customers.length}
                </span>
              </div>

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.search}
                className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-none focus:border-indigo-400"
              />

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  ["All", t.all],
                  ["Lead", t.leads],
                  ["Customer", t.customers],
                  ["Interested", t.interested],
                  ["Inactive", t.inactive],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setFilter(value)}
                    className={`rounded-lg px-3 py-2 text-[10px] font-semibold transition ${
                      filter === value
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-500 hover:bg-indigo-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-start">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-5 py-4 text-start text-[10px] font-semibold text-slate-400">
                      {t.profile}
                    </th>
                    <th className="px-4 py-4 text-start text-[10px] font-semibold text-slate-400">
                      {t.status}
                    </th>
                    <th className="px-4 py-4 text-start text-[10px] font-semibold text-slate-400">
                      {t.interest}
                    </th>
                    <th className="px-4 py-4 text-start text-[10px] font-semibold text-slate-400">
                      {t.lastContact}
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      onClick={() => {
                        setSelectedId(customer.id);
                        setEditingNotes(false);
                      }}
                      className={`cursor-pointer transition ${
                        selectedId === customer.id
                          ? "bg-indigo-50/70"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${customer.color}`}>
                            {customer.initials}
                          </div>

                          <div>
                            <p className="text-xs font-bold">
                              {customer.name}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {customer.username}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[9px] font-semibold ${statusColors[customer.status]}`}>
                          {statusLabels[customer.status]}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-[10px] text-slate-500">
                        {customer.interest}
                      </td>

                      <td className="px-4 py-4 text-[10px] text-slate-400">
                        {customer.lastContact === "Today"
                          ? t.today
                          : t.yesterday}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredCustomers.length === 0 && (
                <p className="p-10 text-center text-xs text-slate-400">
                  {t.noResults}
                </p>
              )}
            </div>
          </section>

          {/* CUSTOMER PROFILE */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold">{t.customerDetails}</h3>

            {selected && (
              <>
                <div className="mt-6 flex flex-col items-center border-b border-slate-100 pb-6 text-center">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold ${selected.color}`}>
                    {selected.initials}
                  </div>

                  <h4 className="mt-3 text-sm font-bold">
                    {selected.name}
                  </h4>

                  <p className="mt-1 text-xs text-slate-400">
                    {selected.username}
                  </p>

                  <span className={`mt-3 rounded-full px-3 py-1.5 text-[10px] font-semibold ${statusColors[selected.status]}`}>
                    {statusLabels[selected.status]}
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {t.instagram}
                    </p>
                    <p className="mt-2 text-xs font-medium">
                      {selected.username}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {t.email}
                    </p>
                    <p className="mt-2 break-all text-xs font-medium">
                      {selected.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {t.phone}
                    </p>
                    <p className="mt-2 text-xs font-medium">
                      {selected.phone}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {t.interest}
                    </p>
                    <p className="mt-2 text-xs font-medium">
                      {selected.interest}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {t.messages}
                    </p>
                    <p className="mt-2 text-xs font-bold text-indigo-600">
                      {selected.totalMessages}
                    </p>
                  </div>
                </div>

                {/* CHANGE CUSTOMER STATUS */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <label className="text-[10px] font-semibold text-slate-400">
                    {t.status}
                  </label>

                  <select
                    value={selected.status}
                    onChange={(event) =>
                      changeStatus(event.target.value as CustomerStatus)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs outline-none focus:border-indigo-400"
                  >
                    <option value="Lead">{t.lead}</option>
                    <option value="Customer">{t.customer}</option>
                    <option value="Interested">{t.interestedStatus}</option>
                    <option value="Inactive">{t.inactiveStatus}</option>
                  </select>
                </div>

                {/* CUSTOMER NOTES */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold">{t.notes}</h4>

                    {!editingNotes && (
                      <button
                        onClick={startEditingNotes}
                        className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        {t.editNotes}
                      </button>
                    )}
                  </div>

                  {editingNotes ? (
                    <div className="mt-3">
                      <textarea
                        value={notesDraft}
                        onChange={(event) => setNotesDraft(event.target.value)}
                        rows={5}
                        placeholder={t.notePlaceholder}
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-6 outline-none focus:border-indigo-400"
                      />

                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={saveNotes}
                          className="rounded-lg bg-indigo-600 px-3 py-2 text-[10px] font-semibold text-white"
                        >
                          {t.saveNotes}
                        </button>

                        <button
                          onClick={() => setEditingNotes(false)}
                          className="rounded-lg bg-slate-100 px-3 py-2 text-[10px] font-semibold text-slate-500"
                        >
                          {t.cancel}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 rounded-xl bg-amber-50 p-3 text-[11px] leading-6 text-amber-800">
                      {selected.notes || t.noNotes}
                    </p>
                  )}
                </div>
              </>
            )}
          </aside>
        </div>

        <p className="mt-5 text-center text-[10px] text-slate-400">
          {t.demo}
        </p>
      </div>
    </main>
  );
}
