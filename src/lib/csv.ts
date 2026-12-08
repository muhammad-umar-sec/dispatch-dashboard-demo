import type { Job } from "../data";

const cell = (v: string | number): string => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function toCsv(jobs: Job[], today: string): string {
  const header = ["Job", "Client", "Driver", "Route", "Containers", "Status", "Planned", "Delayed"];
  const rows = jobs.map((j) => [j.id, j.client, j.driver, j.route, j.containers, j.status, j.planned,
    j.status !== "Completed" && j.planned < today ? "Yes" : "No"]);
  return [header, ...rows].map((r) => r.map(cell).join(",")).join("\n");
}
