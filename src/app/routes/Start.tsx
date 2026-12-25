import { useEffect } from "react";
import { useNavigate } from "react-router";
import getDBfromLocalStorage from "../../utils/GetDatabase";
import AnchorButton from "../../components/ui/button/navButton";
import { GrindLogLogo } from "../../components/widgets/GrindLogLogo";

const FEATURES = [
  {
    title: "Personal Kanban",
    description:
      "Organize tasks, milestones, and study roadmaps in a fast, single-user board.",
    tag: "Board",
  },
  {
    title: "Deep-Work Timer",
    description:
      "Track study hours and log focus sessions directly against your goals.",
    tag: "Focus",
  },
  {
    title: "Habit & Progress Logs",
    description:
      "Build daily consistency with lightweight habit tracking and visual metrics.",
    tag: "Metrics",
  },
];

export default function Start() {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const workspace = getDBfromLocalStorage();
      const projects = workspace?.projects
        ? Object.values(workspace.projects)
        : [];
      if (projects.length > 0) {
        navigate(`/app/${projects[0].id}/board/overview`);
      }
    } catch (error) {
      console.error(error);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col justify-between selection:bg-primary-subtle selection:text-primary-700">
      {/* Top Navbar */}
      <header className="w-full border-b border-border bg-surface/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <GrindLogLogo size={2} />

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-primary-subtle text-primary-700 border border-primary-border">
              <span className="size-1.5 rounded-full bg-primary" />
              Local-First Workspace
            </span>
          </div>
        </div>
      </header>

      {/* Main Hero */}
      <main className="max-w-5xl mx-auto px-6 py-16 sm:py-24 w-full duration-100 ease-in-out ">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border shadow-sm text-xs font-medium text-text-secondary">
            <span>Solo Productivity OS</span>
            <span className="text-text-tertiary">•</span>
            <span className="text-primary font-semibold">v1.0</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-text-primary">
            Manage goals, habits, and{" "}
            <span className="text-primary">study logs</span> in one clean board.
          </h1>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            A lightweight, distraction-free workspace built for individuals.
            Plan tasks on a personal Kanban, track deep-work hours, and measure
            your daily progress without team bloat.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <AnchorButton
              to="/signup"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary hover:bg-primary-hover active:bg-primary-active text-text-inverse font-medium shadow-sm transition-colors"
            >
              Get Started →
            </AnchorButton>

            <span className="text-xs text-text-tertiary">
              No account required • Data saved locally in your browser
            </span>
          </div>
        </div>

        {/* Mini Preview / Feature Grid */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="p-5 rounded-lg bg-surface border border-border shadow-sm hover:border-border-strong transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-surface-secondary text-text-secondary border border-border">
                  {feature.tag}
                </span>
                <h2 className="text-base font-semibold text-text-primary">
                  {feature.title}
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Barra decorativa estilo Kanban / Progresso */}
              <div className="flex items-center gap-1.5 pt-2">
                <div className="h-1.5 flex-1 rounded-full bg-primary" />
                <div className="h-1.5 w-8 rounded-full bg-primary-200" />
                <div className="h-1.5 w-4 rounded-full bg-surface-tertiary" />
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-tertiary">
          <span>GrindLog — Personal Goals & Focus Tracker</span>
          <span>Built with React, TypeScript & Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
