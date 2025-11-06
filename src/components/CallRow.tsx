import Link from "next/link";
import { Call } from "@/lib/data";

export default function CallRow({ c }: { c: Call }) {
  // Status badge color mapping
  const statusStyle =
    {
      "Appointment Booked": "bg-emerald-50 text-emerald-700",
      "Rescheduled": "bg-sky-50 text-sky-700",
      "Cancelled": "bg-rose-50 text-rose-600",
    }[c.status] || "bg-gray-50 text-gray-600";

  return (
    <Link
      href={`/calls/${c.id}`}
      className="block transition-colors hover:bg-slate-50 rounded-lg"
    >
      <div className="flex items-center justify-between py-5 px-2 border-b border-slate-100">
        <div>
          {/* When + Duration */}
          <div className="text-sm text-slate-500">
            {c.when} <span className="ml-2 text-slate-400">{c.duration}</span>
          </div>

          {/* Caller Name */}
          <div className="mt-1 text-slate-800 font-medium text-[15px]">
            {c.name}
          </div>

          {/* Call Type & Reason */}
          <div className="text-sm text-slate-500">
            {c.direction} • {c.reason}
          </div>
        </div>

        {/* Status Badge */}
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full border border-transparent ${statusStyle}`}
        >
          {c.status}
        </span>
      </div>
    </Link>
  );
}
