import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, Dumbbell } from "lucide-react";

const itemStyle = {
  display: "flex", alignItems: "center", gap: 8, width: "100%",
  padding: "8px 10px", borderRadius: 8,
  background: "transparent", border: "none",
  cursor: "pointer", fontSize: 13, fontWeight: 500,
};

export function MobileProfileMenu({ profile, role, avatar }) {
  const { t } = useTranslation();
  const { setViewAs } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen((v) => !v)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        {avatar}
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 49 }} />
          <div style={{
            position: "absolute", right: 0, top: 40, zIndex: 50,
            background: "var(--bg2)", border: "1px solid var(--blue)",
            borderRadius: 10, padding: 8, minWidth: 160,
            boxShadow: "0 8px 24px rgba(0,0,0,.4)",
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "var(--text)", padding: "6px 10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {profile?.name ?? "…"}
            </p>
            <p style={{ fontSize: 10, color: "var(--sub)", padding: "0 10px 8px" }}>
              {t(`roles.${role}`) ?? role}
            </p>
            <button
              onClick={() => { setViewAs("aluno"); navigate("/student"); setOpen(false); }}
              style={{ ...itemStyle, color: "var(--green)" }}
            >
              <Dumbbell size={15} />
              {t("common.switchToStudent")}
            </button>
            <button
              onClick={() => signOut(auth)}
              style={{ ...itemStyle, color: "var(--red)" }}
            >
              <LogOut size={15} />
              {t("common.logout")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
