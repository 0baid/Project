import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Mail,
  ChevronRight,
  ShieldCheck,
  Wrench,
  CreditCard,
  Users,
  Clock,
  Star,
  Menu,
  X,
  Car,
  Cog,
  Banknote,
  MessageSquareQuote,
} from "lucide-react";
import { useState, useEffect } from "react";

import heroCar from "@/assets/hero-car.jpg";
import suzukiAlto from "@/assets/suzuki-alto.jpg";
import suzukiSwift from "@/assets/suzuki-swift.jpg";
import suzukiWagonR from "@/assets/suzuki-wagonr.jpg";
import suzukiVitara from "@/assets/suzuki-vitara.jpg";
import serviceCenter from "@/assets/service-center.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suzuki Potohar Motors — Authorised Suzuki Dealership" },
      {
        name: "description",
        content:
        "Pakistan's trusted authorised Suzuki dealership. Explore new Suzuki cars, book a service, and get genuine parts at Suzuki Potohar Motors.",
      },
      {
        property: "og:title",
        content: "Suzuki Potohar Motors — Authorised Suzuki Dealership",
      },
      {
        property: "og:description",
        content:
        "Explore new Suzuki cars, genuine parts, and expert service at Suzuki Potohar Motors.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <TrustStrip />
    <AboutSection />
    <ModelsSection />
    <ServicesSection />
    <FinancingSection />
    <TestimonialsSection />
    <ContactSection />
    <Footer />
    </div>
  );
}

/* ─── Navigation ─── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Models", href: "#models" },
    { label: "Services", href: "#services" },
    { label: "Financing", href: "#financing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
      ? "bg-background/95 backdrop-blur-md shadow-sm"
      : "bg-transparent"
    }`}
    >
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
    <a href="/" className="flex items-center gap-2">
    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
    <Car className="h-5 w-5" />
    </div>
    <span className="font-heading text-lg font-bold tracking-tight text-foreground">
    Suzuki Potohar Motors
    </span>
    </a>

    <div className="hidden items-center gap-8 md:flex">
    {links.map((l) => (
      <a
      key={l.label}
      href={l.href}
      className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
      >
      {l.label}
      </a>
    ))}
    <a
    href="tel:+92511234567"
    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent/90"
    >
    <Phone className="h-4 w-4" />
    Call Now
    </a>
    </div>

    <button
    className="md:hidden"
    onClick={() => setOpen(!open)}
    aria-label="Toggle menu"
    >
    {open ? (
      <X className="h-6 w-6 text-foreground" />
    ) : (
      <Menu className="h-6 w-6 text-foreground" />
    )}
    </button>
    </div>

    {open && (
      <div className="border-t border-border bg-background px-4 py-4 md:hidden">
      <div className="flex flex-col gap-4">
      {links.map((l) => (
        <a
        key={l.label}
        href={l.href}
        className="text-sm font-medium text-foreground/80"
        onClick={() => setOpen(false)}
        >
        {l.label}
        </a>
      ))}
      <a
      href="tel:+92511234567"
      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground"
      >
      <Phone className="h-4 w-4" />
      Call Now
      </a>
      </div>
      </div>
    )}
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary pt-28 pb-20 md:pt-36 md:pb-28">
    <div className="absolute inset-0 opacity-10">
    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
    </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
    </div>

    <div className="relative mx-auto max-w-7xl px-4 md:px-6">
    <div className="grid items-center gap-12 lg:grid-cols-2">
    <div className="text-primary-foreground">
    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground/90 backdrop-blur-sm">
    <ShieldCheck className="h-3.5 w-3.5" />
    Authorised Suzuki Dealer
    </div>
    <h1 className="font-heading text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
    Drive Home Your <span className="text-accent">Dream Suzuki</span> Today
    </h1>
    <p className="mt-5 max-w-lg text-base leading-relaxed text-primary-foreground/80 md:text-lg">
    Pakistan's trusted authorised Suzuki dealership offering the latest models,
    genuine spare parts, and world-class after-sales service at Suzuki Potohar Motors.
    </p>
    <div className="mt-8 flex flex-wrap gap-4">
    <a
    href="#models"
    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-lg shadow-accent/20 transition-transform hover:scale-105"
    >
    Explore Models
    <ChevronRight className="h-4 w-4" />
    </a>
    <a
    href="#contact"
    className="inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/30 bg-transparent px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
    >
    Book a Test Drive
    </a>
    </div>
    <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70">
    <div className="flex items-center gap-2">
    <ShieldCheck className="h-4 w-4" />
    <span>Genuine Parts</span>
    </div>
    <div className="flex items-center gap-2">
    <Wrench className="h-4 w-4" />
    <span>Certified Service</span>
    </div>
    <div className="flex items-center gap-2">
    <CreditCard className="h-4 w-4" />
    <span>Easy Financing</span>
    </div>
    </div>
    </div>

    <div className="relative">
    <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/20">
    <img
    src={heroCar}
    alt="Suzuki car at Suzuki Potohar Motors showroom"
    className="h-auto w-full object-cover"
    width={1920}
    height={1080}
    />
    </div>
    <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-card p-4 shadow-xl lg:block">
    <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
    <Users className="h-5 w-5" />
    </div>
    <div>
    <p className="font-heading text-lg font-bold text-card-foreground">10,000+</p>
    <p className="text-xs text-muted-foreground">Happy Customers</p>
    </div>
    </div>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}

/* ─── Trust Strip ─── */
function TrustStrip() {
  const stats = [
    { value: "7+", label: "Years of Trust" },
    { value: "10K+", label: "Cars Sold" },
    { value: "98%", label: "Customer Satisfaction" },
    { value: "24/7", label: "Roadside Support" },
  ];

  return (
    <section className="border-y border-border bg-secondary/50 py-10">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-6">
    {stats.map((s) => (
      <div key={s.label} className="text-center">
      <p className="font-heading text-3xl font-bold text-primary md:text-4xl">{s.value}</p>
      <p className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</p>
      </div>
    ))}
    </div>
    </section>
  );
}

