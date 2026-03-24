export function timeToHuman(value) {
  return value?.slice(0, 5) || "--:--";
}

export function dateTimeToHuman(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
