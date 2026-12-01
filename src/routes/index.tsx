import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ClipboardList,
  Layers3,
  MapPin,
  Menu,
  Truck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import commercialSlab from "@/assets/commercial-slab.jpg";
import concretePourVideo from "@/assets/concrete-pour.mp4.asset.json";
import deliveryHero from "@/assets/concrete-delivery-hero.jpg";
import residentialFoundation from "@/assets/residential-foundation.jpg";
import headerLogo from "@/assets/shree-rama-header.png.asset.json";
import companyLogo from "@/assets/shree-rama-logo.png.asset.json";

const locationUrl = "https://maps.app.goo.gl/ba3wXxF43EkhN5uk6?g_st=ac";

const navigation = [
  { label: "Solutions", href: "#solutions" },
  { label: "Applications", href: "#applications" },
  { label: "How it works", href: "#approach" },
  { label: "Our location", href: "#location" },
];

const applications = [
  {
    number: "01",
    title: "Foundations & footings",
    description: "Ready-mix concrete for the groundwork beneath homes and buildings.",
    image: residentialFoundation,
    alt: "Representative ready-mix concrete pour at a building foundation",
  },
  {
    number: "02",
    title: "Commercial slabs",
    description: "Plan concrete supply for floor slabs and broad site pours.",
    image: commercialSlab,
    alt: "Representative commercial concrete slab pour with a mixer truck",
  },
  {
    number: "03",
    title: "Structural pours",
    description: "Coordinate your concrete requirements around the project specification.",
    image: deliveryHero,
    alt: "Representative structural concrete pour at an active construction site",
  },
];

