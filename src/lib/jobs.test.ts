import { describe, expect, it } from "vitest";
import { filterJobs, metrics, workload } from "./jobs";
import { toCsv } from "./csv";
import type { Job } from "../data";

const TODAY = "2026-12-10";
const base: Job = { id: "J-1", client: "Acme", driver: "Driver A", route: "Port to Depot", containers: 2, status: "In transit", planned: "2026-12-10" };
const jobs: Job[] = [
  base,
  { ...base, id: "J-2", status: "Pending E-token", planned: "2026-12-08", containers: 3 },
  { ...base, id: "J-3", status: "Completed", planned: "2026-12-01", driver: "Driver B" },
];

describe("filtering and metrics", () => {
  it("searches status and route text", () => {
    expect(filterJobs(jobs, { query: "e-token", status: "All", from: "", to: "" })).toHaveLength(1);
    expect(filterJobs(jobs, { query: "depot", status: "All", from: "", to: "" })).toHaveLength(3);
  });
  it("derives metrics from the filtered list only", () => {
    const f = filterJobs(jobs, { query: "", status: "In transit", from: "", to: "" });
    expect(metrics(f, TODAY)).toMatchObject({ total: 1, delayed: 0 });
  });
  it("never counts completed jobs as delayed", () => {
    expect(metrics(jobs, TODAY).delayed).toBe(1);
  });
});

describe("workload", () => {
  it("labels by active container count", () => {
    const w = workload(jobs, ["Driver A", "Driver B", "Driver C"]);
    expect(w.find((x) => x.driver === "Driver A")).toMatchObject({ containers: 5, label: "Overloaded" });
    expect(w.find((x) => x.driver === "Driver B")?.label).toBe("Underutilised");
  });
});

describe("csv export", () => {
  it("escapes commas and quotes", () => {
    const csv = toCsv([{ ...base, route: 'Port, "North" gate' }], TODAY);
    expect(csv.split("\n")[1]).toContain('"Port, ""North"" gate"');
  });
  it("exports only the rows it is given", () => {
    expect(toCsv([base], TODAY).split("\n")).toHaveLength(2);
  });
});
