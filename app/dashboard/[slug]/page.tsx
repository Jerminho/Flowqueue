export default function ClinicDashboardPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <main className="min-h-screen bg-rose-50 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-6xl">
        <div className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold text-rose-600">Flowqueue dashboard</p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Dashboard
          </h1>

          <p className="mt-3 text-slate-600">
            Praktijk slug: <span className="font-medium">{params.slug}</span>
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-rose-50 p-5">
              <p className="text-sm text-slate-500">Vandaag</p>
              <p className="mt-2 text-2xl font-bold">0 afspraken</p>
            </div>

            <div className="rounded-2xl bg-rose-50 p-5">
              <p className="text-sm text-slate-500">Klanten</p>
              <p className="mt-2 text-2xl font-bold">0 klanten</p>
            </div>

            <div className="rounded-2xl bg-rose-50 p-5">
              <p className="text-sm text-slate-500">Boekingslink</p>
              <p className="mt-2 break-all font-medium text-rose-700">
                /p/{params.slug}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}