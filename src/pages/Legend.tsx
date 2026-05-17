import { BookOpen, Flame, Landmark, Leaf, MapPinned } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/SectionHeader";

const stories = [
  {
    icon: MapPinned,
    title: "The First Courtyard",
    period: "Roots",
    body: "Family elders speak of the first Jamsi courtyard as a place where decisions were never rushed. A neem tree stood nearby, and people gathered there for evening conversations, seasonal planning, and the quiet work of keeping a household together.",
  },
  {
    icon: Flame,
    title: "The Lamp That Stayed Lit",
    period: "Tradition",
    body: "During difficult years, one small lamp was kept burning through festivals and family ceremonies. It became a symbol of continuity: whatever changed outside, the family would keep memory, dignity, and hospitality alive inside the home.",
  },
  {
    icon: Landmark,
    title: "The Journey to New Villages",
    period: "Movement",
    body: "As generations grew, Jamsi descendants carried their names, customs, and stories into new villages and cities. Each move added a branch, but the older bonds remained visible through visits, marriages, letters, and shared rituals.",
  },
  {
    icon: Leaf,
    title: "The Promise to Remember",
    period: "Legacy",
    body: "The lineage is more than names in a tree. It is a promise to remember the people who worked, taught, cared, protected, and quietly shaped the lives that followed them.",
  },
  {
    icon: BookOpen,
    title: "The Archive for Tomorrow",
    period: "Today",
    body: "This archive continues that promise in a new form. Stories, photographs, and updates can now be preserved together so younger generations can understand where they come from and add their own chapters with care.",
  },
];

const Legend = () => (
  <section className="container py-12 md:py-16">
    <SectionHeader
      eyebrow="Stories"
      title="The Legend of Jamsi"
      description="A small collection of family stories, symbols, and remembered beginnings."
    />

    <div className="mt-10 grid gap-5">
      {stories.map((story, index) => (
        <Card key={story.title} className="p-6 md:p-8 shadow-soft">
          <div className="grid gap-5 md:grid-cols-[auto_1fr]">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold shadow-soft">
              <story.icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
                {String(index + 1).padStart(2, "0")} / {story.period}
              </p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold">{story.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{story.body}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </section>
);

export default Legend;
