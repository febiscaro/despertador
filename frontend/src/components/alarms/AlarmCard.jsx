import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { timeToHuman } from "../../utils/datetime";

export function AlarmCard({ alarm, onToggle, onEdit, onDelete, onTrigger }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">{alarm.title}</h3>
          <p className="text-sm text-slate-600">Horario: {timeToHuman(alarm.time)}</p>
          <p className="text-xs text-slate-500">
            Soneca: {alarm.snooze_enabled ? `${alarm.snooze_minutes} min` : "desativada"}
          </p>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            alarm.enabled ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
          }`}
        >
          {alarm.enabled ? "Ativo" : "Inativo"}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button className="bg-brand-600 text-white" onClick={() => onToggle(alarm)}>
          {alarm.enabled ? "Desativar" : "Ativar"}
        </Button>
        <Button className="bg-slate-200 text-slate-800" onClick={() => onEdit(alarm)}>
          Editar
        </Button>
        <Button className="bg-amber-500 text-white" onClick={() => onTrigger(alarm)}>
          Simular
        </Button>
        <Button className="bg-red-500 text-white" onClick={() => onDelete(alarm)}>
          Excluir
        </Button>
      </div>
    </Card>
  );
}
