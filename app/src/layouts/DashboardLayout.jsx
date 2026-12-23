import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import { MobileProfileMenu } from "@/components/MobileProfileMenu";
import { SidebarFooter } from "@/components/SidebarFooter";
import { DashboardBottomNav } from "@/components/DashboardBottomNav";
import {
  LayoutDashboard, Users, Dumbbell, ClipboardList,
  Trophy, UserCog,
} from "lucide-react";

const NAV_ITEMS = [
  { key: "dashboard", labelKey: "dashboard.navDashboard", icon: LayoutDashboard },
  { key: "alunos",    labelKey: "dashboard.navStudents",   icon: Users },
  { key: "exercicios",labelKey: "dashboard.navExercises",  icon: Dumbbell },
  { key: "treinos",   labelKey: "dashboard.navWorkouts",   icon: ClipboardList },
  { key: "ranking",   labelKey: "dashboard.navRanking",    icon: Trophy },
  { key: "contas",    labelKey: "dashboard.navAccounts",   icon: UserCog, adminOnly: true },
];

export function DashboardLayout() {
  const { t } = useTranslation();
  const { profile, role } = useAuth();
  const location = useLocation();

  const base = location.pathname.startsWith("/admin") ? "/admin" : "/prof";

  const items = NAV_ITEMS.filter((i) => !i.adminOnly || role === "admin");

  function NavItem({ item }) {
    const to = `${base}/${item.key}`;
    const Icon = item.icon;
    return (
      <NavLink
        to={to}
        style={({ isActive }) => ({
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 12px",
          borderRadius: 10,
          fontSize: 14,
          fontWeight: isActive ? 600 : 400,
          color: isActive ? "var(--acc)" : "var(--sub)",
          background: isActive ? "rgba(245,196,0,0.08)" : "transparent",
          textDecoration: "none",
          transition: "all .15s",
        })}
      >
        <Icon size={18} />
        <span>{t(item.labelKey)}</span>
      </NavLink>
    );
  }

  const avatar = profile?.photoURL ? (
    <img
      src={profile.photoURL}
      alt=""
      style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }}
    />
  ) : (
    <div style={{
      width: 32, height: 32, borderRadius: "50%",
      background: "var(--blue)", display: "flex",
      alignItems: "center", justifyContent: "center",
      fontSize: 14, fontWeight: 700, color: "var(--acc)",
    }}>
      {profile?.name?.[0]?.toUpperCase() ?? "?"}
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Top header — mobile only */}
      <header
        className="flex md:hidden"
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          height: 52,
          background: "var(--bg2)",
          borderBottom: "1px solid var(--blue)",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          zIndex: 40,
        }}
      >
        <div>
          <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.2em", color: "var(--sub)", lineHeight: 1 }}>{t("auth.academia")}</p>
          <p style={{ fontSize: 14, fontWeight: 800, color: "var(--acc)", letterSpacing: "0.05em", lineHeight: 1.2 }}>{t("auth.estiloLivre")}</p>
        </div>
        <MobileProfileMenu profile={profile} role={role} avatar={avatar} />
      </header>

      {/* Sidebar — desktop */}
      <aside style={{
        width: 220,
        background: "var(--bg2)",
        borderRight: "1px solid var(--blue)",
        flexDirection: "column",
        padding: "20px 12px",
        position: "fixed",
        top: 0, left: 0, bottom: 0,
        zIndex: 40,
      }}
        className="hidden md:flex"
      >
        {/* Logo */}
        <div style={{ padding: "8px 12px 20px", marginBottom: 8 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", color: "var(--sub)" }}>{t("auth.academia")}</p>
          <p style={{ fontSize: 18, fontWeight: 800, color: "var(--acc)", letterSpacing: "0.05em" }}>
            {t("auth.estiloLivre")}
          </p>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          {items.map((item) => <NavItem key={item.key} item={item} />)}
        </nav>

        <SidebarFooter profile={profile} role={role} avatar={avatar} />
      </aside>

      {/* Main */}
      <main style={{ flex: 1 }}
        className="ml-0 pt-[52px] pb-20 md:ml-[220px] md:pt-0 md:pb-0"
      >
        <Outlet />
      </main>

      <DashboardBottomNav items={items} base={base} />
    </div>
  );
}
