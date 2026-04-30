function LeaderboardPanel({
  currentSquadName = "Current Squad",
  myTeam,
  startingEleven,
  captain,
  savedSquads,
}) {
  function getSquadPoints(starters, captainName) {
    const basePoints = starters.reduce(
      (total, player) => total + Number(player.fantasyPoints || 0),
      0
    );

    const captainBonus = starters.reduce((total, player) => {
      if (player.name === captainName) {
        return total + Number(player.fantasyPoints || 0);
      }
      return total;
    }, 0);

    return Number((basePoints + captainBonus).toFixed(1));
  }

  const leaderboardRows = [
    {
      id: "current",
      name: currentSquadName,
      team: myTeam,
      starters: startingEleven,
      captain,
      points: getSquadPoints(startingEleven, captain),
      squadSize: myTeam.length,
      starterSize: startingEleven.length,
      isCurrent: true,
    },
    ...savedSquads.map((squad) => ({
      id: squad.id,
      name: squad.name,
      team: squad.myTeam || [],
      starters: squad.startingEleven || [],
      captain: squad.captain || "",
      points: getSquadPoints(squad.startingEleven || [], squad.captain || ""),
      squadSize: (squad.myTeam || []).length,
      starterSize: (squad.startingEleven || []).length,
      isCurrent: false,
    })),
  ]
    .sort((a, b) => b.points - a.points)
    .map((row, index) => ({
      ...row,
      rank: index + 1,
    }));

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-white">Leaderboard</h2>
        <p className="mt-2 text-white/65">
          Compare your current starting eleven against your saved squad versions.
        </p>
      </div>

      {leaderboardRows.length === 0 ? (
        <div className="rounded-2xl bg-white/5 p-5 text-white/70">
          No squads available yet.
        </div>
      ) : (
        <div className="space-y-3">
          {leaderboardRows.map((row) => (
            <div
              key={row.id}
              className={`rounded-2xl border p-4 ${
                row.isCurrent
                  ? "border-cyan-300/20 bg-cyan-400/10"
                  : "border-white/10 bg-[#0d1729]"
              }`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-black ${
                      row.rank === 1
                        ? "bg-yellow-400 text-black"
                        : row.rank === 2
                        ? "bg-gray-300 text-black"
                        : row.rank === 3
                        ? "bg-orange-400 text-black"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {row.rank}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {row.name}
                      {row.isCurrent && (
                        <span className="ml-2 rounded-full bg-cyan-400 px-2 py-1 text-xs font-bold text-black">
                          Live
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      Full Squad: {row.squadSize} • Starters: {row.starterSize} • Captain: {row.captain || "None"}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-white/45">Starting XI Fantasy Points</p>
                  <p className="text-2xl font-black text-cyan-300">
                    {row.points}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LeaderboardPanel;