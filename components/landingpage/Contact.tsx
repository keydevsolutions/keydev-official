export default function Contact() {
  return (
    <section id="contact" className="min-h-screen w-screen flex items-center justify-center scroll-mt-0 bg-gradient-to-br from-black via-cyan-950 to-black relative overflow-hidden py-16 sm:py-20 md:py-24">
      {/* Subtle green accent overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-transparent to-emerald-900/10 pointer-events-none"></div>

      {/* Animated background elements */}
      <div className="absolute top-20 right-10 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 sm:left-20 w-56 h-56 sm:w-80 sm:h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10" data-reveal>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 text-center sm:text-left">
            Let's Talk
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-cyan-100/90">
            Tell us about your goals. We'll recommend a solution and timeline.
          </p>

          <form
            className="mt-6 sm:mt-8 rounded-2xl border border-cyan-900/30 bg-white/5 backdrop-blur-xl p-4 sm:p-6 shadow-2xl shadow-emerald-900/10 ring-1 ring-white/10"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement;
              const data = Object.fromEntries(new FormData(form).entries());
              await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
              });
              alert("Thanks! We'll get back to you shortly.");
              form.reset();
            }}
          >
            <div className="grid gap-4">
              <div>
                <label className="block text-sm text-cyan-200/90">
                  Name
                </label>
                <input
                  required
                  name="name"
                  className="mt-1 w-full rounded-lg border border-cyan-900/40 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-cyan-100 outline-none ring-0 transition placeholder:text-cyan-200/40 focus:border-cyan-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-cyan-200/90">
                  Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-1 w-full rounded-lg border border-cyan-900/40 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-cyan-100 outline-none ring-0 transition placeholder:text-cyan-200/40 focus:border-cyan-400"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm text-cyan-200/90">
                Message
              </label>
              <textarea
                required
                name="message"
                rows={5}
                className="mt-1 w-full rounded-lg border border-cyan-900/40 bg-white/5 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-cyan-100 outline-none ring-0 transition placeholder:text-cyan-200/40 focus:border-cyan-400"
                placeholder="What would you like to build?"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 sm:pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:from-cyan-400 hover:to-emerald-400"
              >
                Contact Us for a Demo
              </button>
              <a
                href="mailto:hello@example.com"
                className="text-center text-xs sm:text-sm text-cyan-200/90 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-100"
              >
                Or email us directly
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