/* ─── About ─── */
function AboutSection() {
  return (
    <section className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="grid items-center gap-12 lg:grid-cols-2">
    <div className="order-2 lg:order-1">
    <div className="rounded-2xl bg-muted p-8 md:p-12">
    <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
    Why Choose <span className="text-primary">Suzuki Potohar Motors?</span>
    </h2>
    <p className="mt-4 text-muted-foreground leading-relaxed">
    As an authorised Suzuki dealership, we bring you the complete Suzuki experience —
    from the latest car models to certified maintenance, genuine parts, and hassle-free
    financing. Our team is committed to making your car ownership journey smooth and
    enjoyable.
    </p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
    <FeatureItem icon={<Car className="h-5 w-5" />} text="Latest Suzuki Models" />
    <FeatureItem icon={<Cog className="h-5 w-5" />} text="Genuine Spare Parts" />
    <FeatureItem icon={<Wrench className="h-5 w-5" />} text="Certified Technicians" />
    <FeatureItem icon={<Banknote className="h-5 w-5" />} text="Flexible Financing" />
    </div>
    </div>
    </div>
    <div className="order-1 lg:order-2">
    <div className="relative">
    <div className="absolute -inset-4 rounded-2xl bg-primary/5" />
    <img
    src={serviceCenter}
    alt="Suzuki Potohar Motors service centre"
    className="relative rounded-2xl shadow-lg"
    loading="lazy"
    width={1200}
    height={800}
    />
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}

function FeatureItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-background p-4 shadow-sm">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
    {icon}
    </div>
    <span className="text-sm font-semibold text-foreground">{text}</span>
    </div>
  );
}

