import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import { UserAvatar } from "@/components/shared";
import { Dumbbell, LayoutDashboard } from "lucide-react";

export function RolePickerScreen() {
  const { t } = useTranslation();
  const { profile, role, setViewAs } = useAuth();
  const navigate = useNavigate();
  const base = role === "admin" ? "/admin" : "/prof";
  const sp = "clamp(16px, 5vw, 32px)";

  function pick(mode) {
    if (mode === "aluno") {
      setViewAs("aluno");
      navigate("/student", { replace: true });
    } else {
      setViewAs(null);
      navigate(`${base}/dashboard`, { replace: true });
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: sp }}>
      <div style={{ textAlign: "center", marginBottom: sp }}>
        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", color: "var(--sub)" }}>{t("auth.academia")}</p>
        <p style={{ fontSize: 22, fontWeight: 800, color: "var(--acc)", letterSpacing: "0.05em" }}>{t("auth.estiloLivre")}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: sp }}>
        <UserAvatar name={profile?.name} photoURL={profile?.photoURL} size={64} />
        <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>{profile?.name}</p>
        <p style={{ fontSize: 13, color: "var(--sub)" }}>{t("rolePicker.subtitle")}</p>
      </div>

      <div style={{ display: "flex", gap: "clamp(12px, 4vw, 24px)", width: "100%", maxWidth: 400 }}>
        <RoleCard icon={Dumbbell} label={t("rolePicker.asStudent")} color="var(--green)" onClick={() => pick("aluno")} />
        <RoleCard icon={LayoutDashboard} label={t("rolePicker.asProf")} color="var(--acc)" onClick={() => pick("prof")} />
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, label, color, onClick }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 12, padding: "clamp(20px, 5vw, 36px) 16px",
      background: "var(--bg2)", border: `1px solid ${color}`, borderRadius: 16,
      cursor: "pointer", color: "var(--text)", transition: "transform .15s",
    }}>
      <Icon size={32} style={{ color }} />
      <span style={{ fontSize: 14, fontWeight: 700 }}>{label}</span>
    </button>
  );
}