const supplySteps = [
  {
    number: "01",
    title: "Share your project",
    description: "Tell us what you are building, where the pour is, and when you need supply.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Confirm requirements",
    description: "Align the mix and quantity with your project specification and site plan.",
    icon: Check,
  },
  {
    number: "03",
    title: "Plan the delivery",
    description: "Coordinate access and timing before the concrete reaches your site.",
    icon: Truck,
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Shree Rama Ready Mix Concrete | Concrete Supply" },
      {
        name: "description",
        content:
          "Explore ready-mix concrete for foundations, slabs, and structural pours from Shree Rama Ready Mix Concrete. Find the company location and plan your project supply.",
      },
      { property: "og:title", content: "Shree Rama Ready Mix Concrete | Concrete Supply" },
      {
        property: "og:description",
        content:
          "Ready-mix concrete for foundations, slabs, and structural pours. Connect with Shree Rama Ready Mix Concrete and find the company location.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
        <div className="site-container flex h-[76px] items-center justify-between gap-5 md:h-[82px]">
          <a
            aria-label="Shree Rama Ready Mix Concrete home"
            className="inline-flex min-w-0 items-center"
            href="#top"
            onClick={closeMobileMenu}
          >
            <img className="site-logo" src={headerLogo.url} alt="Shree Rama Ready Mix Concrete" />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 lg:block">
            <Button asChild size="default">
              <a href="#location">
                Find our location <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <Button
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            className="shrink-0 lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            size="icon"
            variant="outline"
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-3 lg:hidden"
            id="mobile-menu"
          >
            {navigation.map((item) => (
              <a
                className="mobile-nav-link"
                href={item.href}
                key={item.href}
                onClick={closeMobileMenu}
              >
                {item.label} <ArrowRight aria-hidden="true" />
              </a>
            ))}
            <a className="mobile-nav-link mobile-nav-cta" href="#location" onClick={closeMobileMenu}>
              Find our location <MapPin aria-hidden="true" />
            </a>
          </nav>
        ) : null}
      </header>

      <main id="main-content">
        <section aria-labelledby="hero-title" className="home-hero relative isolate flex items-end" id="top">
          <img
            alt="Illustrative ready-mix truck delivering fresh concrete at a building site"
            className="hero-image absolute inset-0 h-full w-full object-cover"
            decoding="async"
            fetchPriority="high"
            src={deliveryHero}
          />
          <div aria-hidden="true" className="hero-veil absolute inset-0" />

          <div className="site-container relative z-10 pb-12 pt-16 sm:pb-16 md:pb-20">
            <div className="max-w-3xl">
              <p className="eyebrow hero-eyebrow inline-flex items-center gap-3">
                <span aria-hidden="true" className="eyebrow-rule" />
                Shree Rama Ready Mix Concrete
              </p>
              <h1 className="hero-title mt-5 font-display text-5xl font-semibold leading-[0.95] min-[360px]:text-6xl sm:text-7xl">
                <span className="block">Build stronger.</span>
                <span className="block text-accent">Build better.</span>
              </h1>
              <p className="hero-copy mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
                Ready-mix concrete for foundations, slabs, and structural work—planned around your
                project and your site.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild className="hero-primary" size="lg" variant="secondary">
                  <a href="#location">
                    Plan a concrete supply <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild className="hero-secondary" size="lg" variant="inverse">
                  <a href="#applications">Explore applications</a>
                </Button>
              </div>
            </div>
            <div className="hero-note hidden items-center gap-3 lg:flex">
              <span aria-hidden="true" className="hero-note-line" />
              Ready mix for the work that matters
            </div>
          </div>
        </section>

        <section aria-label="Concrete applications" className="application-ribbon border-b border-border">
          <div className="site-container grid gap-4 py-6 sm:grid-cols-3 sm:gap-6">
            <div className="ribbon-item">
              <Building2 aria-hidden="true" />
              <span>Building foundations</span>
            </div>
            <div className="ribbon-item">
              <Layers3 aria-hidden="true" />
              <span>Floors and slabs</span>
            </div>
            <div className="ribbon-item">
              <Truck aria-hidden="true" />
              <span>Planned site pours</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="solutions-title" className="section-space" id="solutions">
          <div className="site-container">
            <div className="section-heading grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end">
              <div>
                <p className="eyebrow text-accent">Ready-mix concrete</p>
                <h2 className="section-title mt-3 font-display text-5xl font-semibold leading-none sm:text-6xl" id="solutions-title">
                  A solid start for every pour.
                </h2>
              </div>
              <p className="section-intro max-w-2xl text-base leading-relaxed text-muted-foreground md:justify-self-end">
                From the first project conversation to the site delivery plan, keep your concrete
                requirements clear and your next step simple.
              </p>
            </div>

            <div className="service-grid mt-10 grid gap-4 md:grid-cols-3">
              <article className="service-item">
                <span className="service-icon"><Truck aria-hidden="true" /></span>
                <p className="eyebrow text-muted-foreground">01 / Supply</p>
                <h3 className="service-title font-display text-3xl font-semibold">Ready-mix concrete</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Concrete supply for foundations, floors, slabs, and structural work.
                </p>
              </article>
              <article className="service-item">
                <span className="service-icon"><ClipboardList aria-hidden="true" /></span>
                <p className="eyebrow text-muted-foreground">02 / Planning</p>
                <h3 className="service-title font-display text-3xl font-semibold">Project coordination</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Share your mix requirements, quantity, site access, and preferred pour timing.
                </p>
              </article>
              <article className="service-item">
                <span className="service-icon"><Layers3 aria-hidden="true" /></span>
                <p className="eyebrow text-muted-foreground">03 / Applications</p>
                <h3 className="service-title font-display text-3xl font-semibold">Concrete for the build</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A practical supply conversation for residential and commercial construction.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="applications-title" className="section-space section-tint" id="applications">
          <div className="site-container">
            <div className="section-heading flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-accent">Representative applications</p>
                <h2 className="section-title mt-3 font-display text-5xl font-semibold leading-none sm:text-6xl" id="applications-title">
                  Concrete for the next stage.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:max-w-sm">
                Explore common uses for ready-mix concrete across building and construction work.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {applications.map((application) => (
                <article className="application-card group" key={application.number}>
                  <div className="application-image-wrap">
                    <img
                      alt={application.alt}
                      className="application-image transition-transform duration-500 group-hover:scale-[1.035]"
                      decoding="async"
                      loading="lazy"
                      src={application.image}
                    />
                  </div>
                  <div className="application-caption">
                    <span className="eyebrow text-accent">{application.number} / Application</span>
                    <h3 className="mt-2 font-display text-3xl font-semibold">{application.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {application.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="approach-title" className="section-space" id="approach">
          <div className="site-container">
            <div className="approach-layout grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start">
              <div>
                <p className="eyebrow text-accent">The supply conversation</p>
                <h2 className="section-title mt-3 font-display text-5xl font-semibold leading-none sm:text-6xl" id="approach-title">
                  A clear plan before the pour.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Good site coordination starts with the details. Bring your project specification
                  and pour plan into the conversation from the beginning.
                </p>
              </div>

              <ol className="supply-steps">
                {supplySteps.map((step) => {
                  const StepIcon = step.icon;

                  return (
                    <li className="supply-step" key={step.number}>
                      <span className="step-number font-display">{step.number}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <StepIcon aria-hidden="true" className="step-icon" />
                          <h3 className="font-display text-3xl font-semibold">{step.title}</h3>
                        </div>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                      <Check aria-hidden="true" className="step-check" />
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="film-title" className="section-space video-section" id="on-site">
          <div className="site-container video-layout grid gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center">
            <div>
              <p className="eyebrow text-accent">Ready-mix in motion</p>
              <h2 className="section-title mt-3 font-display text-5xl font-semibold leading-none sm:text-6xl" id="film-title">
                From the truck to the site.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                A representative look at ready-mix concrete being placed at a building site.
              </p>
              <a className="text-link mt-6 inline-flex items-center gap-2" href="#location">
                Find Shree Rama <ArrowRight aria-hidden="true" />
              </a>
            </div>

            <div className="video-frame">
              <video
                aria-label="Ready-mix concrete being delivered at a building site"
                className="site-video"
                controls
                playsInline
                preload="metadata"
                poster={deliveryHero}
              >
                <source src={concretePourVideo.url} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        </section>

        <section aria-labelledby="location-title" className="location-section" id="location">
          <div className="site-container location-layout grid gap-8 py-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-16">
            <div className="min-w-0">
              <p className="eyebrow location-eyebrow">Visit Shree Rama</p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl" id="location-title">
                Let’s plan your next pour.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed location-copy">
                Open the company location in Google Maps for directions and visit details.
              </p>
            </div>
            <Button asChild className="location-button shrink-0" size="lg" variant="warm">
              <a href={locationUrl} rel="noopener noreferrer" target="_blank">
                <MapPin aria-hidden="true" /> Open Google Maps <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container grid gap-7 py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0">
            <img className="footer-logo" src={companyLogo.url} alt="Shree Rama Ready Mix Concrete — Build stronger. Build better." />
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
              Ready-mix concrete for foundations, slabs, and structural work.
            </p>
          </div>
          <a className="footer-map-link" href={locationUrl} rel="noopener noreferrer" target="_blank">
            <MapPin aria-hidden="true" /> View our location <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="site-container footer-bottom flex flex-col gap-2 border-t border-border py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Shree Rama Ready Mix Concrete</span>
          <a className="footer-back-top" href="#top">
            Back to top <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}