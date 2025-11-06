import TopBar from "@/components/TopBar";
import StatBar from "@/components/StatBar";
import ClinicCard from "@/components/ClinicCard";
import { weekly, completedClinics, upcomingClinics } from "@/lib/data";
import Link from "next/link";

export default function Dashboard(){
  return (
    <div className="max-w-3xl mx-auto px-6">
      <TopBar />
      <StatBar
        title={`${weekly.callsHandled} calls handled this week`}
        stats={weekly.stats}
        cta={<Link className="link" href="/calls">View all calls →</Link>}
      />

      <div className="card p-4 mt-4 bg-amber-50/60 border-amber-100">
        <div className="text-amber-700 text-sm">🗓 Completed Clinic</div>
        <div className="text-xs text-amber-600">Review patients below and trigger AI to book follow-up appointments</div>
      </div>

      <div className="mt-8">
        <div className="sub uppercase">Completed Clinic</div>
        <div className="mt-2">
          {completedClinics.map(c => <ClinicCard key={c.id} c={c} completed />)}
        </div>
      </div>

      <div className="mt-10">
        <div className="sub uppercase">Upcoming Clinic</div>
        <div className="mt-2">
          {upcomingClinics.map(c => <ClinicCard key={c.id} c={c} />)}
        </div>
      </div>
    </div>
  );
}