/* ─── Models ─── */
function ModelsSection() {
  const models = [
    {
      name: "Suzuki Alto",
      price: "PKR 2,251,000",
      tagline: "Compact. Efficient. Perfect for the city.",
      image: suzukiAlto,
      features: ["660cc Engine", "20 km/l Mileage", "Auto Gear Shift"],
    },
    {
      name: "Suzuki Swift",
      price: "PKR 4,421,000",
      tagline: "Sporty design. Thrilling performance.",
      image: suzukiSwift,
      features: ["1.2L Engine", "CVT Transmission", "6 Airbags"],
    },
    {
      name: "Suzuki Wagon R",
      price: "PKR 3,312,000",
      tagline: "Spacious. Reliable. Built for families.",
      image: suzukiWagonR,
      features: ["1.0L Engine", "Tall Boy Design", "Dual Airbags"],
    },
    {
      name: "Suzuki Vitara",
      price: "PKR 8,990,000",
      tagline: "Adventure-ready. Premium comfort.",
      image: suzukiVitara,
      features: ["1.5L Engine", "AllGrip 4x4", "Panoramic Roof"],
    },
  ];

  return (
    <section id="models" className="bg-secondary/30 py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="text-center">
    <span className="text-xs font-bold uppercase tracking-widest text-primary">Our Lineup</span>
    <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">
    Explore Suzuki Models
    </h2>
    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
    From compact city cars to premium SUVs, find the perfect Suzuki that matches your
    lifestyle and budget.
    </p>
    </div>

    <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
    {models.map((m) => (
      <div
      key={m.name}
      className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
      >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
      <img
      src={m.image}
      alt={m.name}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
      width={800}
      height={600}
      />
      </div>
      <div className="flex flex-1 flex-col p-5">
      <h3 className="font-heading text-lg font-bold text-foreground">{m.name}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{m.tagline}</p>
      <div className="mt-3 flex flex-wrap gap-2">
      {m.features.map((f) => (
        <span
        key={f}
        className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-secondary-foreground"
        >
        {f}
        </span>
      ))}
      </div>
      <div className="mt-auto pt-4">
      <p className="font-heading text-lg font-bold text-primary">{m.price}</p>
      <a
      href="#contact"
      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
      Book Now
      <ChevronRight className="h-4 w-4" />
      </a>
      </div>
      </div>
      </div>
    ))}
    </div>
    </div>
    </section>
  );
}

/* ─── Services ─── */
function ServicesSection() {
  const services = [
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Expert Servicing",
      desc: "Certified Suzuki technicians using genuine diagnostic tools and OEM parts for every service.",
    },
    {
      icon: <Cog className="h-6 w-6" />,
      title: "Genuine Parts",
      desc: "Only authentic Suzuki spare parts backed by warranty — ensuring your car runs like new.",
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: "Body & Paint",
      desc: "State-of-the-art collision repair and paint matching to restore your car's showroom finish.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Extended Warranty",
      desc: "Protect your investment with Suzuki-backed extended warranty and service packages.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Express Maintenance",
      desc: "Quick oil changes, inspections, and routine checks with minimal wait time.",
    },
    {
      icon: <Banknote className="h-6 w-6" />,
      title: "Insurance Support",
      desc: "We partner with leading insurers to help you get the best coverage at competitive rates.",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="text-center">
    <span className="text-xs font-bold uppercase tracking-widest text-primary">
    After Sales
    </span>
    <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">
    Complete Care for Your Suzuki
    </h2>
    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
    From routine maintenance to major repairs, our service centre keeps your Suzuki
    performing at its best.
    </p>
    </div>

    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {services.map((s) => (
      <div
      key={s.title}
      className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md"
      >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
      {s.icon}
      </div>
      <h3 className="mt-4 font-heading text-lg font-bold text-foreground">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
      </div>
    ))}
    </div>

    <div className="mt-12 flex justify-center">
    <a
    href="#contact"
    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-lg shadow-accent/20 transition-transform hover:scale-105"
    >
    <Phone className="h-4 w-4" />
    Book a Service Appointment
    </a>
    </div>
    </div>
    </section>
  );
}

