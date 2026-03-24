import { useEffect, useState } from "react";

import { listEvents } from "../api/eventsApi";
import { AppShell } from "../components/layout/AppShell";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { dateTimeToHuman } from "../utils/datetime";

export function HistoryPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ start: "", end: "" });
  const [loading, setLoading] = useState(true);

  async function load(customFilters = filters) {
    setLoading(true);
    try {
      const payload = await listEvents(customFilters);
      setEvents(payload);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <AppShell title="Historico">
      <Card>
        <div className="grid gap-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Inicio</span>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
              type="datetime-local"
              value={filters.start}
              onChange={(e) => setFilters((p) => ({ ...p, start: e.target.value }))}
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Fim</span>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
              type="datetime-local"
              value={filters.end}
              onChange={(e) => setFilters((p) => ({ ...p, end: e.target.value }))}
            />
          </label>
          <Button
            className="bg-brand-600 text-white"
            onClick={() => load({ start: filters.start || undefined, end: filters.end || undefined })}
          >
            Filtrar
          </Button>
        </div>
      </Card>

      {loading ? <Card>Carregando historico...</Card> : null}

      <div className="space-y-2">
        {!loading && events.length === 0 ? <Card>Nenhum evento encontrado.</Card> : null}

        {events.map((event) => (
          <Card key={event.id}>
            <p className="text-sm font-semibold text-slate-900">{event.event_type}</p>
            <p className="text-sm text-slate-600">Alarme: {event.alarm_title || "-"}</p>
            <p className="text-xs text-slate-500">Quando: {dateTimeToHuman(event.triggered_at)}</p>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
