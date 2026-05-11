import heroEye from "@/assets/hero-eye.jpg";
import logo from "@/assets/xtremesight-logo.png";
import techFixator from "@/assets/tech-fixator.jpg";
import techSpeed from "@/assets/tech-speed.jpg";
import techRotator from "@/assets/tech-rotator.jpg";
import drFred from "@/assets/dr-fred.jpg";
import drFred480 from "@/assets/dr-fred-480.jpg";
import drFred768 from "@/assets/dr-fred-768.jpg";
import { Button } from "@/components/ui/button";
import { Activity, Brain, Eye, Gauge, Target, Users, Zap, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { useEffect } from "react";
import { observeSections, trackConversion } from "@/lib/analytics";

const trackCta = (label: string, location: string) => () =>
  trackConversion("cta_click", { label, location });
const trackEmail = (location: string) => () =>
  trackConversion("email_click", { location });
const trackOutbound = (url: string, location: string) => () =>
  trackConversion("outbound_click", { url, location });

const services = [
  {
    icon: Eye,
    title: "Visual Performance Evaluations",
    desc: "Establish a complete visual profile and benchmark it against peers competing at the same level in your sport.",
  },
  {
    icon: Target,
    title: "Customized Training Regimens",
    desc: "Individualized visual workouts engineered to attack specific weaknesses in processing and hand-eye coordination.",
  },
  {
    icon: Brain,
    title: "Concussion & Injury Care",
    desc: "Diagnose and rehabilitate vision-related issues stemming from sports injuries and head trauma.",
  },
  {
    icon: Users,
    title: "Professional Consulting",
    desc: "Helping fellow eye care professionals integrate sports vision sub-disciplines into their own practices.",
  },
];

const tech = [
  {
    img: techSpeed,
    title: "Speed Tracks",
    desc: "Emulate the velocity of a fastball or slap shot to sharpen anticipation timing under live-game pressure.",
  },
  {
    img: techFixator,
    title: "Saccadic Fixators",
    desc: "Light-based reaction boards that evaluate and train eye-hand and eye-body coordination.",
  },
  {
    img: techRotator,
    title: "Robot Rotators",
    desc: "Spinning visual targets that lock in dynamic focus while filtering peripheral distractions.",
  },
];

const stats = [
  { value: "80%", label: "of athletic performance is driven by vision" },
  { value: "1:1", label: "individualized training protocols" },
  { value: "All", label: "ages & competitive levels" },
];

const Index = () => {
  useEffect(() => {
    return observeSections(["services", "technology", "about", "contact"]);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-gradient-y border-b">
        <div className="container flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <img src={logo} alt="XTREMESIGHT.com Performance Clinic" className="h-9 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#technology" className="hover:text-primary transition-colors">Technology</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <Button asChild variant="default" className="bg-gradient-primary text-primary-foreground hover:opacity-90 font-semibold tracking-wide shadow-glow">
            <a href="#contact" onClick={trackCta("Book Eval", "nav")}>Book Eval</a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16">
        <img
          src={heroEye}
          alt="Athlete's focused eye tracking a baseball at high speed"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent animate-scan" />

        <div className="container relative z-10 py-24">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 backdrop-blur text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-8">
              <Zap className="w-3 h-3" /> Sports Vision · Victor, NY
            </div>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.9] tracking-tight">
              Train the eyes
              <br />
              that <span className="text-gradient-primary">win the game.</span>
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              XTREMESIGHT Performance specializes in <span className="text-foreground font-medium">dynamic visual acuity</span> — how your eyes
              track, process, and react in the split-second moments that decide every contest. Founded by Dr. Fred.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 font-bold tracking-wide shadow-glow h-12 px-8">
                <a href="#contact" onClick={trackCta("Schedule Evaluation", "hero")}>Schedule Evaluation <ArrowRight className="ml-1 w-4 h-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 border-foreground/20 hover:bg-foreground/5 font-semibold">
                <a href="#technology">Explore the Tech</a>
              </Button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
              {stats.map((s) => (
                <div key={s.label} className="relative pl-4">
                  <span className="absolute left-0 top-0 bottom-0 w-[2px] stroke-accent shadow-glow" />
                  <div className="font-display text-3xl sm:text-4xl text-gradient-primary">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-gradient-y bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial" />
        <div className="container py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-4">Beyond the Eye Chart</div>
              <h2 className="font-display text-4xl sm:text-5xl uppercase leading-tight">
                Static vision doesn't win <br /> moving battles.
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Traditional optometry stops at how clearly you read a stationary line of letters. We pick up where it ends — analyzing how
              your eyes track moving objects, process spatial information, and trigger your body's response under pressure.
              The difference shows up in milliseconds. And milliseconds win games.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 lg:py-32">
        <div className="container">
          <div className="max-w-2xl mb-16">
            <div className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-4">What we do</div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-tight">Our Services</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-px stroke-accent">
            {services.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group bg-card p-8 lg:p-12 hover:bg-secondary transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-0 h-[2px] stroke-accent shadow-glow group-hover:w-full transition-all duration-500" />
                <Icon className="w-10 h-10 text-primary mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-2xl uppercase tracking-wide mb-3">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="technology" className="py-24 lg:py-32 bg-card border-gradient-y relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container relative">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">
              <Activity className="w-3 h-3" /> Cutting-edge equipment
            </div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-tight">
              Specialized <span className="text-gradient-primary">Technology</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Reflex. Depth. Processing speed. Each tool is a measurable training stimulus.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {tech.map(({ img, title, desc }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-sm border border-border bg-background hover:border-glow transition-all duration-500 shadow-elevated"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img}
                    alt={title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl uppercase tracking-wide mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ABOUT / FOUNDER */}
      <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="container relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Photo */}
            <div className="lg:col-span-5">
              <figure className="relative max-w-md mx-auto lg:mx-0">
                <div className="absolute -inset-3 bg-gradient-primary opacity-30 blur-2xl rounded-full" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-sm border border-glow shadow-elevated">
                  <img
                    src={drFred768}
                    srcSet={`${drFred480} 480w, ${drFred768} 768w, ${drFred} 1200w`}
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 90vw"
                    alt="Portrait of Dr. Fred, a doctor of optometry and sports vision specialist, founder of XTREMESIGHT Performance, in a white lab coat smiling at the camera."
                    loading="lazy"
                    decoding="async"
                    width={832}
                    height={1024}
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background via-background/70 to-transparent">
                    <div className="font-display text-2xl uppercase tracking-wide">Dr. Fred</div>
                    <div className="text-xs uppercase tracking-[0.25em] text-accent">Founder · Doctor of Optometry</div>
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Bio */}
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-4">Meet the Founder</div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]">
                The man behind <span className="text-gradient-primary">the lens.</span>
              </h2>
              <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                Known to athletes simply as <span className="text-foreground font-medium">Dr. Fred</span>, the founder of XTREMESIGHT
                Performance has spent his career proving that the eyes are the first muscle every athlete should train.
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                His mission: bridge the gap between traditional optometry and athletic performance science — bringing elite-level
                sports vision training to athletes of every age and skill level.
              </p>

              {/* Credentials */}
              <div className="mt-8 grid sm:grid-cols-2 gap-3">
                {[
                  "Doctor of Optometry (O.D.)",
                  "Sports Vision Specialist",
                  "Concussion & Vision Rehab",
                  "Consultant to Eye Care Pros",
                ].map((c) => (
                  <div key={c} className="flex items-start gap-3 border border-border bg-card/60 backdrop-blur p-4 rounded-sm">
                    <span className="mt-1 w-2 h-2 rounded-full bg-accent shadow-accent-glow shrink-0" />
                    <span className="text-sm font-medium">{c}</span>
                  </div>
                ))}
              </div>

              {/* Audience pillars */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px stroke-accent">
                {[
                  { k: "Youth", v: "Visual fundamentals" },
                  { k: "Collegiate", v: "Next-level prep" },
                  { k: "Pro", v: "Marginal gains" },
                  { k: "Recovery", v: "Return-to-play" },
                ].map((b) => (
                  <div key={b.k} className="bg-card p-4">
                    <div className="font-display text-sm uppercase text-primary tracking-wider">{b.k}</div>
                    <div className="text-xs text-muted-foreground mt-1">{b.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative py-24 lg:py-32 overflow-hidden border-gradient-y border-t">
        <div className="absolute inset-0 bg-gradient-radial" />
        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95]">
              Ready to see <span className="text-gradient-primary">faster?</span>
            </h2>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Book a Visual Performance Evaluation and discover where your edge lives — and how much sharper it can get.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 h-14 px-10 font-bold tracking-wide shadow-glow">
                <a href="mailto:info@xtremesight.com" onClick={trackEmail("contact_cta")}>Schedule Now <ArrowRight className="ml-2 w-4 h-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-10 border-foreground/20 hover:bg-foreground/5 font-semibold">
                <a href="https://xtremesight.com" target="_blank" rel="noreferrer" onClick={trackOutbound("https://xtremesight.com", "contact_cta")}>Visit xtremesight.com</a>
              </Button>
            </div>

            <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left">
              <div className="border border-border bg-card p-6 rounded-sm">
                <MapPin className="w-5 h-5 text-primary mb-3" />
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Location</div>
                <div className="font-medium">Victor, New York</div>
              </div>
              <div className="border border-border bg-card p-6 rounded-sm">
                <Mail className="w-5 h-5 text-primary mb-3" />
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Email</div>
                <a href="mailto:info@xtremesight.com" onClick={trackEmail("contact_card")} className="font-medium hover:text-primary transition-colors">info@xtremesight.com</a>
              </div>
              <div className="border border-border bg-card p-6 rounded-sm">
                <Phone className="w-5 h-5 text-primary mb-3" />
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Web</div>
                <a href="https://xtremesight.com" onClick={trackOutbound("https://xtremesight.com", "contact_card")} className="font-medium hover:text-primary transition-colors">xtremesight.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-gradient-y border-t py-10">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="font-display tracking-widest flex items-center gap-3">
            <img src={logo} alt="XTREMESIGHT" className="h-7 w-auto" />
          </div>
          <div>© {new Date().getFullYear()} XTREMESIGHT Performance. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
