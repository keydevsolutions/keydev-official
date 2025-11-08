export default function About() {
  return (
<section id="about" className="min-h-screen w-screen flex items-center justify-center scroll-mt-0 bg-gradient-to-br from-black via-cyan-950 to-black relative overflow-hidden py-16 sm:py-20 md:py-24">
      {/* Subtle green accent overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-transparent to-emerald-900/10 pointer-events-none"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 sm:left-20 w-56 h-56 sm:w-80 sm:h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10" data-reveal>
        <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 mb-6 sm:mb-8 text-center sm:text-left">
          About Us
        </h2>
        
        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg">
          <p className="text-cyan-100/90 leading-relaxed">
            We're not just developers — we're <span className="text-cyan-300 font-semibold">problem solvers, innovators, and digital architects</span>. 
            Our team brings together diverse backgrounds in software engineering, cloud infrastructure, cybersecurity, 
            and cutting-edge web technologies.
          </p>
          
          <p className="text-cyan-100/90 leading-relaxed">
            From startup MVPs to enterprise-grade platforms, we craft <span className="text-emerald-300 font-semibold">custom I.T. solutions and web applications</span> that 
            don't just meet expectations — they exceed them. Every line of code, every system we design, 
            is built with security, scalability, and user experience at its core.
          </p>
          
          <p className="text-cyan-100/90 leading-relaxed">
            Whether you're looking to automate complex workflows, modernize legacy systems, or build the next 
            big thing from scratch, we're here to turn your vision into reality. 
            <span className="text-cyan-300 font-semibold"> Let's build something extraordinary together.</span>
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}


