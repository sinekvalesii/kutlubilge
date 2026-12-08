export function PageSkeleton({ rows = 4, sidebar = false }: { rows?: number; sidebar?: boolean }) {
  return (
    <div className="container-kb py-10 sm:py-14" aria-busy="true" aria-label="Yükleniyor">
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-4 h-10 w-2/3 max-w-xl" />
      <div className="skeleton mt-3 h-5 w-1/2 max-w-md" />
      <div className={sidebar ? "mt-10 grid gap-12 lg:grid-cols-12" : "mt-10"}>
        <div className={sidebar ? "space-y-8 lg:col-span-8" : "space-y-8"}>
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="flex gap-4">
              <div className="skeleton h-11 w-11 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2.5">
                <div className="skeleton h-3 w-40" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
        {sidebar && <div className="skeleton hidden h-72 lg:col-span-4 lg:block" />}
      </div>
    </div>
  );
}
