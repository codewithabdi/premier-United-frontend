import { Link } from "react-router-dom";
import { Trophy, Wallet, BarChart3, ArrowRight, ShieldCheck } from "lucide-react";

function FeatureCard({ title, text, icon, buttonText, to }) {
  return (
    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-black shadow-lg">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-base leading-7 text-white/70">{text}</p>

      <Link
        to={to}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:scale-[1.02] hover:bg-cyan-200"
      >
        {buttonText}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

function HomePage() {
  return (
    <div className="min-h-[calc(100vh-88px)] overflow-hidden bg-[#07111f] text-white">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.22),_transparent_35%),linear-gradient(to_bottom,_#0b1324,_#07111f)]" />

        <div className="relative mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-12 px-6 py-20 md:px-10 lg:flex-row lg:items-center lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              Premier United Fantasy
            </p>

            <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">
              Build smarter squads.
              <br />
              Win with style.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
              Premier United is a full-stack fantasy football app where users can
              build a 15-man squad, manage a starting eleven, stay inside budget,
              choose captain and vice-captain, and compare saved squad versions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/squad"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-4 text-base font-bold text-black shadow-lg transition hover:scale-[1.02]"
              >
                Pick Your Squad
              </Link>

              <Link
                to="/stats"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition hover:bg-white/10"
              >
                View Stats
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/50">Squad Size</p>
                <h3 className="mt-2 text-3xl font-black text-cyan-300">15</h3>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/50">Budget</p>
                <h3 className="mt-2 text-3xl font-black text-yellow-300">120.0</h3>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-sm text-white/50">Club Limit</p>
                <h3 className="mt-2 text-3xl font-black text-violet-300">3</h3>
              </div>
            </div>
          </div>

          <div className="w-full max-w-[460px]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
              <div className="rounded-[28px] border border-white/10 bg-[#0d1729] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                      Live Preview
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-white">
                      Squad Builder
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 p-3 text-black">
                    <ShieldCheck size={24} />
                  </div>
                </div>

                <p className="mt-4 text-white/65">
                  Build your team with position limits, club restrictions,
                  pricing rules, saved squads, transfer mode, and captain picks.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-2 flex items-center justify-between text-sm text-white/60">
                      <span>Formation</span>
                      <span className="font-semibold text-cyan-300">4-4-2</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-white/50">Starting XI</p>
                      <h3 className="mt-2 text-2xl font-black text-cyan-300">
                        11
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-white/50">Bench</p>
                      <h3 className="mt-2 text-2xl font-black text-white">4</h3>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/50">Captain</p>
                        <h3 className="mt-2 text-lg font-bold text-yellow-300">
                          Top Fantasy Pick
                        </h3>
                      </div>
                      <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                        C
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/squad"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-cyan-200"
                >
                  Open Builder
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
            Core Features
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
            Built for a real fantasy experience
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/65">
            Your app already includes real squad rules, position structure,
            pricing logic, transfer mode, saved squads, and player research tools.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <FeatureCard
            title="Pick Your Squad"
            text="Choose players using real stats, position limits, budget logic, and club restrictions to build a valid 15-man team."
            icon={<Trophy size={26} />}
            buttonText="Open Squad Builder"
            to="/squad"
          />

          <FeatureCard
            title="Manage Your Budget"
            text="Every player has a calculated price, which makes your team decisions feel strategic and closer to a real fantasy product."
            icon={<Wallet size={26} />}
            buttonText="Start Building"
            to="/squad"
          />

          <FeatureCard
            title="Study Player Data"
            text="Use the stats page to compare fantasy points, goals, assists, and xG before making your next squad move."
            icon={<BarChart3 size={26} />}
            buttonText="Go to Stats"
            to="/stats"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pb-20 md:px-10">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.03] p-8 shadow-xl backdrop-blur-sm">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
            Main Project Focus
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            The squad builder is the heart of Premier United
          </h2>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/70">
            The strongest part of this project is the squad selection experience.
            That page brings together player filtering, pitch view, bench
            management, captain controls, saved squads, transfers, and validation
            rules in one full fantasy workflow.
          </p>

          <Link
            to="/squad"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-4 text-base font-bold text-black transition hover:scale-[1.02]"
          >
            Go to Squad Selection
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;