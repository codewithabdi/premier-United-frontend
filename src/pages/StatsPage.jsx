import { useEffect, useMemo, useState } from "react";
import { getPlayers } from "../services/playerService";

function StatCard({ title, value, subtitle, accentClass = "text-cyan-300" }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
      <p className="text-sm uppercase tracking-[0.25em] text-white/50">{title}</p>
      <h3 className={`mt-3 text-4xl font-black ${accentClass}`}>{value}</h3>
      <p className="mt-2 text-white/65">{subtitle}</p>
    </div>
  );
}

function StatsPage() {
  const [players, setPlayers] = useState([]);
  const [activeTab, setActiveTab] = useState("fantasy");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlayers() {
      try {
        setLoading(true);
        setError("");
        const data = await getPlayers();
        setPlayers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Could not load stats.");
      } finally {
        setLoading(false);
      }
    }

    loadPlayers();
  }, []);

  const topFantasy = useMemo(() => {
    return [...players]
      .sort((a, b) => Number(b.fantasyPoints || 0) - Number(a.fantasyPoints || 0))
      .slice(0, 20);
  }, [players]);

  const topScorers = useMemo(() => {
    return [...players]
      .sort((a, b) => Number(b.gls || 0) - Number(a.gls || 0))
      .slice(0, 20);
  }, [players]);

  const topAssists = useMemo(() => {
    return [...players]
      .sort((a, b) => Number(b.ast || 0) - Number(a.ast || 0))
      .slice(0, 20);
  }, [players]);

  const bestXg = useMemo(() => {
    return [...players]
      .sort((a, b) => Number(b.xg || 0) - Number(a.xg || 0))
      .slice(0, 20);
  }, [players]);

  const currentData =
    activeTab === "fantasy"
      ? topFantasy
      : activeTab === "goals"
      ? topScorers
      : activeTab === "assists"
      ? topAssists
      : bestXg;

  const topFantasyPlayer = topFantasy[0];
  const topScorer = topScorers[0];
  const topAssistPlayer = topAssists[0];

  return (
    <div className="min-h-[calc(100vh-88px)] bg-[#07111f] px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,#0b1324_0%,#0f1d33_55%,#172554_100%)] p-8 text-white shadow-xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Fantasy Research Hub
          </p>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Player Statistics</h1>
          <p className="mt-4 max-w-3xl text-lg font-medium text-white/70">
            Study fantasy points, goals, assists, and attacking metrics before
            making your next squad decisions.
          </p>
        </div>

        {!loading && !error && (
          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            <StatCard
              title="Top Fantasy Player"
              value={topFantasyPlayer?.name || "-"}
              subtitle={
                topFantasyPlayer
                  ? `${topFantasyPlayer.team} • ${topFantasyPlayer.fantasyPoints} fantasy points`
                  : "No data"
              }
              accentClass="text-cyan-300"
            />
            <StatCard
              title="Top Scorer"
              value={topScorer?.name || "-"}
              subtitle={
                topScorer ? `${topScorer.team} • ${topScorer.gls} goals` : "No data"
              }
              accentClass="text-yellow-300"
            />
            <StatCard
              title="Top Creator"
              value={topAssistPlayer?.name || "-"}
              subtitle={
                topAssistPlayer
                  ? `${topAssistPlayer.team} • ${topAssistPlayer.ast} assists`
                  : "No data"
              }
              accentClass="text-violet-300"
            />
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveTab("fantasy")}
            className={`rounded-full px-6 py-3 text-sm font-bold transition ${
              activeTab === "fantasy"
                ? "bg-white text-[#111827]"
                : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            Fantasy Points
          </button>

          <button
            onClick={() => setActiveTab("goals")}
            className={`rounded-full px-6 py-3 text-sm font-bold transition ${
              activeTab === "goals"
                ? "bg-white text-[#111827]"
                : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            Goals
          </button>

          <button
            onClick={() => setActiveTab("assists")}
            className={`rounded-full px-6 py-3 text-sm font-bold transition ${
              activeTab === "assists"
                ? "bg-white text-[#111827]"
                : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            Assists
          </button>

          <button
            onClick={() => setActiveTab("xg")}
            className={`rounded-full px-6 py-3 text-sm font-bold transition ${
              activeTab === "xg"
                ? "bg-white text-[#111827]"
                : "border border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            xG
          </button>
        </div>

        {loading ? (
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-lg text-white/80 shadow-xl backdrop-blur-sm">
            Loading stats...
          </div>
        ) : error ? (
          <div className="rounded-[28px] border border-red-300/20 bg-red-500/15 p-6 text-lg text-white shadow-xl">
            {error}
          </div>
        ) : (
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] border-collapse text-left text-sm text-white">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-[0.2em] text-white/55">
                    <th className="px-4 py-4">Rank</th>
                    <th className="px-4 py-4">Player</th>
                    <th className="px-4 py-4">Team</th>
                    <th className="px-4 py-4">Position</th>
                    <th className="px-4 py-4">Matches</th>
                    <th className="px-4 py-4">
                      {activeTab === "fantasy"
                        ? "Fantasy"
                        : activeTab === "goals"
                        ? "Goals"
                        : activeTab === "assists"
                        ? "Assists"
                        : "xG"}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {currentData.map((player, index) => (
                    <tr
                      key={`${player.name}-${index}`}
                      className="border-b border-white/6 transition hover:bg-white/5"
                    >
                      <td className="px-4 py-4 font-semibold text-cyan-300">
                        #{index + 1}
                      </td>
                      <td className="px-4 py-4 font-semibold text-white">
                        {player.name}
                      </td>
                      <td className="px-4 py-4 text-white/75">{player.team}</td>
                      <td className="px-4 py-4 text-white/75">{player.pos}</td>
                      <td className="px-4 py-4 text-white/75">{player.mp}</td>
                      <td className="px-4 py-4 font-bold text-yellow-300">
                        {activeTab === "fantasy"
                          ? player.fantasyPoints
                          : activeTab === "goals"
                          ? player.gls
                          : activeTab === "assists"
                          ? player.ast
                          : player.xg}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatsPage;