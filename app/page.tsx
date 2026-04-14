import RevealSection from "./components/RevealSection";

const PHONE = "(209) 224-7259";
const PHONE_HREF = "tel:+12092247259";
const SERVICE_AREA = "Stockton, CA and surrounding areas";

const services = [
  {
    title: "Bathroom Remodel",
    description:
      "Complete bathroom renovations — tile installation, shower builds, fixture replacement, and precision finish work. 20+ years ensuring clean, lasting results.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: "Kitchen Remodel",
    description:
      "Full kitchen transformations: tile backsplash, flooring, cabinet updates, and minor improvements. Manuel guides you through material choices with expert insight.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 10h20" />
        <path d="M7 4v6" />
      </svg>
    ),
  },
  {
    title: "Tile & Floor Installation",
    description:
      "Walls, floors, backsplashes — precise tile work with meticulous grouting and clean edges. The service customers praise most, across multiple independent reviews.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Interior Painting",
    description:
      "Clean, even coverage on walls, ceilings, and trim. Manuel preps surfaces properly so the finish lasts — no shortcuts, no overspray.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l9-9" /><path d="M12.5 2.5a2.121 2.121 0 0 1 3 3L7 14l-4 1 1-4 9.5-8.5z" />
      </svg>
    ),
  },
  {
    title: "Handyman Services",
    description:
      "Minor repairs, drywall patching, door adjustments, and general home improvements. One call, one reliable professional — done right the first time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Small Electrical Projects",
    description:
      "Outlet installation, light fixtures, and minor electrical work for home improvement projects. Safe, clean, code-compliant finishing touches.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "Manuel showed up exactly when he said he would — every single day. He worked long hours until the shower install was done, and was very reasonably priced. I would not hesitate to hire him again.",
    author: "Dina S.",
    project: "Shower Installation",
  },
  {
    quote:
      "His tile work on the walls, floors, and backsplash was phenomenal. Very professional, always on time, and incredibly clean. He cleaned up completely after every visit.",
    author: "Adriana R.",
    project: "Tile Installation",
  },
  {
    quote:
      "Manuel turned our outdated bathroom into something we are proud of. Detail-oriented does not begin to describe it — every grout line is perfect.",
    author: "HomeAdvisor Customer",
    project: "Bathroom Remodel",
  },
  {
    quote:
      "Answered every question patiently, showed up prepared, and delivered results that exceeded what I expected. Cleaned up spotless at the end of every day.",
    author: "HomeAdvisor Customer",
    project: "Kitchen Tile and Flooring",
  },
];