/* ─── Financing ─── */
function FinancingSection() {
  return (
    <section id="financing" className="bg-primary py-20 text-primary-foreground md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="grid items-center gap-12 lg:grid-cols-2">
    <div>
    <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/60">
    Easy Ownership
    </span>
    <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
    Flexible Financing & Trade-In
    </h2>
    <p className="mt-4 max-w-lg leading-relaxed text-primary-foreground/80">
    We partner with leading banks to offer low-interest car financing, flexible down
    payment options, and quick approval. Trade in your old car and upgrade to a brand-new
    Suzuki with ease.
    </p>
    <div className="mt-8 space-y-4">
    {[
      "Low markup rates starting from 12% per annum",
      "Up to 7-year repayment plans",
      "Minimum down payment options",
      "Instant trade-in valuation",
    ].map((item) => (
      <div key={item} className="flex items-start gap-3">
      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
      <ChevronRight className="h-3 w-3 text-accent-foreground" />
      </div>
      <span className="text-sm text-primary-foreground/90">{item}</span>
      </div>
    ))}
    </div>
    <a
    href="#contact"
    className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-lg shadow-accent/20 transition-transform hover:scale-105"
    >
    Get a Financing Quote
    <ChevronRight className="h-4 w-4" />
    </a>
    </div>

    <div className="rounded-2xl bg-primary-foreground/5 p-8 backdrop-blur-sm">
    <h3 className="font-heading text-xl font-bold">Calculate Your EMI</h3>
    <p className="mt-1 text-sm text-primary-foreground/60">
    Plan your monthly budget with our easy estimator.
    </p>
    <div className="mt-6 space-y-4">
    <div>
    <label className="text-xs font-semibold text-primary-foreground/70">
    Car Price (PKR)
    </label>
    <input
    type="text"
    defaultValue="2,251,000"
    className="mt-1 block w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent"
    />
    </div>
    <div className="grid grid-cols-2 gap-4">
    <div>
    <label className="text-xs font-semibold text-primary-foreground/70">
    Down Payment (%)
    </label>
    <input
    type="text"
    defaultValue="20%"
    className="mt-1 block w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent"
    />
    </div>
    <div>
    <label className="text-xs font-semibold text-primary-foreground/70">
    Tenure (Years)
    </label>
    <input
    type="text"
    defaultValue="5"
    className="mt-1 block w-full rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-accent"
    />
    </div>
    </div>
    <button
    type="button"
    className="w-full rounded-full bg-accent py-3 text-sm font-bold text-accent-foreground transition-transform hover:scale-[1.02]"
    >
    Calculate EMI
    </button>
    <div className="rounded-xl bg-primary-foreground/10 p-4 text-center">
    <p className="text-xs text-primary-foreground/60">Estimated Monthly Payment</p>
    <p className="mt-1 font-heading text-2xl font-bold">PKR 42,500</p>
    </div>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function TestimonialsSection() {
  const reviews = [
    {
      name: "Ahmad Raza",
      role: "Suzuki Swift Owner",
      text: "The team at Suzuki Potohar Motors made buying my first car incredibly easy. Great pricing, transparent process, and the after-sales service is top-notch.",
      rating: 5,
    },
    {
      name: "Fatima Khan",
      role: "Suzuki Alto Owner",
      text: "I was impressed by how professional and helpful the staff was. They walked me through financing options and I drove home my Alto the same day!",
      rating: 5,
    },
    {
      name: "Usman Tariq",
      role: "Suzuki Wagon R Owner",
      text: "Genuine parts, certified mechanics, and honest pricing. I only trust Suzuki Potohar Motors for my car's maintenance. Highly recommended!",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="text-center">
    <span className="text-xs font-bold uppercase tracking-widest text-primary">
    Testimonials
    </span>
    <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">
    What Our Customers Say
    </h2>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
    {reviews.map((r) => (
      <div
      key={r.name}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
      <div className="flex gap-1">
      {Array.from({ length: r.rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
      ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
      <div className="mt-6 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">
      {r.name.charAt(0)}
      </div>
      <div>
      <p className="text-sm font-bold text-foreground">{r.name}</p>
      <p className="text-xs text-muted-foreground">{r.role}</p>
      </div>
      </div>
      </div>
    ))}
    </div>
    </div>
    </section>
  );
}

/* ─── Contact ─── */
function ContactSection() {
  return (
    <section id="contact" className="bg-secondary/30 py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="grid gap-12 lg:grid-cols-2">
    <div>
    <span className="text-xs font-bold uppercase tracking-widest text-primary">
    Get in Touch
    </span>
    <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">
    Visit or Contact Us
    </h2>
    <p className="mt-4 max-w-md text-muted-foreground">
    Have questions or ready to book a test drive? Reach out to our friendly team — we're
    here to help.
    </p>

    <div className="mt-8 space-y-5">
    <div className="flex items-start gap-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
    <MapPin className="h-5 w-5" />
    </div>
    <div>
    <p className="font-heading text-sm font-bold text-foreground">Showroom</p>
    <p className="mt-0.5 text-sm text-muted-foreground">
    Main GT Road, Near Pindi Board, Rawalpindi, Pakistan
    </p>
    </div>
    </div>
    <div className="flex items-start gap-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
    <Phone className="h-5 w-5" />
    </div>
    <div>
    <p className="font-heading text-sm font-bold text-foreground">Phone</p>
    <p className="mt-0.5 text-sm text-muted-foreground">
    +92 51 123 4567
    </p>
    <p className="text-sm text-muted-foreground">+92 300 123 4567</p>
    </div>
    </div>
    <div className="flex items-start gap-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
    <Mail className="h-5 w-5" />
    </div>
    <div>
    <p className="font-heading text-sm font-bold text-foreground">Email</p>
    <p className="mt-0.5 text-sm text-muted-foreground">
    info@suzukipotoharmotors.com
    </p>
    </div>
    </div>
    <div className="flex items-start gap-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
    <Clock className="h-5 w-5" />
    </div>
    <div>
    <p className="font-heading text-sm font-bold text-foreground">Working Hours</p>
    <p className="mt-0.5 text-sm text-muted-foreground">
    Mon – Sat: 9:00 AM – 7:00 PM
    </p>
    <p className="text-sm text-muted-foreground">Sunday: 11:00 AM – 4:00 PM</p>
    </div>
    </div>
    </div>
    </div>

    <div className="rounded-2xl bg-card p-6 shadow-sm md:p-8">
    <h3 className="font-heading text-lg font-bold text-foreground">Send us a Message</h3>
    <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
    <div className="grid gap-4 sm:grid-cols-2">
    <div>
    <label className="text-xs font-semibold text-foreground">Full Name</label>
    <input
    type="text"
    placeholder="Your name"
    className="mt-1 block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
    />
    </div>
    <div>
    <label className="text-xs font-semibold text-foreground">Phone</label>
    <input
    type="tel"
    placeholder="03XX-XXXXXXX"
    className="mt-1 block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
    />
    </div>
    </div>
    <div>
    <label className="text-xs font-semibold text-foreground">Email</label>
    <input
    type="email"
    placeholder="you@example.com"
    className="mt-1 block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
    />
    </div>
    <div>
    <label className="text-xs font-semibold text-foreground">Interest</label>
    <select className="mt-1 block w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
    <option>New Car Inquiry</option>
    <option>Service Booking</option>
    <option>Financing Question</option>
    <option>Parts & Accessories</option>
    <option>General Inquiry</option>
    </select>
    </div>
    <div>
    <label className="text-xs font-semibold text-foreground">Message</label>
    <textarea
    rows={4}
    placeholder="How can we help you?"
    className="mt-1 block w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
    />
    </div>
    <button
    type="submit"
    className="w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
    >
    Send Message
    </button>
    </form>
    </div>
    </div>
    </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-border bg-foreground py-12 text-background">
    <div className="mx-auto max-w-7xl px-4 md:px-6">
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
    <div className="sm:col-span-2 lg:col-span-1">
    <div className="flex items-center gap-2">
    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
    <Car className="h-5 w-5" />
    </div>
    <span className="font-heading text-lg font-bold">Suzuki Potohar Motors</span>
    </div>
    <p className="mt-3 max-w-xs text-sm leading-relaxed text-background/60">
    Pakistan's trusted authorised Suzuki dealership, delivering excellence in sales,
    service, and genuine parts since 2017.
    </p>
    </div>

    <div>
    <h4 className="font-heading text-sm font-bold">Quick Links</h4>
    <ul className="mt-4 space-y-2">
    {["Models", "Services", "Financing", "Contact"].map((l) => (
      <li key={l}>
      <a
      href={`#${l.toLowerCase()}`}
      className="text-sm text-background/60 transition-colors hover:text-background"
      >
      {l}
      </a>
      </li>
    ))}
    </ul>
    </div>

    <div>
    <h4 className="font-heading text-sm font-bold">Contact</h4>
    <ul className="mt-4 space-y-2 text-sm text-background/60">
    <li>Main GT Road, Rawalpindi</li>
    <li>+92 51 123 4567</li>
    <li>info@suzukipotoharmotors.com</li>
    </ul>
    </div>

    <div>
    <h4 className="font-heading text-sm font-bold">Working Hours</h4>
    <ul className="mt-4 space-y-2 text-sm text-background/60">
    <li>Mon – Sat: 9AM – 7PM</li>
    <li>Sunday: 11AM – 4PM</li>
    </ul>
    </div>
    </div>

    <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
    <p className="text-xs text-background/40">
    © {new Date().getFullYear()} Suzuki Potohar Motors. All rights reserved.
    </p>
    <p className="text-xs text-background/40">Authorised Suzuki Dealer</p>
    </div>
    </div>
    </footer>
  );
}
