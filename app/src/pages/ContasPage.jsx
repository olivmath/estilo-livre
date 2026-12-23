import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { collection, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { setUserRole } from "@/services/accounts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner, UserAvatar } from "@/components/shared";
import { NovoContaModal } from "@/components/NovoContaModal";
import { ProfessorDetailSheet } from "@/components/ProfessorDetailSheet";
import { Plus, Trash2, ChevronRight } from "lucide-react";

const ROLE_COLORS = {
  admin:     { bg: "rgba(245,196,0,0.12)",  text: "var(--acc)" },
  professor: { bg: "rgba(35,82,200,0.15)",  text: "var(--blue2)" },
};

async function getStaffUsers() {
  const q = query(collection(db, "users"), where("role", "in", ["admin", "professor"]));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
}

export function ContasPage() {
  const { t } = useTranslation();
  const { user, role: myRole } = useAuth();
  const ROLE_LABELS = { admin: t("roles.admin"), professor: t("roles.professor") };
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [novoOpen, setNovoOpen] = useState(false);
  const [changingRole, setChangingRole] = useState(null);
  const [detailProf, setDetailProf] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    getStaffUsers()
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleDelete(uid) {
    if (!confirm(t("contasPage.confirmDelete"))) return;
    await deleteDoc(doc(db, "users", uid));
    load();
  }

  async function handleRoleChange(uid, newRole) {
    setChangingRole(uid);
    try {
      await setUserRole(uid, newRole);
      load();
    } finally {
      setChangingRole(null);
    }
  }

  if (loading) return <Spinner />;
  if (error) return <div style={{ padding: 24, color: "var(--red)", fontSize: 13 }}>{error}</div>;

  return (
    <div style={{ padding: "20px 16px", maxWidth: 700, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>{t("contasPage.title")}</h1>
        <Button size="sm" onClick={() => setNovoOpen(true)}>
          <Plus size={15} /> {t("contasPage.newAccount")}
        </Button>
      </div>

      {users.length === 0 ? (
        <p style={{ fontSize: 13, color: "var(--sub)" }}>{t("contasPage.noAccounts")}</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {users.map((u) => {
            const isMe = u.uid === user?.uid;
            const roleC = ROLE_COLORS[u.role] ?? ROLE_COLORS.professor;
            const isProfessor = u.role === "professor";
            return (
              <div key={u.uid} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 16px", background: "var(--bg2)",
                border: `1px solid ${isMe ? "var(--acc)" : "var(--blue)"}`,
                borderRadius: 12, cursor: isProfessor && myRole === "admin" ? "pointer" : "default",
              }}
                onClick={isProfessor && myRole === "admin" ? () => setDetailProf(u) : undefined}
              >
                <UserAvatar name={u.name} photoURL={u.photoURL} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{u.name}</p>
                    {isMe && (
                      <span style={{ fontSize: 10, padding: "1px 6px", borderRadius: 10, background: "rgba(245,196,0,0.15)", color: "var(--acc)", fontWeight: 700 }}>
                        {t("contasPage.you")}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 11, color: "var(--sub)" }}>{u.email}</p>
                </div>

                {myRole === "admin" && !isMe ? (
                  <Select value={u.role} disabled={changingRole === u.uid}
                    onValueChange={(v) => handleRoleChange(u.uid, v)}>
                    <SelectTrigger onClick={(e) => e.stopPropagation()} style={{
                      fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20,
                      background: roleC.bg, color: roleC.text, border: "none",
                      width: "auto", height: "auto", opacity: changingRole === u.uid ? 0.5 : 1,
                    }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent style={{ background: "var(--bg2)", border: "1px solid var(--blue)" }}>
                      <SelectItem value="professor">{t("roles.professor")}</SelectItem>
                      <SelectItem value="admin">{t("roles.admin")}</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: roleC.bg, color: roleC.text, flexShrink: 0 }}>
                    {ROLE_LABELS[u.role] ?? u.role}
                  </span>
                )}

                {!isMe && (
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(u.uid); }}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "var(--red)", padding: 6 }}>
                    <Trash2 size={15} />
                  </button>
                )}

                {isProfessor && myRole === "admin" && (
                  <ChevronRight size={15} style={{ color: "var(--sub)", flexShrink: 0 }} />
                )}
              </div>
            );
          })}
        </div>
      )}

      <NovoContaModal open={novoOpen} onClose={() => setNovoOpen(false)} onCreated={load} />
      <ProfessorDetailSheet professor={detailProf} onClose={() => setDetailProf(null)} />
    </div>
  );
}
