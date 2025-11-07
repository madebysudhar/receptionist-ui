import Link from "next/link";
import StatBar from "@/components/StatBar";
import CallRow from "@/components/CallRow";
import { fetchCalls } from "@/lib/sheets";

export default async function CallsPage() {
  // 🔁 Fetch live data from Google Sheets (Calls tab)
  const calls = await fetchCalls();

  // 🧠 Compute live metrics
  const totalCalls = calls?.length || 0;

  const booked = calls.filter(
    (c: any) =>
      c.status?.toLowerCase() === "appointment booked" ||
      c.status?.toLowerCase() === "booked"
  ).length;

  const rescheduled = calls.filter(
    (c: any) => c.status?.toLowerCase() === "rescheduled"
  ).length;

  const cancelled = calls.filter(
    (c: any) => c.status?.toLowerCase() === "cancelled"
  ).length;

  // Build live stats object
  const weekly = {
    callsHandled: totalCalls,
    stats: [
      { label: "Appointments booked", value: booked },
      { label: "Rescheduled", value: rescheduled },
      { label: "Cancelled", value: cancelled },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6">
      {/* Header */}
      <div className="py-6">
        <Link href="/dashboard" className="link">
          ← Back to dashboard
        </Link>
      </div>

      <div className="sub uppercase">Call History</div>
      <h1 className="h1 mt-1">All Calls</h1>

      {/* Weekly stats */}
      <div className="mt-6">
        <StatBar
          title={`${weekly.callsHandled} calls handled this week`}
          stats={weekly.stats}
        />
      </div>

      {/* Call list */}
      <div className="mt-6">
        {calls && calls.length > 0 ? (
          calls.map((c: any) => <CallRow key={c.id} c={c} />)
        ) : (
          <div className="text-gray-500 mt-6">No calls found.</div>
        )}
      </div>

      {/* Footer note */}
      <div className="sub mt-6 text-gray-400">
        Showing all calls from latest entries
      </div>
    </div>
  );
}
