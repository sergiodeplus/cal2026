export const schoolData = {
  units: [
    { id: 1, name: "I Unidade", start: "2026-02-09", end: "2026-05-22", days: 71 },
    { id: 2, name: "II Unidade", start: "2026-05-25", end: "2026-09-11", days: 65 },
    { id: 3, name: "III Unidade", start: "2026-09-14", end: "2026-12-18", days: 64 },
  ],
  events: [
    { date: "2026-02-02", name: "Início Jornada Pedagógica" },
    { date: "2026-02-05", name: "Início do Ano Letivo" },
    { date: "2026-03-14", name: "Sábado Letivo" },
    { date: "2026-06-19", name: "Recesso Junino (Início)" },
    { date: "2026-07-03", name: "Recesso Junino (Fim)" },
    { date: "2026-12-18", name: "Término Período Letivo" },
    { date: "2026-12-28", name: "Entrega Atas Finais" },
  ],
  holidays: [
    "2026-01-01",
    "2026-01-02",
    "2026-02-16",
    "2026-02-17",
    "2026-02-18",
    "2026-04-02",
    "2026-04-03",
    "2026-04-04",
    "2026-04-05",
    "2026-04-21",
    "2026-05-01",
    "2026-06-04",
    "2026-06-19",
    "2026-06-20",
    "2026-06-21",
    "2026-06-22",
    "2026-06-23",
    "2026-06-24",
    "2026-06-25",
    "2026-06-26",
    "2026-06-27",
    "2026-06-28",
    "2026-06-29",
    "2026-06-30",
    "2026-07-01",
    "2026-07-02",
    "2026-07-16",
    "2026-07-27",
    "2026-08-11",
    "2026-09-07",
    "2026-10-12",
    "2026-10-15",
    "2026-10-28",
    "2026-11-02",
    "2026-11-15",
    "2026-11-20",
    "2026-12-08",
    "2026-12-25",
  ],
  saturdays: ["2026-03-14"],
}

export function getCurrentUnit(todayStr: string) {
  return schoolData.units.find((u) => todayStr >= u.start && todayStr <= u.end) || null
}

export function formatDateShort(dateStr: string) {
  const parts = dateStr.split("-")
  return `${parts[2]}/${parts[1]}`
}

export function getMonthNameShort(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleString("pt-BR", { month: "short" }).replace(".", "")
}

export function getDayName(dayIndex: number) {
  const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
  return days[dayIndex]
}

export function calculateDaysDiff(start: string, end: string) {
  const d1 = new Date(start)
  const d2 = new Date(end)
  return Math.ceil(Math.abs(d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24))
}
