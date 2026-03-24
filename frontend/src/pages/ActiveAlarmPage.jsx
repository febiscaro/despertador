import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { dismissAlarm, getAlarm, snoozeAlarm } from "../api/alarmsApi";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

export function ActiveAlarmPage() {
  const { alarmId } = useParams();
  const navigate = useNavigate();
  const [alarm, setAlarm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getAlarm(alarmId);
        setAlarm(data);
      } catch {
        setError("Falha ao carregar alarme ativo.");
      }
    })();
  }, [alarmId]);

  async function handleSnooze(minutes) {
    try {
      await snoozeAlarm(alarmId, minutes);
      navigate("/history");
    } catch {
      setError("Nao foi possivel adiar o alarme.");
    }
  }

  async function handleDismiss() {
    try {
      await dismissAlarm(alarmId);
      navigate("/history");
    } catch {
      setError("Nao foi possivel encerrar o alarme.");
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-4">
      <Card className="w-full border-red-200 bg-red-50 text-center">
        <h1 className="text-2xl font-black text-red-700">Alarme em execucao</h1>
        <p className="mt-2 text-sm text-red-700">{alarm?.title || "Alarme"}</p>

        <div className="mt-6 grid gap-2">
          <Button className="bg-amber-500 text-white" onClick={() => handleSnooze(5)}>
            Adiar 5 minutos
          </Button>
          <Button className="bg-amber-600 text-white" onClick={() => handleSnooze(10)}>
            Adiar 10 minutos
          </Button>
          <Button className="bg-red-600 text-white" onClick={handleDismiss}>
            Encerrar alarme
          </Button>
        </div>

        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      </Card>
    </div>
  );
}
