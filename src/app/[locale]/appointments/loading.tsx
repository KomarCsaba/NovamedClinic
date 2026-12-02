export default function AppointmentsLoading() {
  return (
    <section className="container-page py-14">
      <div className="mb-8 h-10 w-64 animate-pulse rounded-full bg-surface" />
      <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="hidden h-[28rem] animate-pulse rounded-3xl bg-surface lg:block" />
        <div className="h-[34rem] animate-pulse rounded-[2.25rem] bg-surface" />
      </div>
      <p className="sr-only">Betöltés… / Loading…</p>
    </section>
  );
}
