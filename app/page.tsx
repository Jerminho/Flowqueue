export default function Home() {
  return (
    <main className="min-h-screen bg-rose-50 text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
          Flowqueue MVP
        </p>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight">
          Simpele afspraken voor praktijken zonder gedoe.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          Laat patiënten of klanten via één persoonlijke link snel een afspraak boeken.
          Geen login. Geen complexe stappen.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="/register-clinic"
            className="rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
          >
            Registreer praktijk
          </a>

          <a
            href="/p/pierres-practice"
            className="rounded-xl border border-rose-200 bg-white px-6 py-3 font-semibold text-rose-700 hover:bg-rose-100"
          >
            Bekijk demo boekingspagina
          </a>
        </div>
      </section>
    </main>
  );
}
