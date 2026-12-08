// Status is always shown as text, never by colour alone.
export function Badge({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "warn" | "good" | "bad" }) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
