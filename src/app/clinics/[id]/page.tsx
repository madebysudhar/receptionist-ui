import Link from "next/link";
import { completedClinics } from "@/lib/data";

export default async function ClinicDetail({ params }: { params: Promise<{ id: string }> }) {
  // ✅ Await the params (important in Next.js 16 App Router)
  const { id } = await params;

  // Clean up any stray slashes or spaces
  const cleanId = String(id || "").replaceAll("/", "").trim();

  // Find the matching clinic
  const clinic = completedClinics.find((x) => x.id === cleanId);

  // If not found, handle gracefully
  if (!clinic) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center text-slate-500">
        <p className="text-lg mb-4">Clinic not found</p>
        <Link href="/dashboard" className="text-teal-700 font-medium">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="py-6">
        <Link href="/dashboard" className="text-slate-500 hover:text-slate-700 text-sm">
          ← Back to dashboard
        </Link>
      </div>

      <div className="text-xs uppercase text-slate-500 font-semibold">
        Completed Clinic
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span>📍</span>
        <h1 className="text-xl font-semibold text-slate-800">{clinic.name}</h1>
      </div>

      <div className="text-slate-500 text-sm mt-1">
        {clinic.date} • {clinic.time}
      </div>

      {/* Follow-up banner */}
      {clinic.followupsNeeded && (
        <div className="mt-6 bg-amber-50 border border-amber-100 p-4 rounded-lg">
          <span className="font-medium text-amber-800">
            {clinic.followupsNeeded} patients need follow-up
          </span>
        </div>
      )}

      {/* Patients List */}
      <div className="mt-8">
        <div className="text-xs uppercase text-slate-500 font-semibold">
          Patients List
        </div>
        <div className="mt-4 space-y-5">
          {clinic.patients?.map((p) => (
            <div key={p.id} className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="text-sm text-slate-500">{p.time}</div>
                <div className="text-slate-800 font-medium">{p.name}</div>
                <div className="text-slate-500 text-sm">{p.subtitle}</div>
                <div className="flex gap-3 mt-1 text-xs text-slate-500">
                  {p.ribbons?.map((r, i) => (
                    <span key={i}>{r}</span>
                  ))}
                </div>
              </div>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full ${
                  p.status === "Confirmed"
                    ? "bg-emerald-50 text-emerald-700"
                    : p.status === "Completed"
                    ? "bg-teal-50 text-teal-700"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
