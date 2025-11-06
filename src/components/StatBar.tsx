type Stat = { label:string; value:number };
export default function StatBar({ title, stats, cta }: { title:string; stats:Stat[]; cta?:React.ReactNode }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-teal-800">
          <span className="text-xl">📞</span>
          <p className="font-medium">{title}</p>
        </div>
        {cta}
      </div>
      <div className="grid grid-cols-5 gap-4 mt-6">
        {stats.map(s=>(
          <div key={s.label}>
            <div className="text-2xl font-semibold">{s.value}</div>
            <div className="sub">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
