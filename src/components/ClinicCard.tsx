import Link from "next/link";
import { Clinic } from "@/lib/data";

export default function ClinicCard({ c, completed }: { c:Clinic; completed?:boolean }) {
  return (
    <Link href={`/clinics/${c.id}`} className="block">
      <div className="py-4 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span>📍</span>
              <h3 className="font-medium">{c.name}</h3>
            </div>
            <div className="sub mt-1">{c.date} • {c.time}</div>
            {!completed && c.capacity && c.booked !== undefined && (
              <>
                <div className="sub mt-3">{c.attended} attended • 2 pending • 1 Slot open</div>
              </>
            )}
            {completed && (
              <div className="sub mt-3">{c.attended} attended • {c.cancelled} cancelled • {c.noShows} No-Shows</div>
            )}
            {c.followupsNeeded && completed && (
              <div className="text-xs mt-2 text-amber-600"> {c.followupsNeeded} need follow-up</div>
            )}
            {c.note && <div className="text-xs mt-2 text-amber-600">{c.note}</div>}
          </div>
          <div>
            {completed ? (
              <span className="badge bg-emerald-50 text-emerald-700">✓ Completed</span>
            ) : (
              <span className="badge bg-amber-50 text-amber-700">⏲ Pending</span>
            )}
          </div>
        </div>
        {!completed && c.capacity && c.booked !== undefined && (
          <div className="mt-3">
            <div className="h-1.5 bg-gray-200 rounded-full">
              <div className="h-1.5 bg-teal-700 rounded-full" style={{ width: `${Math.round((c.booked/c.capacity)*100)}%` }}/>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
