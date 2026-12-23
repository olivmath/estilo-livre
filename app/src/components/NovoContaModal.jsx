import { useState } from "react";
import { useTranslation } from "react-i18next";
import { createAccount } from "@/services/accounts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/shared";

export function NovoContaModal({ open, onClose, onCreated }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", role: "professor" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  function set(k, v) { setForm((p) => ({ ...p, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const result = await createAccount(form);
      const roleLabel = t(`roles.${form.role}`);
      if (result?.promoted) {
        setSuccess(t("contasPage.promoted", { name: form.name, role: roleLabel }));
      } else {
        setSuccess(t("contasPage.created"));
      }
      setForm({ name: "", email: "", role: "professor" });
      onCreated();
      setTimeout(() => { setSuccess(null); onClose(); }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent style={{ background: "var(--bg2)", border: "1px solid var(--blue)", borderRadius: 16, color: "var(--text)" }}>
        <DialogHeader>
          <DialogTitle style={{ color: "var(--text)" }}>{t("contasPage.newAccountTitle")}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit}>
          {success && <p style={{ color: "var(--green)", fontSize: 13, marginBottom: 12 }}>{success}</p>}
          {error && <p style={{ color: "var(--red)", fontSize: 13, marginBottom: 12 }}>{error}</p>}
          <div style={{
            background: "var(--bg3)", borderRadius: 8, padding: "10px 12px", marginBottom: 16,
            fontSize: 12, color: "var(--sub)", lineHeight: 1.5,
          }}>
            {t("contasPage.accessHint")}
          </div>
          <Field label={t("contasPage.name")} htmlFor="conta-nome">
            <Input id="conta-nome" value={form.name} onChange={(e) => set("name", e.target.value)}
              placeholder={t("contasPage.namePlaceholder")} required
              style={{ background: "var(--bg3)", border: "1px solid var(--blue)", color: "var(--text)" }} />
          </Field>
          <Field label={t("contasPage.email")} htmlFor="conta-email">
            <Input id="conta-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
              placeholder={t("contasPage.emailPlaceholder")} required
              style={{ background: "var(--bg3)", border: "1px solid var(--blue)", color: "var(--text)" }} />
          </Field>
          <Field label={t("contasPage.role")} htmlFor="conta-papel">
            <Select value={form.role} onValueChange={(v) => set("role", v)}>
              <SelectTrigger id="conta-papel" style={{ background: "var(--bg3)", border: "1px solid var(--blue)", color: "var(--text)" }}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent style={{ background: "var(--bg2)", border: "1px solid var(--blue)" }}>
                <SelectItem value="professor">{t("roles.professor")}</SelectItem>
                <SelectItem value="admin">{t("roles.admin")}</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Button type="submit" disabled={loading} style={{ width: "100%", height: 40 }}>
            {loading ? t("contasPage.creating") : t("contasPage.createAccount")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
