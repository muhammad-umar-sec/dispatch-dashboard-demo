import { useMemo, useState } from "react";
import { DRIVERS, JOBS, STATUSES, type Job } from "./data";
import { alerts, filterJobs, isDelayed, metrics, workload, OVERLOADED_ABOVE, type Filters } from "./lib/jobs";
import { toCsv } from "./lib/csv";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Badge } from "./components/Badge";
import { Dialog } from "./components/Dialog";

const today = new Date().toISOString().slice(0, 10);

export default function App() {
  const [filters, setFilters] = useState<Filters>({ query: "", status: "All", from: "", to: "" });
  const [selected, setSelected] = useState<Job | null>(null);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters((f) => ({ ...f, [k]: v }));

  const filtered = useMemo(() => filterJobs(JOBS, filters), [filters]);
  const m = useMemo(() => metrics(filtered, today), [filtered]);
  const load = useMemo(() => workload(filtered, DRIVERS), [filtered]);
  const messages = useMemo(() => alerts(filtered, today), [filtered]);

  const exportCsv = () => {
    const blob = new Blob([toCsv(filtered, today)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `jobs-${today}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <main>
      <header className="top">
        <h1>Dispatch Dashboard <small>demo with invented data</small></h1>
        <Button onClick={exportCsv} disabled={filtered.length === 0}>Export filtered CSV</Button>
      </header>

      <Card>
        <form className="filters" onSubmit={(e) => e.preventDefault()} aria-label="Job filters">
          <label>Search<input type="search" value={filters.query} onChange={(e) => set("query", e.target.value)} placeholder="Job, client, route, status" /></label>
          <label>Status
            <select value={filters.status} onChange={(e) => set("status", e.target.value as Filters["status"])}>
              <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>From<input type="date" value={filters.from} onChange={(e) => set("from", e.target.value)} /></label>
          <label>To<input type="date" value={filters.to} onChange={(e) => set("to", e.target.value)} /></label>
          <Button type="button" variant="secondary" onClick={() => setFilters({ query: "", status: "All", from: "", to: "" })}>Clear filters</Button>
        </form>
      </Card>

      <div className="grid" role="list" aria-label="Summary">
        {([["Total jobs", m.total], ["Active", m.active], ["Delayed", m.delayed], ["Pending E-tokens", m.pendingTokens], ["Pending returns", m.pendingReturns]] as const).map(([label, value]) => (
          <div className="stat" role="listitem" key={label}><span>{label}</span><strong>{value}</strong></div>
        ))}
      </div>

      <div className="two">
        <Card title="Operational alerts">
          {messages.length === 0 ? <p>No alerts for the current filters.</p> :
            <ul className="alerts">{messages.map((t) => <li key={t}>{t}</li>)}</ul>}
        </Card>
        <Card title="Driver workload">
          <p className="muted">Active containers. Overloaded is more than {OVERLOADED_ABOVE}.</p>
          {load.map((w) => (
            <div className="bar-row" key={w.driver}>
              <span>{w.driver}</span>
              <div className="bar" aria-hidden="true"><div style={{ width: `${Math.min(100, (w.containers / (OVERLOADED_ABOVE + 2)) * 100)}%` }} /></div>
              <Badge label={`${w.containers}: ${w.label}`} tone={w.label === "Overloaded" ? "bad" : w.label === "Normal" ? "good" : "neutral"} />
            </div>
          ))}
        </Card>
      </div>

      <Card title={`Jobs (${filtered.length})`}>
        {filtered.length === 0 ? <p>No jobs match these filters.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Job</th><th>Client</th><th>Driver</th><th>Route</th><th>Planned</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {filtered.map((j) => (
                  <tr key={j.id}>
                    <td>{j.id}</td><td>{j.client}</td><td>{j.driver}</td><td>{j.route}</td><td>{j.planned}</td>
                    <td><Badge label={isDelayed(j, today) ? `${j.status} (Delayed)` : j.status} tone={isDelayed(j, today) ? "warn" : j.status === "Completed" ? "good" : "neutral"} /></td>
                    <td><Button variant="secondary" onClick={() => setSelected(j)}>Details</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Dialog open={selected !== null} title={selected ? `Job ${selected.id}` : ""} onClose={() => setSelected(null)}>
        {selected && (
          <dl>
            <dt>Client</dt><dd>{selected.client}</dd><dt>Driver</dt><dd>{selected.driver}</dd>
            <dt>Route</dt><dd>{selected.route}</dd><dt>Containers</dt><dd>{selected.containers}</dd>
            <dt>Planned</dt><dd>{selected.planned}</dd><dt>Status</dt><dd>{selected.status}</dd>
          </dl>
        )}
      </Dialog>
    </main>
  );
}
