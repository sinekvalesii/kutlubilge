export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Yükleniyor" className="space-y-6">
      <div className="skeleton h-10 w-1/2" />
      <div className="skeleton h-28 w-full" />
      <div className="skeleton h-64 w-full" />
    </div>
  );
}
