import Link from "next/link";
import StatBar from "@/components/StatBar";
import CallRow from "@/components/CallRow";
import { weekly, calls } from "@/lib/data";

export default function CallsPage(){
  return (
    <div className="max-w-3xl mx-auto px-6">
      <div className="py-6"><Link href="/dashboard" className="link">← Back to dashboard</Link></div>
      <div className="sub uppercase">Call History</div>
      <h1 className="h1 mt-1">All Calls</h1>

      <div className="mt-6">
        <StatBar title={`${weekly.callsHandled} calls handled this week`} stats={weekly.stats}/>
      </div>

      <div className="mt-6">
        {calls.map(c => <CallRow key={c.id} c={c}/>)}
      </div>

      <div className="sub mt-6">Showing all calls from Oct 15–16, 2025</div>
    </div>
  );
}
