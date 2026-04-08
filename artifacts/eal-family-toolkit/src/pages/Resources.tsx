import { useState } from "react";
import { Search, FileText, Video, BookOpen, Book } from "lucide-react";
import { resources, type Resource } from "@/data/content";

const colorMap: Record<string, string> = {
  orange: "bg-orange-100 text-orange-700 border-orange-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  green: "bg-green-100 text-green-700 border-green-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
  teal: "bg-teal-100 text-teal-700 border-teal-200",
  rose: "bg-rose-100 text-rose-700 border-rose-200",
};

const iconColorMap: Record<string, string> = {
  orange: "bg-orange-50 text-orange-500",
  blue: "bg-blue-50 text-blue-500",
  green: "bg-green-50 text-green-500",
  purple: "bg-purple-50 text-purple-500",
  teal: "bg-teal-50 text-teal-500",
  rose: "bg-rose-50 text-rose-500",
};

function TypeIcon({ type }: { type: Resource["type"] }) {
  if (type === "Article") return <FileText className="w-4 h-4" />;
  if (type === "Video") return <Video className="w-4 h-4" />;
  if (type === "Tip Sheet") return <BookOpen className="w-4 h-4" />;
  return <Book className="w-4 h-4" />;
}

function ResourceCard({ resource }: { resource: Resource }) {
  const [expanded, setExpanded] = useState(false);
  const colors = colorMap[resource.color] ?? colorMap.orange;
  const iconColors = iconColorMap[resource.color] ?? iconColorMap.orange;

  return (
    <div
      data-testid={`card-resource-${resource.id}`}
      className="rounded-2xl bg-card border border-card-border p-5 flex flex-col hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconColors}`}>
          <TypeIcon type={resource.type} />
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${colors}`}>
            {resource.type}
          </span>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-muted-border">
            {resource.level}
          </span>
        </div>
      </div>

      <h3 className="font-bold text-foreground mb-1.5 leading-snug">{resource.title}</h3>
      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{resource.summary}</p>

      {expanded && (
        <p className="text-sm text-foreground/80 bg-muted/40 rounded-xl p-3 mb-3 leading-relaxed border border-muted-border">
          {resource.content}
        </p>
      )}

      <div className="mt-auto flex flex-wrap gap-1.5">
        {resource.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
            #{tag}
          </span>
        ))}
      </div>

      <button
        data-testid={`btn-expand-${resource.id}`}
        onClick={() => setExpanded(!expanded)}
        className="mt-4 text-sm font-semibold text-primary hover:text-primary/80 transition-colors text-left"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}

export default function Resources() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Resource["type"]>("All");

  const types: Array<"All" | Resource["type"]> = ["All", "Article", "Video", "Tip Sheet", "Guide"];

  const filtered = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.summary.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = filter === "All" || r.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-foreground mb-1">Parent Resources</h2>
        <p className="text-sm text-muted-foreground">Practical guidance for supporting English at home.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-testid="input-search-resources"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resources..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {types.map((type) => (
            <button
              key={type}
              data-testid={`filter-${type.toLowerCase().replace(" ", "-")}`}
              onClick={() => setFilter(type)}
              className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
                filter === type
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-card-border hover:border-primary/40"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p className="font-semibold">No resources found</p>
          <p className="text-sm mt-1">Try a different search or filter</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