const whyChoose = [
  { label: "Always On Time", detail: "Shows up when he says he will — every time" },
  { label: "Spotless Cleanup", detail: "Leaves your home completely clean after every visit" },
  { label: "Free Estimates", detail: "No-obligation quotes, clear pricing upfront" },
  { label: "Se Habla Espanol", detail: "Fully bilingual — English and Spanish" },
  { label: "Mon-Sat, 8am-6pm", detail: "Available six days a week for your project" },
  { label: "20+ Years Experience", detail: "Two decades of hands-on craftsmanship" },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "M Silva Handyman Services",
    description:
      "Manuel Silva brings 20+ years of spotless craftsmanship to tile installation, bathroom and kitchen remodeling, painting, and home repair in Stockton, CA.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Stockton",
      addressRegion: "CA",
      postalCode: "95269",
      addressCountry: "US",
    },
    telephone: PHONE,
    areaServed: SERVICE_AREA,
    openingHours: "Mo-Sa 08:00-18:00",
    priceRange: "$$",
    hasMap: "https://www.google.com/maps/search/?api=1&query=M%20Silva%20Handyman%20Services&query_place_id=ChIJaSR3oSq87iIRIVhyVl3cZL0",
    sameAs: [
      "https://nextdoor.com/pages/m-silva-handyman-services-stockton-california/",
      "https://www.homeadvisor.com/rated.manuelsilva7252.117558185.html",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "5",
      bestRating: "5",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <header
        className="sticky top-0 z-50 border-b border-[oklch(0.88_0.030_60)]"
        style={{ background: "oklch(0.97 0.010 65)", fontFamily: "'Rubik', sans-serif" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-[oklch(0.22_0.040_42)] font-semibold text-lg tracking-tight">
            M Silva Handyman
          </span>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[oklch(0.40_0.055_42)]" aria-label="Primary navigation">
            <a href="#services" className="hover:text-[oklch(0.55_0.120_42)] transition-colors duration-200 cursor-pointer">Services</a>
            <a href="#about" className="hover:text-[oklch(0.55_0.120_42)] transition-colors duration-200 cursor-pointer">About</a>
            <a href="#testimonials" className="hover:text-[oklch(0.55_0.120_42)] transition-colors duration-200 cursor-pointer">Reviews</a>
            <a href="#contact" className="hover:text-[oklch(0.55_0.120_42)] transition-colors duration-200 cursor-pointer">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="bg-[oklch(0.55_0.120_42)] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[oklch(0.48_0.120_42)] transition-all duration-200 active:scale-[0.97] cursor-pointer"
            aria-label={`Call Manuel at ${PHONE}`}
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          className="min-h-[100dvh] flex items-center relative overflow-hidden"
          style={{ background: "oklch(0.97 0.010 65)" }}
          aria-label="Hero"
        >
          <div
            className="tile-pattern absolute right-0 top-0 w-1/2 h-full pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
            style={{
              background: "linear-gradient(135deg, oklch(0.97 0.010 65) 0%, oklch(0.94 0.018 60) 50%, oklch(0.90 0.025 55) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="max-w-6xl mx-auto px-6 py-24 relative z-10 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[oklch(0.90_0.040_58)] text-[oklch(0.40_0.080_42)] px-4 py-2 rounded-full text-sm font-medium mb-8">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="oklch(0.55 0.120 42)" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                4.6 stars on HomeAdvisor
              </div>

              <h1
                className="text-5xl md:text-7xl font-semibold text-[oklch(0.22_0.040_42)] leading-[1.05] mb-6"
                style={{ fontFamily: "'Rasa', serif" }}
              >
                20 Years of{" "}
                <em className="not-italic text-[oklch(0.55_0.120_42)]">Spotless</em>{" "}
                Craftsmanship
              </h1>

              <p className="text-xl text-[oklch(0.40_0.040_42)] leading-relaxed mb-10 max-w-xl" style={{ fontFamily: "'Rubik', sans-serif" }}>
                Manuel Silva transforms kitchens, bathrooms, and living spaces across Stockton with tile work, remodeling, and home repair you can count on.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-3 text-white px-8 py-4 rounded-xl text-base font-medium hover:opacity-90 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  style={{ background: "oklch(0.55 0.120 42)", fontFamily: "'Rubik', sans-serif" }}
                  aria-label="Call for a free estimate"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Free Estimate &mdash; {PHONE}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 border text-base font-medium px-8 py-4 rounded-xl transition-all duration-200 cursor-pointer"
                  style={{ borderColor: "oklch(0.75 0.060 55)", color: "oklch(0.40 0.055 42)", fontFamily: "'Rubik', sans-serif" }}
                >
                  View Services
                </a>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3 mt-12 text-sm" style={{ color: "oklch(0.45 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                {["Free estimates", "Se habla espanol", "Mon-Sat 8am-6pm", "Stockton and surrounding areas"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: "oklch(0.55 0.120 42)" }} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE STRIP */}
        <section
          className="py-16"
          style={{ background: "oklch(0.22 0.040 42)" }}
          aria-label="Why choose M Silva"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
              {whyChoose.map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2">
                  <span
                    className="text-base font-semibold text-white"
                    style={{ fontFamily: "'Rasa', serif" }}
                  >
                    {item.label}
                  </span>
                  <span className="text-xs leading-snug" style={{ color: "oklch(0.78 0.030 55)" }}>
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24" aria-label="Services">
          <div className="max-w-6xl mx-auto px-6">
            <RevealSection>
              <div className="mb-16">
                <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "oklch(0.55 0.120 42)", fontFamily: "'Rubik', sans-serif" }}>What We Do</span>
                <h2
                  className="text-4xl md:text-5xl font-semibold mt-3"
                  style={{ fontFamily: "'Rasa', serif", color: "oklch(0.22 0.040 42)" }}
                >
                  Home Services Done Right
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: "oklch(0.42 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                  Every project gets Manuel&apos;s full attention. Not a crew you&apos;ve never met, just one experienced craftsman who takes pride in his work.
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <RevealSection key={service.title} delay={i * 60}>
                  <div
                    className="rounded-2xl p-8 h-full flex flex-col transition-colors duration-200"
                    style={{ background: "oklch(0.94 0.018 60)" }}
                  >
                    <div style={{ color: "oklch(0.55 0.120 42)" }} className="mb-5">{service.icon}</div>
                    <h3
                      className="text-xl font-semibold mb-3"
                      style={{ fontFamily: "'Rasa', serif", color: "oklch(0.22 0.040 42)" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: "oklch(0.42 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                      {service.description}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="py-24 relative overflow-hidden"
          style={{ background: "oklch(0.94 0.018 60)" }}
          aria-label="About Manuel Silva"
        >
          <div
            className="tile-pattern absolute right-0 top-0 w-72 h-full opacity-40 pointer-events-none"
            aria-hidden="true"
          />
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <RevealSection>
                <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "oklch(0.55 0.120 42)", fontFamily: "'Rubik', sans-serif" }}>About Manuel</span>
                <h2
                  className="text-4xl md:text-5xl font-semibold mt-3 leading-tight"
                  style={{ fontFamily: "'Rasa', serif", color: "oklch(0.22 0.040 42)" }}
                >
                  One Craftsman.{" "}
                  <em className="not-italic" style={{ color: "oklch(0.55 0.120 42)" }}>Full Accountability.</em>
                </h2>
                <p className="mt-6 text-lg leading-relaxed max-w-prose" style={{ color: "oklch(0.40 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                  Manuel Silva has been transforming Stockton homes for over 20 years. When you hire M Silva Handyman Services, you get Manuel, not a random crew. He handles every part of the job personally, shows up on time every day, and does not leave until the work is done right and your home is clean.
                </p>
                <p className="mt-4 text-lg leading-relaxed max-w-prose" style={{ color: "oklch(0.40 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                  His tile work has earned consistent praise across reviews: precise, clean, and built to last. Whether it is a bathroom transformation, a kitchen upgrade, or a single repair, every job gets the same meticulous care.
                </p>
                <p className="mt-4 font-medium text-base" style={{ color: "oklch(0.42 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                  Bilingual service &mdash; <span style={{ color: "oklch(0.55 0.120 42)" }}>Se habla espanol.</span>
                </p>
              </RevealSection>

              <RevealSection delay={120}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: "20+", label: "Years Experience" },
                    { num: "100%", label: "Personal Service" },
                    { num: "4.6", label: "Stars on HomeAdvisor" },
                    { num: "Mon-Sat", label: "Available 6 Days" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl p-6 flex flex-col"
                      style={{ background: "oklch(0.97 0.010 65)" }}
                    >
                      <span
                        className="text-4xl font-bold"
                        style={{ fontFamily: "'Rasa', serif", color: "oklch(0.55 0.120 42)" }}
                      >
                        {stat.num}
                      </span>
                      <span className="text-sm mt-1" style={{ color: "oklch(0.42 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24" aria-label="Customer testimonials">
          <div className="max-w-6xl mx-auto px-6">
            <RevealSection>
              <div className="mb-16">
                <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "oklch(0.55 0.120 42)", fontFamily: "'Rubik', sans-serif" }}>What Customers Say</span>
                <h2
                  className="text-4xl md:text-5xl font-semibold mt-3"
                  style={{ fontFamily: "'Rasa', serif", color: "oklch(0.22 0.040 42)" }}
                >
                  Trusted by Stockton Homeowners
                </h2>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <RevealSection key={i} delay={i * 60}>
                  <figure className="rounded-2xl p-8 h-full flex flex-col" style={{ background: "oklch(0.94 0.018 60)" }}>
                    <div className="flex gap-1 mb-5" aria-label="5 stars">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="oklch(0.55 0.120 42)" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-base leading-relaxed flex-1 italic" style={{ color: "oklch(0.32 0.035 42)", fontFamily: "'Rasa', serif" }}>
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 pt-5 flex items-center gap-3" style={{ borderTop: "1px solid oklch(0.88 0.030 60)" }}>
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ background: "oklch(0.55 0.120 42)" }} aria-hidden="true">
                        {t.author[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: "oklch(0.22 0.040 42)", fontFamily: "'Rubik', sans-serif" }}>{t.author}</div>
                        <div className="text-xs" style={{ color: "oklch(0.50 0.050 55)", fontFamily: "'Rubik', sans-serif" }}>{t.project}</div>
                      </div>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>

            <RevealSection delay={240}>
              <div className="mt-10 text-center">
                <a
                  href="https://www.homeadvisor.com/rated.manuelsilva7252.117558185.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:underline cursor-pointer"
                  style={{ color: "oklch(0.55 0.120 42)", fontFamily: "'Rubik', sans-serif" }}
                >
                  Read reviews on HomeAdvisor
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-24"
          style={{ background: "oklch(0.55 0.120 42)" }}
          aria-label="Contact"
        >
          <div className="max-w-3xl mx-auto px-6 text-center">
            <RevealSection>
              <h2
                className="text-4xl md:text-5xl font-semibold text-white leading-tight mb-6"
                style={{ fontFamily: "'Rasa', serif" }}
              >
                Ready to Start Your Project?
              </h2>
              <p className="text-xl mb-10 max-w-lg mx-auto" style={{ color: "oklch(0.90 0.040 60)", fontFamily: "'Rubik', sans-serif" }}>
                Free estimates. No obligation. Manuel will walk through the scope with you and give you an honest price.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-xl text-base font-semibold hover:opacity-95 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  style={{ color: "oklch(0.40 0.080 42)", fontFamily: "'Rubik', sans-serif" }}
                  aria-label={`Call Manuel at ${PHONE}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call {PHONE}
                </a>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 text-center">
                {[
                  { label: "Hours", lines: ["Monday through Saturday", "8:00 AM to 6:00 PM"] },
                  { label: "Service Area", lines: ["Stockton, CA", "and surrounding areas"] },
                  { label: "Languages", lines: ["English", "Espanol"] },
                ].map((col) => (
                  <div key={col.label}>
                    <div className="text-white font-semibold text-sm uppercase tracking-wide mb-1" style={{ fontFamily: "'Rubik', sans-serif" }}>{col.label}</div>
                    {col.lines.map((line) => (
                      <div key={line} className="text-sm" style={{ color: "oklch(0.90 0.040 60)", fontFamily: "'Rubik', sans-serif" }}>{line}</div>
                    ))}
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className="py-8"
        style={{ background: "oklch(0.18 0.035 42)" }}
        aria-label="Footer"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm" style={{ color: "oklch(0.65 0.035 55)", fontFamily: "'Rubik', sans-serif" }}>
          <div>
            <span className="text-white font-medium" style={{ fontFamily: "'Rasa', serif" }}>M Silva Handyman Services</span>
            {" "}&mdash; Stockton, CA
          </div>
          <div className="flex items-center gap-6">
            <a href="https://nextdoor.com/pages/m-silva-handyman-services-stockton-california/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 cursor-pointer" aria-label="Nextdoor profile">
              Nextdoor
            </a>
            <a href="https://www.homeadvisor.com/rated.manuelsilva7252.117558185.html" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 cursor-pointer" aria-label="HomeAdvisor profile">
              HomeAdvisor
            </a>
            <a href={PHONE_HREF} className="hover:text-white transition-colors duration-200 cursor-pointer">{PHONE}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
