import { registerClinic } from "./actions";
export default function RegisterClinicPage() {
  return (
    <main className="min-h-screen bg-rose-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-2xl">
        <a href="/" className="text-sm font-medium text-rose-700 hover:text-rose-800">
          ← Terug naar home
        </a>

        <div className="mt-8 rounded-3xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-rose-600">
              Flowqueue
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Registreer je praktijk
            </h1>

            <p className="mt-3 text-slate-600">
              Maak een eenvoudige boekingspagina aan waar klanten zonder login
              een afspraak kunnen maken.
            </p>
          </div>

          <form action={registerClinic} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Praktijknaam <span className="text-red-500">*</span>
              </label>
              <input
               name="name"
                type="text"
                required
                placeholder="Bijv. John Doe's cabin"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Voornaam <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ownerFirstName"
                  required
                  placeholder="John"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Achternaam <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ownerLastName"
                  required
                  placeholder="Doe"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                E-mailadres<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="praktijk@email.be"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Telefoonnummer <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="04..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
              />
            </div>

            <button
              type="submit"
              className="mt-3 w-full rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-200"
            >
              Praktijk aanmaken
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}