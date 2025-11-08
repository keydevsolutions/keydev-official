export default function Services() {
  return (
    <section id="services" className="min-h-screen w-screen flex items-center justify-center scroll-mt-0 bg-gradient-to-br from-black via-cyan-950 to-black relative overflow-hidden py-16 sm:py-20 md:py-24">
      {/* Subtle green accent overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-transparent to-emerald-900/10 pointer-events-none"></div>

      {/* Animated background elements */}
      <div className="absolute top-20 right-10 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 sm:left-20 w-56 h-56 sm:w-80 sm:h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 relative z-10">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
            Services
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-300">
            From idea to deployment—custom systems that improve operations and deliver results.
          </p>
        </div>
        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["🧩", "Custom Web Applications"],
            ["📂", "Document Management Systems (DMS)"],
            ["🧠", "Customer Relationship Management (CRM)"],
            ["👥", "Human Resource Information Systems (HRIS)"],
            ["💼", "Inventory & Asset Tracking"],
            ["📊", "Monitoring & Analytics Dashboards"],
            ["🔐", "Secure Cloud-Based Systems"],
          ].map(([icon, title]) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-800/60 bg-zinc-900 p-4 sm:p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              data-reveal
            >
              <div className="text-2xl sm:text-3xl">{icon}</div>
              <h3 className="mt-2 sm:mt-3 text-base sm:text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
                Tailored to your workflows, integrated with your stack, and built for scale.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


