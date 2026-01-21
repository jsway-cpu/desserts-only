import { clsx } from "clsx";

export default function Badge({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border",
        active ? "bg-white text-black border-white" : "bg-black/40 text-white border-white/15"
      )}
    >
      {children}
    </span>
  );
}
