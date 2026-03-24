import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { createAlarm, getAlarm, updateAlarm } from "../api/alarmsApi";
import { AppShell } from "../components/layout/AppShell";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { InputField } from "../components/ui/InputField";

const initialForm = {
  title: "",
  time: "07:00",
  enabled: true,
  snooze_enabled: true,
  snooze_minutes: 5,
};

export function AlarmFormPage() {
  const { alarmId } = useParams();
  const editMode = Boolean(alarmId);
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!editMode) return;

    (async () => {
      try {
        const data = await getAlarm(alarmId);
        setForm({
          title: data.title,
          time: data.time?.slice(0, 5) || "07:00",
          enabled: data.enabled,
          snooze_enabled: data.snooze_enabled,
          snooze_minutes: data.snooze_minutes,
        });
      } catch {
        setError("Nao foi possivel carregar alarme.");
      }
    })();
  }, [alarmId, editMode]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        ...form,
        snooze_minutes: Number(form.snooze_minutes),
        time: `${form.time}:00`,
      };

      if (editMode) {
        await updateAlarm(alarmId, payload);
      } else {
        await createAlarm(payload);
      }
      navigate("/alarms");
    } catch {
      setError("Falha ao salvar alarme.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title={editMode ? "Editar alarme" : "Novo alarme"}>
      <Card className="min-h-[420px]">
        <h2 className="mb-1 text-lg font-black text-slate-900">
          {editMode ? "Atualizar cadastro de despertador" : "Cadastrar um despertador"}
        </h2>
        <p className="mb-4 text-sm text-slate-600">Defina horario, status e soneca de 5 ou 10 minutos.</p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField label="Titulo" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />
          <InputField
            label="Horario"
            type="time"
            value={form.time}
            onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
            required
          />

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.enabled}
              onChange={(e) => setForm((p) => ({ ...p, enabled: e.target.checked }))}
            />
            Alarme ativo
          </label>

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.snooze_enabled}
              onChange={(e) => setForm((p) => ({ ...p, snooze_enabled: e.target.checked }))}
            />
            Permitir soneca
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Soneca (minutos)</span>
            <select
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5"
              value={form.snooze_minutes}
              onChange={(e) => setForm((p) => ({ ...p, snooze_minutes: Number(e.target.value) }))}
              disabled={!form.snooze_enabled}
            >
              <option value={5}>5 minutos</option>
              <option value={10}>10 minutos</option>
            </select>
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <Button type="submit" className="bg-brand-600 text-white" disabled={loading}>
            {loading ? "Salvando..." : "Salvar"}
          </Button>
        </form>
      </Card>
    </AppShell>
  );
}
