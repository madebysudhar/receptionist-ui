import Link from "next/link";
import { calls } from "@/lib/data";

export default async function CallDetail({ params }: { params: Promise<{ id: string }> }) {
  // 👇 await the params to unwrap the promise
  const { id } = await params;

  console.log("🧭 CallDetail params.id →", id);
  console.log("🧭 Available IDs →", calls.map((c) => c.id));

  const cleanId = String(id || "").replaceAll("/", "").trim();
  const c = calls.find((x) => x.id === cleanId);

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

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="py-6">
        <Link href="/calls" className="text-slate-500 hover:text-slate-700 text-sm">
          ← Back to all calls
        </Link>
      </div>

      <div className="text-slate-500 text-sm">{c.when}</div>

      <div className="flex items-center gap-3 mt-1">
        <h1 className="text-xl font-semibold text-slate-800">{c.name}</h1>
        <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full">
          {c.status}
        </span>
      </div>

      <div className="text-gray-400 mt-1">{c.details?.age ?? ""}</div>

      <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-lg mt-6">
        <div className="font-medium text-emerald-800">{c.status}</div>
        <div className="text-sm text-emerald-700">
          {c.direction} • {c.duration}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-xs uppercase text-slate-500 font-semibold">Call Details</div>
        <p className="mt-2 text-slate-700">{c.details?.note ?? "—"}</p>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-8 text-sm">
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">Appointment</div>
          <div className="mt-2 text-slate-700">{c.details?.appt ?? "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">Reason</div>
          <div className="mt-2 text-slate-700">{c.reason}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">Insurance</div>
          <div className="mt-2 text-slate-700">{c.details?.insurance ?? "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">Email ID</div>
          <div className="mt-2 text-slate-700">{c.details?.email ?? "—"}</div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-500 font-semibold">Phone Number</div>
          <div className="mt-2 text-slate-700">{c.details?.phone ?? "—"}</div>
        </div>
      </div>

      <div className="mt-8">
        <a
          className="text-teal-700 hover:text-teal-900 font-medium"
          href={c.details?.recordingUrl ?? "#"}
        >
          ▶ Listen to call recording
        </a>
      </div>
    </div>
  );
}
