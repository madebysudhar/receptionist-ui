import Link from "next/link";
import { format } from "date-fns";
import { fetchCalls } from "@/lib/sheets";
import FormattedDate from "@/components/FormattedDate";

// ---------- 1️⃣ Define the data type for a call ----------
type CallRow = {
  id: string;
  name?: string;
  status?: string;
  when?: string;
  duration_sec?: string | number;
  age?: string;
  direction?: string;
  note?: string;
  appt_date?: string;
  reason?: string;
  insurance?: string;
  email?: string;
  phone?: string;
  recording_url?: string;
};

// ---------- 2️⃣ Status style map (typed safely) ----------
const STATUS_STYLE: Record<string, string> = {
  "Appointment Booked": "bg-emerald-50 text-emerald-700",
  Rescheduled: "bg-sky-50 text-sky-700",
  Cancelled: "bg-rose-50 text-rose-600",
};

// ---------- 3️⃣ Main Page ----------
export default async function CallDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ Unwrap params promise
  const { id } = await params;

  // ✅ Fetch all calls from Google Sheets
  const callsRaw = await fetchCalls();
  const calls: CallRow[] = Array.isArray(callsRaw) ? (callsRaw as CallRow[]) : [];

  console.log("✅ Params:", id);
  console.log("✅ Calls data:", calls.map((c) => c.id));

  // ✅ Safely match the ID
  const cleanId = String(id || "").trim().toLowerCase();
  const c = calls.find(
    (x) => String(x.id || "").trim().toLowerCase() === cleanId
  );

  // ❌ If no call found, show message
  if (!c) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center text-slate-500">
        <p className="text-lg mb-4">Call not found</p>
        <Link href="/calls" className="text-teal-700 font-medium">
          ← Back to all calls
        </Link>
      </div>
    );
  }

  // ---------- Format time + duration ----------
  const formattedTime = c.when ? format(new Date(c.when), "MMM d • h:mm a") : "";

  const durationSec =
    typeof c.duration_sec === "string"
      ? parseInt(c.duration_sec)
      : c.duration_sec ?? 0;

  const duration =
    durationSec && durationSec > 0
      ? `${Math.floor(durationSec / 60)}m ${durationSec % 60}s`
      : "";

  const combinedTime = `${formattedTime}${duration ? " - " + duration : ""}`;

  // ---------- Badge color ----------
  const statusStyle =
    STATUS_STYLE[c.status ?? ""] ?? "bg-gray-50 text-gray-600";

  // ---------- UI ----------
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* 🔙 Back link */}
      <div className="py-6">
        <Link
          href="/calls"
          className="text-slate-500 hover:text-slate-700 text-sm"
        >
          ← Back to all calls
        </Link>
      </div>

      {/* 🕒 Formatted time */}
      <FormattedDate when={c.when} duration={durationSec} />

      {/* 👤 Caller Name + Badge */}
      <div className="flex items-center gap-3 mt-1">
        <h1 className="text-xl font-semibold text-slate-800">
          {c.name || "Unknown Caller"}
        </h1>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full border border-transparent ${statusStyle}`}
        >
          {c.status || "Unknown"}
        </span>
      </div>

      {/* 🧓 Age (if present) */}
      {c.age && (
        <div className="text-gray-400 mt-1">{`${c.age} years old`}</div>
      )}

      {/* 💬 Status summary */}
      <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-lg mt-6">
        <div className="font-medium text-emerald-800">{c.status}</div>
        <div className="text-sm text-emerald-700">
          {c.direction} • {duration}
        </div>
      </div>

      {/* 📝 Call Details */}
      <div className="mt-6">
        <div className="text-xs uppercase text-slate-500 font-semibold">
          Call Details
        </div>
        <p className="mt-2 text-slate-700">{c.note || "—"}</p>
      </div>

      {/* 📅 Appointment Info Grid */}
      <div className="grid grid-cols-2 gap-8 mt-8 text-sm">
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">
            Appointment
          </div>
          <div className="mt-2 text-slate-700">
            {c.appt_date
              ? format(new Date(c.appt_date), "MMM d, yyyy")
              : "—"}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">
            Reason
          </div>
          <div className="mt-2 text-slate-700">{c.reason || "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">
            Insurance
          </div>
          <div className="mt-2 text-slate-700">{c.insurance || "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">
            Email ID
          </div>
          <div className="mt-2 text-slate-700">{c.email || "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">
            Phone Number
          </div>
          <div className="mt-2 text-slate-700">{c.phone || "—"}</div>
        </div>
      </div>

      {/* 🎧 Recording link */}
      {c.recording_url && c.recording_url !== "#" && (
        <div className="mt-8">
          <a
            className="text-teal-700 hover:text-teal-900 font-medium"
            href={c.recording_url}
            target="_blank"
          >
            ▶ Listen to call recording
          </a>
        </div>
      )}
    </div>
  );
}