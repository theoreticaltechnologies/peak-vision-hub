import { Link } from "react-router-dom";
import logo from "@/assets/xtremesight-logo.png";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

const posts = [
  {
    slug: "why-vision-is-80-percent-of-performance",
    title: "Why Vision Is 80% of Athletic Performance",
    excerpt:
      "Static eye charts measure how clearly you read letters across a room. But sport happens at speed — and that's a different game entirely.",
    date: "May 2026",
    readTime: "4 min read",
    tag: "Foundations",
  },
  {
    slug: "training-the-saccades",
    title: "Training the Saccades: Faster Eyes, Faster Decisions",
    excerpt:
      "How light-based reaction boards and saccadic fixator drills shave milliseconds off the chain from sight to action.",
    date: "Coming soon",
    readTime: "5 min read",
    tag: "Drills",
  },
  {
    slug: "concussion-recovery-and-vision",
    title: "Concussion Recovery Starts With the Eyes",
    excerpt:
      "Why so many post-concussion symptoms are vision-rooted — and what return-to-play vision care actually looks like.",
    date: "Coming soon",
    readTime: "6 min read",
    tag: "Recovery",
  },
];

const PlayBetter = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-gradient-y border-b">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="XTREMESIGHT.com Performance Clinic" className="h-9 w-auto" />
          </Link>
          <Button asChild variant="outline" className="border-foreground/20 hover:bg-foreground/5 font-semibold">
            <Link to="/"><ArrowLeft className="w-4 h-4 mr-2" />Back to site</Link>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 backdrop-blur text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-6">
              The Blog
            </div>
            <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.9] tracking-tight">
              Play <span className="text-gradient-primary">Better.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Field notes from the clinic on sports vision, reaction time, and the small visual habits that
              separate good athletes from elite ones.
            </p>
          </div>
        </div>
      </section>

      {/* POSTS */}
      <section className="pb-24 lg:pb-32">
        <div className="container">
          <div className="grid gap-px stroke-accent border-gradient-y border-y">
            {posts.map((p) => (
              <article
                key={p.slug}
                className="group bg-card hover:bg-secondary transition-colors duration-300 p-8 lg:p-10 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-0 h-[2px] stroke-accent shadow-glow group-hover:w-full transition-all duration-500" />
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="text-accent font-semibold">{p.tag}</span>
                    <span className="inline-flex items-center gap-1"><Calendar className="w-3 h-3" />{p.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{p.readTime}</span>
                  </div>
                  <div className="lg:col-span-9">
                    <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight tracking-wide group-hover:text-primary transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{p.excerpt}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground text-center">
            More articles coming soon. Have a topic you want covered? <Link to="/#contact" className="text-primary hover:underline">Get in touch.</Link>
          </p>
        </div>
      </section>

      <footer className="border-gradient-y border-t py-10">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <Link to="/" className="font-display tracking-widest flex items-center gap-3">
            <img src={logo} alt="XTREMESIGHT" className="h-7 w-auto" />
          </Link>
          <div>© {new Date().getFullYear()} XTREMESIGHT Performance. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default PlayBetter;
