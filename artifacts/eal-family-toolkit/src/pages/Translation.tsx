import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { phrases, type Language, type Phrase } from "@/data/content";

const categories: Array<"All" | Phrase["category"]> = ["All", "Reading", "Conversation", "Encouragement", "Homework"];

const categoryColors: Record<Phrase["category"], string> = {
  Reading: "bg-blue-100 text-blue-700 border-blue-200",
  Conversation: "bg-green-100 text-green-700 border-green-200",
  Encouragement: "bg-orange-100 text-orange-700 border-orange-200",
  Homework: "bg-purple-100 text-purple-700 border-purple-200",
};

function PhraseCard({ phrase, language }: { phrase: Phrase; language: Language }) {
  const [copied, setCopied] = useState(false);
  const translation = language === "Chinese" ? phrase.chinese : language === "Korean" ? phrase.korean : phrase.english;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${phrase.english}\n${translation}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div
      data-testid={`card-phrase-${phrase.id}`}
      className="rounded-2xl bg-card border border-card-border p-4 flex flex-col sm:flex-row sm:items-center gap-3 hover:shadow-sm transition-shadow"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColors[phrase.category]}`}>
            {phrase.category}
          </span>
        </div>
        <p className="font-semibold text-foreground leading-snug">{phrase.english}</p>
        {language !== "English" && (
          <p className="text-primary font-semibold mt-1 leading-snug">{translation}</p>
        )}
      </div>
      <button
        data-testid={`btn-copy-${phrase.id}`}
        onClick={handleCopy}
        className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
          copied
            ? "bg-green-100 text-green-700 border-green-200"
            : "bg-muted/50 text-muted-foreground border-muted-border hover:border-primary/40 hover:text-foreground"
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

interface TranslationProps {
  language: Language;
}

export default function Translation({ language }: TranslationProps) {
  const [filter, setFilter] = useState<"All" | Phrase["category"]>("All");

  const filtered = phrases.filter((p) => filter === "All" || p.category === filter);

  const langLabel: Record<Language, string> = {
    English: "English only",
    Chinese: "English + Chinese (中文)",
    Korean: "English + Korean (한국어)",
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-foreground mb-1">Helpful Parent Phrases</h2>
          <p className="text-sm text-muted-foreground">
            Key phrases to use during reading, homework, and conversation time.
          </p>
        </div>
        <div className="shrink-0 rounded-xl bg-primary/10 border border-primary/20 px-3 py-2 text-sm">
          <span className="text-muted-foreground">Showing: </span>
          <span className="font-bold text-primary">{langLabel[language]}</span>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            data-testid={`filter-category-${cat.toLowerCase()}`}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
              filter === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-card-border hover:border-primary/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {language === "English" && (
        <div className="rounded-xl bg-muted/60 border border-muted-border p-3 text-sm text-muted-foreground">
          Select <strong>Chinese</strong> or <strong>Korean</strong> from the home language selector at the top to see translations alongside each phrase.
        </div>
      )}

      <div className="grid gap-3">
        {filtered.map((phrase) => (
          <PhraseCard key={phrase.id} phrase={phrase} language={language} />
        ))}
      </div>
    </div>
  );
}
