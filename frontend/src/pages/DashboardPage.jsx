import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getEventsSummary } from "../api/eventsApi";
import { AppShell } from "../components/layout/AppShell";
import { Card } from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { useAlarmRunner } from "../hooks/useAlarmRunner";

export function DashboardPage() {
  const { user } = useAuth();
  const { activeAlarm } = useAlarmRunner(true);
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loadingSummary, setLoadingSummary] = useState(true);

  const bars = [
    { key: "triggered_count", label: "Disparos", color: "bg-brand-600" },
    { key: "snoozed_5_count", label: "Soneca 5", color: "bg-teal-500" },
    { key: "snoozed_10_count", label: "Soneca 10", color: "bg-cyan-500" },
    { key: "dismissed_count", label: "Encerrados", color: "bg-slate-700" },
  ];

  useEffect(() => {
    if (activeAlarm?.id) {
      navigate(`/active/${activeAlarm.id}`);
    }
  }, [activeAlarm, navigate]);

  useEffect(() => {
    let timer;
    async function loadSummary() {
      setLoadingSummary(true);
      try {
        const data = await getEventsSummary();
        setSummary(data);
      } catch {
        setSummary(null);
      } finally {
        setLoadingSummary(false);
      }
    }

    loadSummary();
    timer = setInterval(loadSummary, 20000);
    return () => clearInterval(timer);
  }, []);

  const chartValues = bars.map((bar) => ({
    ...bar,
    value: summary?.[bar.key] ?? 0,
  }));
  const maxBarValue = Math.max(...chartValues.map((item) => item.value), 1);
  const hasBarData = chartValues.some((item) => item.value > 0);

  const triggered = summary?.triggered_count ?? 0;
  const snoozed = (summary?.snoozed_5_count ?? 0) + (summary?.snoozed_10_count ?? 0);
  const dismissed = summary?.dismissed_count ?? 0;
  const donutTotal = triggered + snoozed + dismissed;
  const triggeredAngle = donutTotal ? (triggered / donutTotal) * 360 : 0;
  const snoozedAngle = donutTotal ? (snoozed / donutTotal) * 360 : 0;
  const triggeredPct = donutTotal ? Math.round((triggered / donutTotal) * 100) : 0;
  const snoozedPct = donutTotal ? Math.round((snoozed / donutTotal) * 100) : 0;
  const dismissedPct = donutTotal ? Math.round((dismissed / donutTotal) * 100) : 0;
  const donutBg =
    donutTotal === 0
      ? "conic-gradient(#cbd5e1 0deg 360deg)"
      : `conic-gradient(
          #0f766e 0deg ${triggeredAngle}deg,
          #2dd4bf ${triggeredAngle}deg ${triggeredAngle + snoozedAngle}deg,
          #1e293b ${triggeredAngle + snoozedAngle}deg 360deg
        )`;

  return (
    <AppShell title="Dashboard">
      <Card className="bg-gradient-to-r from-slate-900 to-brand-700 text-white">
        <p className="text-sm uppercase tracking-wide text-brand-100">VibraWake</p>
        <h2 className="mt-1 text-3xl font-black md:text-4xl">Bem-vindo, {user?.first_name || user?.username}</h2>
        <p className="mt-2 text-sm text-brand-50">Acompanhe seus dados em tempo real no dashboard.</p>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-600">Graficos</h3>
          <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="grid grid-cols-4 gap-3">
              {chartValues.map((item) => {
                const height = item.value === 0 ? 4 : Math.max((item.value / maxBarValue) * 100, 12);
                return (
                  <div key={item.key} className="space-y-1 text-center">
                    <p className="text-xs font-semibold text-slate-700">{item.value}</p>
                    <div className="mx-auto flex h-28 w-full max-w-[58px] items-end rounded-md bg-slate-200/70 p-1">
                      <div
                        className={`w-full rounded-sm ${item.color} transition-all duration-500 ease-out`}
                        style={{ height: `${height}%` }}
                        title={`${item.label}: ${item.value}`}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">{item.label}</p>
                  </div>
                );
              })}
            </div>
            {!hasBarData ? <p className="mt-2 text-xs text-slate-500">Sem eventos ainda para montar as barras.</p> : null}
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-600">Grafico circular</h3>
          <div className="mt-4 flex h-36 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50">
            <div className="relative h-28 w-28 rounded-full" style={{ background: donutBg }}>
              <div className="absolute inset-4 rounded-full bg-white" />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700">
                {donutTotal}
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-600">
            <p className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-brand-600" />
              Disparos: {triggered} ({triggeredPct}%)
            </p>
            <p className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-teal-400" />
              Sonecas: {snoozed} ({snoozedPct}%)
            </p>
            <p className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-slate-800" />
              Encerrados: {dismissed} ({dismissedPct}%)
            </p>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-base font-bold text-slate-900">Informacoes extras</h3>
        <p className="mt-1 text-sm text-slate-600">
          Monitoramento de alarmes ativos a cada 20 segundos e atalhos de cadastro.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link className="rounded-xl bg-brand-600 px-3 py-3 text-center text-sm font-semibold text-white" to="/alarms/new">
            Cadastrar despertador
          </Link>
          <Link className="rounded-xl bg-slate-100 px-3 py-3 text-center text-sm font-semibold text-slate-800" to="/history">
            Abrir historico
          </Link>
        </div>
        {loadingSummary ? (
          <p className="mt-3 text-sm text-slate-600">Carregando dados...</p>
        ) : !summary ? (
          <p className="mt-3 text-sm text-slate-600">Sem dados ainda.</p>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
            <p>Total eventos: {summary.total_events}</p>
            <p>Disparos: {summary.triggered_count}</p>
            <p>Soneca 5: {summary.snoozed_5_count}</p>
            <p>Soneca 10: {summary.snoozed_10_count}</p>
            <p>Encerrados: {summary.dismissed_count}</p>
          </div>
        )}
      </Card>
    </AppShell>
  );
}
