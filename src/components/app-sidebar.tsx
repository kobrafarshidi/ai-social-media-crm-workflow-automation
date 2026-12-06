"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";

const menuItems = [
  { href: "/", icon: "▦", en: "Dashboard", fa: "داشبورد" },
  { href: "/inbox", icon: "✉", en: "Unified Inbox", fa: "صندوق پیام‌ها" },
  { href: "/crm", icon: "♙", en: "CRM & Contacts", fa: "مدیریت مشتریان" },
  { href: "/ai", icon: "✧", en: "AI Management", fa: "مدیریت هوش مصنوعی" },
  { href: "/automation", icon: "⟳", en: "Automation Center", fa: "مرکز اتوماسیون" },
  { href: "/analytics", icon: "▥", en: "Analytics", fa: "گزارش‌ها و تحلیل" },
  { href: "/knowledge", icon: "▤", en: "Knowledge Base", fa: "پایگاه دانش" },
  { href: "/team", icon: "♧", en: "Team Management", fa: "مدیریت تیم" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { language, setLanguage, isFa } = useLanguage();
  return (
    <aside className={`app-sidebar${isFa ? " is-persian" : " is-english"}`} aria-label="Main navigation">
      <Link href="/" className="app-brand">
        <span className="app-brand-mark">S</span>
        <span className="app-brand-copy">
          <strong>Smart Instagram</strong>
          <small>AI Management Platform</small>
        </span>
      </Link>

      <div className="app-language-switch" aria-label="Language selection">
        <button type="button" onClick={() => setLanguage("en")} className={language === "en" ? "selected" : ""} aria-pressed={language === "en"}>EN</button>
        <button type="button" onClick={() => setLanguage("fa")} className={language === "fa" ? "selected" : ""} aria-pressed={language === "fa"}>فا</button>
      </div>

      <div className="app-menu-heading">{isFa ? "منوی اصلی" : "MAIN MENU"}</div>
      <nav className="app-nav">
        {menuItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`app-nav-link${active ? " is-active" : ""}`}>
              <span className="app-nav-icon" aria-hidden="true">{item.icon}</span>
              <span className="app-nav-labels">
                <span>{isFa ? item.fa : item.en}</span>
              </span>
              {item.href === "/inbox" && <span className="app-inbox-count">8</span>}
            </Link>
          );
        })}
      </nav>

      <div className="app-sidebar-footer">
        <div className="app-ai-card">
          <div className="app-ai-card-top"><span className="app-ai-sparkle">✧</span><span className="app-ai-pill">AI POWERED</span></div>
          <strong>{isFa ? "دستیار هوشمند" : "Smart AI Assistant"}</strong>
          <p>{isFa ? "مدیریت هوشمند مکالمات و مشتریان" : "Smart conversation and customer management"}</p>
          <span className="app-ai-status"><i />{isFa ? "سیستم آماده است" : "Systems ready"}</span>
        </div>
        <div className="app-settings-link app-settings-disabled" aria-disabled="true">
          <span aria-hidden="true">⚙</span>
          <span>{isFa ? "تنظیمات · به‌زودی" : "Settings · Coming soon"}</span>
        </div>
      </div>
    </aside>
  );
}
