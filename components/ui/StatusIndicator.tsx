import { SystemLabel } from "@/components/system/SystemLabel";
export function StatusIndicator({ label }: { label: string }) {
  return <SystemLabel className="status-indicator"><span className="status-dot" aria-hidden="true" />{label}</SystemLabel>;
}
