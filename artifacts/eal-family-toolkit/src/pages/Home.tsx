import { BookOpen, Gamepad2, Languages, Star, Heart, Lightbulb } from "lucide-react";

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const tonight = [
    "Ask your child to name 3 objects in the room in English.",
    "Read one short page together and talk about the picture.",
    'Use the sentence starter: "I see..." or "I think..."',
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/20 border border-primary/20 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-primary fill-primary/30" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Welcome to</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3 leading-tight">
              EAL Family Toolkit
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-prose">
              You do not need to be a fluent English speaker to help your child succeed. The most powerful things you can give are consistency, encouragement, and small daily moments together.
            </p>
          </div>
          <div className="shrink-0">
            <div className="rounded-xl bg-white/70 border border-primary/15 p-4 text-sm text-muted-foreground max-w-xs">
              <p className="font-semibold text-foreground mb-1">Did you know?</p>
              <p>Children with a strong home language foundation learn English faster and perform better at school.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <button
          data-testid="nav-resources"
          onClick={() => onNavigate("Resources")}
          className="group rounded-2xl bg-card border border-card-border p-5 text-left hover:border-primary/40 hover:shadow-md transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BookOpen className="w-5 h-5 text-orange-500" />
          </div>
          <h3 className="font-bold text-foreground mb-1">Resources</h3>
          <p className="text-sm text-muted-foreground">Articles, guides, and tips for supporting English at home.</p>
        </button>

        <button
          data-testid="nav-activities"
          onClick={() => onNavigate("Activities")}
          className="group rounded-2xl bg-card border border-card-border p-5 text-left hover:border-primary/40 hover:shadow-md transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Gamepad2 className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="font-bold text-foreground mb-1">Activities</h3>
          <p className="text-sm text-muted-foreground">Easy speaking and vocabulary games for home use.</p>
        </button>

        <button
          data-testid="nav-translation"
          onClick={() => onNavigate("Translation")}
          className="group rounded-2xl bg-card border border-card-border p-5 text-left hover:border-primary/40 hover:shadow-md transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Languages className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="font-bold text-foreground mb-1">Translation</h3>
          <p className="text-sm text-muted-foreground">Key support phrases in Chinese and Korean.</p>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-card border border-card-border p-5">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 text-primary fill-primary/50" />
            <h3 className="font-bold text-foreground">Try this tonight</h3>
          </div>
          <ul className="space-y-2">
            {tonight.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="shrink-0 w-5 h-5 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center text-xs mt-0.5">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-card border border-card-border p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            <h3 className="font-bold text-foreground">Key principles</h3>
          </div>
          <ul className="space-y-2">
            {[
              "Small daily routines beat long weekly sessions.",
              "Your home language is a strength — use it alongside English.",
              "Encouragement and effort matter more than perfection.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="shrink-0 w-2 h-2 rounded-full bg-primary mt-2" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
