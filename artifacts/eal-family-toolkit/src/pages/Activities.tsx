import { useState } from "react";
import { Search, Clock, Users } from "lucide-react";
import { activities, type Activity } from "@/data/content";

const colorMap: Record<string, { badge: string; icon: string; frame: string }> = {
  orange: {
    badge: "bg-orange-100 text-orange-700 border-orange-200",
    icon: "bg-orange-50 text-orange-500",
    frame: "bg-orange-50 border-orange-200",
  },
  blue: {
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    icon: "bg-blue-50 text-blue-500",
    frame: "bg-blue-50 border-blue-200",
  },
  green: {
    badge: "bg-green-100 text-green-700 border-green-200",
    icon: "bg-green-50 text-green-500",
    frame: "bg-green-50 border-green-200",
  },
  purple: {
    badge: "bg-purple-100 text-purple-700 border-purple-200",
    icon: "bg-purple-50 text-purple-500",
    frame: "bg-purple-50 border-purple-200",
  },
  teal: {
    badge: "bg-teal-100 text-teal-700 border-teal-200",
    icon: "bg-teal-50 text-teal-500",
    frame: "bg-teal-50 border-teal-200",
  },
  rose: {
    badge: "bg-rose-100 text-rose-700 border-rose-200",
    icon: "bg-rose-50 text-rose-500",
    frame: "bg-rose-50 border-rose-200",
  },
};

const skillEmoji: Record<Activity["skill"], string> = {
  Speaking: "🗣️",
  Vocabulary: "📚",
  Conversation: "💬",
  Review: "✅",
  Reading: "📖",
  Listening: "👂",
};

function ActivityCard({ activity }: { activity: Activity }) {
  const colors = colorMap[activity.color] ?? colorMap.orange;

  return (
    <div
      data-testid={`card-activity-${activity.id}`}
      className="rounded-2xl bg-card border border-card-border p-5 flex flex-col hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{skillEmoji[activity.skill]}</span>
            <h3 className="font-bold text-foreground text-lg">{activity.name}</h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {activity.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {activity.age}
            </span>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${colors.badge}`}>
          {activity.skill}
        </span>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{activity.instructions}</p>

      <div className={`rounded-xl border p-3 mb-3 ${colors.frame}`}>
        <p className="text-xs font-bold text-foreground mb-1 uppercase tracking-wide">Sentence frame</p>
        <p className="text-sm text-foreground/80 italic">{activity.sentenceFrame}</p>
      </div>

      <div className="rounded-xl bg-muted/40 border border-muted-border p-3 mt-auto">
        <p className="text-xs font-bold text-foreground mb-1 uppercase tracking-wide">Parent tip</p>
        <p className="text-xs text-muted-foreground">{activity.tip}</p>
      </div>
    </div>
  );
}

export default function Activities() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Activity["skill"]>("All");

  const skills: Array<"All" | Activity["skill"]> = [
    "All", "Speaking", "Vocabulary", "Conversation", "Review", "Reading", "Listening",
  ];

  const filtered = activities.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.skill.toLowerCase().includes(search.toLowerCase()) ||
      a.instructions.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || a.skill === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-foreground mb-1">Activities</h2>
        <p className="text-sm text-muted-foreground">Easy language games and activities for home use.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-testid="input-search-activities"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities..."
            className="w-full rounded-xl border border-input bg-card pl-9 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {skills.map((skill) => (
            <button
              key={skill}
              data-testid={`filter-skill-${skill.toLowerCase()}`}
              onClick={() => setFilter(skill)}
              className={`px-3 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
                filter === skill
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-card-border hover:border-primary/40"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p className="font-semibold">No activities found</p>
          <p className="text-sm mt-1">Try a different search or skill filter</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}
