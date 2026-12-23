import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Spinner, UserAvatar } from "@/components/shared";
import { getProfessorStudents } from "@/services/accounts";

const ROLE_COLORS = {
  admin:     { bg: "rgba(245,196,0,0.12)",  text: "var(--acc)" },
  professor: { bg: "rgba(35,82,200,0.15)",  text: "var(--blue2)" },
};

export function ProfessorDetailSheet({ professor, onClose }) {
  const { t } = useTranslation();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const open = !!professor;

  useEffect(() => {
    if (!professor) return;
    setLoading(true);
    getProfessorStudents(professor.uid)
      .then(setStudents)
      .finally(() => setLoading(false));
  }, [professor?.uid]);

  const roleC = ROLE_COLORS[professor?.role] ?? ROLE_COLORS.professor;
  const sp = "clamp(12px, 4vw, 24px)";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" style={{
        maxWidth: 420, background: "var(--bg2)",
        borderLeft: "1px solid var(--blue)", padding: sp, overflowY: "auto",
      }}>
        {professor && (
          <>
            <SheetHeader>
              <SheetTitle style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>
                {professor.name}
              </SheetTitle>
            </SheetHeader>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: sp }}>
              <UserAvatar name={professor.name} photoURL={professor.photoURL} size={48} />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: 13, color: "var(--sub)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {professor.email}
                </p>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 20,
                  background: roleC.bg, color: roleC.text,
                }}>
                  {t(`roles.${professor.role}`)}
                </span>
              </div>
            </div>

            <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: sp }}>
              {t("contasPage.professorStudents", { name: professor.name.split(" ")[0] })}
            </p>

            {loading ? <Spinner /> : (
              students.length === 0 ? (
                <p style={{ fontSize: 13, color: "var(--sub)" }}>{t("contasPage.noLinkedStudents")}</p>
              ) : (
                <>
                  <p style={{ fontSize: 12, color: "var(--sub)", marginBottom: 8 }}>
                    {t("contasPage.studentCount", { n: students.length })}
                  </p>
                  <StudentList students={students} />
                </>
              )
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function StudentList({ students }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {students.map((s) => (
        <div key={s.uid} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "clamp(8px, 2vw, 14px) clamp(10px, 3vw, 16px)",
          background: "var(--bg3)", borderRadius: 10,
        }}>
          <UserAvatar name={s.name} photoURL={s.photoURL} size={32} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {s.name}
            </p>
            <p style={{ fontSize: 11, color: "var(--sub)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {s.email}
            </p>
          </div>
          {s.active === false && (
            <span style={{
              fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
              background: "rgba(121,134,203,0.15)", color: "var(--sub)",
            }}>
              Bloqueado
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
