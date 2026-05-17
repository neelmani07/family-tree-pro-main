import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch, Search, Users, Sparkles, ScrollText, Compass, Images, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/SectionHeader";
import heroImg from "@/assets/hero-tree.jpg";

const features = [
  { icon: GitBranch, title: "Jamsi Generational View", desc: "Trace Jamsi generations through a clear, interactive lineage tree.", to: "/tree/1" },
  { icon: Users, title: "Family Member Records", desc: "Preserve member photos, biographies, professions and ancestral villages.", to: "/search" },
  { icon: Compass, title: "Branch Explorer", desc: "Expand deep branches only when needed with smooth pan and zoom.", to: "/legend" },
  { icon: Images, title: "Picture Repository", desc: "Preserve old and new family photographs with titles and memories.", to: "/gallery" },
  { icon: Bell, title: "Family Updates", desc: "Read recent announcements and archive notes shared by admins.", to: "/updates" },
];

const PublicHome = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero opacity-95" />
        <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative container py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent border border-accent/30 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Jamsi Lineage Archive
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.05] text-primary-foreground text-balance">
              Jamsi's Lineage Tree.<br />
              One family, many generations.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl text-balance">
              This private archive preserves the Jamsi family lineage with care and clarity -
              a living record of our ancestors, current generation, and those to come.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow">
                <Link to="/tree/1">Explore Tree <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20">
                <Link to="/search"><Search className="mr-2 h-4 w-4" /> Search Members</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20">
                <Link to="/legend">Read Legend</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-primary-foreground hover:bg-background/10">
                <Link to="/admin/login">Admin Login</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20 md:py-28">
        <SectionHeader
          eyebrow="Inside the archive"
          title="A dedicated home for the Jamsi family story"
          description="Built as a private lineage system, not a public multi-family product."
          align="center"
        />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={f.to} className="block h-full group">
                <Card className="h-full p-7 hover:shadow-elegant hover:border-accent/40 transition-all duration-300">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold shadow-soft">
                    <f.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.desc}</p>
                  <span className="mt-5 inline-flex items-center text-sm font-medium text-accent">
                    Open <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="container pb-24">
        <div className="rounded-3xl bg-card border border-border p-10 md:p-14 shadow-soft relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.25em]">
                <ScrollText className="h-4 w-4" /> Explore Jamsi roots
              </div>
              <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-balance">
                Step through Jamsi ancestry - one generation at a time.
              </h3>
            </div>
            <Button asChild size="lg" className="bg-primary text-primary-foreground">
              <Link to="/tree/1">Open the Tree <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default PublicHome;
