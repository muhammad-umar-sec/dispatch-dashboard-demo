import type { Job, Status } from "../data";

export interface Filters { query: string; status: Status | "All"; from: string; to: string; }
export const OVERLOADED_ABOVE = 4;

export function filterJobs(jobs: Job[], f: Filters): Job[] {
  const q = f.query.trim().toLowerCase();
  return jobs.filter((j) => {
    // Search covers id, client, driver, route and status (not just one field).
    const text = `${j.id} ${j.client} ${j.driver} ${j.route} ${j.status}`.toLowerCase();
    return (!q || text.includes(q)) &&
      (f.status === "All" || j.status === f.status) &&
      (!f.from || j.planned >= f.from) && (!f.to || j.planned <= f.to);
  });
}

export const isDelayed = (j: Job, today: string): boolean => j.status !== "Completed" && j.planned < today;

// Every dashboard number is derived from the same filtered list, so cards never disagree.
export function metrics(jobs: Job[], today: string) {
  return {
    total: jobs.length,
    active: jobs.filter((j) => j.status === "In transit").length,
    delayed: jobs.filter((j) => isDelayed(j, today)).length,
    pendingTokens: jobs.filter((j) => j.status === "Pending E-token").length,
    pendingReturns: jobs.filter((j) => j.status === "Pending empty return").length,
  };
}

export function alerts(jobs: Job[], today: string): string[] {
  const out: string[] = [];
  for (const j of jobs) {
    if (isDelayed(j, today)) out.push(`${j.id} is delayed: planned ${j.planned}`);
    if (j.status === "Pending E-token") out.push(`${j.id} is awaiting an E-token`);
  }
  return out;
}

export type Load = "Underutilised" | "Normal" | "Overloaded";
export function workload(jobs: Job[], drivers: string[]) {
  return drivers.map((driver) => {
    const containers = jobs.filter((j) => j.driver === driver && j.status !== "Completed")
      .reduce((sum, j) => sum + j.containers, 0);
    const label: Load = containers === 0 ? "Underutilised" : containers > OVERLOADED_ABOVE ? "Overloaded" : "Normal";
    return { driver, containers, label };
  });
}
