import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, Dumbbell } from "lucide-react";

const btnStyle = {
  display: "flex", alignItems: "center", gap: 8,
  padding: "8px 12px", borderRadius: 8,
  background: "transparent", border: "none",
  cursor: "pointer", fontSize: 13, fontWeight: 500,
  transition: "color .15s",
};

export function SidebarFooter({ profile, role, avatar }) {
  const { t } = useTranslation();
  const { setViewAs } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ borderTop: "1px solid var(--blue)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        {avatar}
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {profile?.name ?? "…"}
          </p>
          <p style={{ fontSize: 11, color: "var(--sub)" }}>{t(`roles.${role}`) ?? role}</p>
        </div>
      </div>
      <button
        onClick={() => { setViewAs("aluno"); navigate("/student"); }}
        style={{ ...btnStyle, color: "var(--green)" }}
      >
        <Dumbbell size={15} />
        {t("common.switchToStudent")}
      </button>
      <button
        onClick={() => signOut(auth)}
        style={{ ...btnStyle, color: "var(--sub)" }}
        onMouseEnter={(e) => e.currentTarget.style.color = "var(--red)"}
        onMouseLeave={(e) => e.currentTarget.style.color = "var(--sub)"}
      >
        <LogOut size={15} />
        {t("common.logout")}
      </button>
      <p style={{ fontSize: 10, color: "var(--sub)", opacity: 0.4, padding: "0 12px" }}>
        v{__APP_VERSION__}
      </p>
    </div>
  );
}
