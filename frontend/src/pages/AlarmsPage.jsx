import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { deleteAlarm, listAlarms, toggleAlarm, triggerAlarm } from "../api/alarmsApi";
import { AlarmCard } from "../components/alarms/AlarmCard";
import { AppShell } from "../components/layout/AppShell";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

export function AlarmsPage() {
  const navigate = useNavigate();
  const [alarms, setAlarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await listAlarms();
      setAlarms(data);
    } catch {
      setError("Falha ao carregar alarmes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onToggle(alarm) {
    await toggleAlarm(alarm.id);
    load();
  }

  async function onDelete(alarm) {
    if (!window.confirm(`Excluir alarme ${alarm.title}?`)) return;
    await deleteAlarm(alarm.id);
    load();
  }

  function onEdit(alarm) {
    navigate(`/alarms/${alarm.id}/edit`);
  }

  async function onTrigger(alarm) {
    await triggerAlarm(alarm.id);
    navigate(`/active/${alarm.id}`);
  }

  return (
    <AppShell title="Cadastro de Despertadores">
      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-900">Cadastre um despertador</h2>
            <p className="text-sm text-slate-600">Layout inspirado no seu rascunho, com area principal de cadastro.</p>
          </div>
          <div className="w-full md:w-56">
            <Button className="bg-brand-600 text-white" onClick={() => navigate("/alarms/new")}>
              Novo cadastro
            </Button>
          </div>
        </div>
      </Card>

      <Card className="min-h-[360px]">
        {loading ? <p>Carregando alarmes...</p> : null}
        {error ? <p className="text-red-600">{error}</p> : null}
        {!loading && alarms.length === 0 ? <p>Nenhum alarme cadastrado.</p> : null}

        <div className="space-y-3">
          {alarms.map((alarm) => (
            <AlarmCard
              key={alarm.id}
              alarm={alarm}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              onTrigger={onTrigger}
            />
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
