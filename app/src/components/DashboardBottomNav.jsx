import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function DashboardBottomNav({ items, base }) {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <nav style={{
      position: "fixed",
      bottom: 0, left: 0, right: 0,
      background: "var(--bg2)",
      borderTop: "1px solid var(--blue)",
      justifyContent: "space-around",
      padding: "8px 0",
      paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))",
      zIndex: 40,
    }}
      className="flex md:hidden"
    >
      {items.map((item) => {
        const to = `${base}/${item.key}`;
        const Icon = item.icon;
        const isActive = location.pathname === to;
        return (
          <NavLink
            key={item.key}
            to={to}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: "4px 8px",
              color: isActive ? "var(--acc)" : "var(--sub)",
              textDecoration: "none",
              fontSize: 10,
              fontWeight: isActive ? 600 : 400,
            }}
          >
            <Icon size={20} />
            <span>{t(item.labelKey)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
