function SquadSummary({
  myTeam,
  startingEleven,
  captain,
  viceCaptain,
  getPlayerPrice,
  getTeamCost,
  totalBudget,
  getPositionCounts,
  getClubCounts,
  maxPlayersPerTeam,
}) {
  const squadCounts = getPositionCounts(myTeam);
  const startingCounts = getPositionCounts(startingEleven);
  const clubCounts = getClubCounts(myTeam);
  const teamCost = getTeamCost(myTeam);
  const remainingBudget = Number((totalBudget - teamCost).toFixed(1));

  const basePoints = startingEleven.reduce(
    (total, player) => total + Number(player.fantasyPoints || 0),
    0
  );

  const captainBonus = startingEleven.reduce((total, player) => {
    if (player.name === captain) {
      return total + Number(player.fantasyPoints || 0);
    }
    return total;
  }, 0);

  const totalPoints = Number((basePoints + captainBonus).toFixed(1));

  const clubLimitValid = Object.values(clubCounts).every(
    (count) => count <= maxPlayersPerTeam
  );

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
      <div className="mb-5">
        <h2 className="text-3xl font-bold text-white">Squad Summary</h2>
        <p className="mt-1 text-white/65">
          Full squad, starting eleven, budget, and captain overview.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Full Squad</p>
          <h3 className="mt-2 text-3xl font-bold text-white">
            {myTeam.length} / 15
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Starting XI</p>
          <h3 className="mt-2 text-3xl font-bold text-cyan-300">
            {startingEleven.length} / 11
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Budget Used</p>
          <h3 className="mt-2 text-3xl font-bold text-yellow-300">
            {teamCost}
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Budget Remaining</p>
          <h3 className="mt-2 text-3xl font-bold text-green-300">
            {remainingBudget}
          </h3>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Starting Points</p>
          <h3 className="mt-2 text-3xl font-bold text-violet-300">
            {totalPoints}
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Captain</p>
          <h3 className="mt-2 text-lg font-bold text-yellow-300">
            {captain || "Not selected"}
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Vice Captain</p>
          <h3 className="mt-2 text-lg font-bold text-cyan-300">
            {viceCaptain || "Not selected"}
          </h3>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Club Rule</p>
          <h3
            className={`mt-2 text-lg font-bold ${
              clubLimitValid ? "text-green-300" : "text-red-300"
            }`}
          >
            {clubLimitValid ? "Valid" : "Broken"}
          </h3>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Full Squad Positions</p>
          <div className="mt-3 grid grid-cols-4 gap-3 text-sm">
            <div>
              <p className="text-white/45">GK</p>
              <p className="font-semibold text-white">{squadCounts.GK}</p>
            </div>
            <div>
              <p className="text-white/45">DEF</p>
              <p className="font-semibold text-white">{squadCounts.DEF}</p>
            </div>
            <div>
              <p className="text-white/45">MID</p>
              <p className="font-semibold text-white">{squadCounts.MID}</p>
            </div>
            <div>
              <p className="text-white/45">FWD</p>
              <p className="font-semibold text-white">{squadCounts.FWD}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Starting XI Positions</p>
          <div className="mt-3 grid grid-cols-4 gap-3 text-sm">
            <div>
              <p className="text-white/45">GK</p>
              <p className="font-semibold text-white">{startingCounts.GK}</p>
            </div>
            <div>
              <p className="text-white/45">DEF</p>
              <p className="font-semibold text-white">{startingCounts.DEF}</p>
            </div>
            <div>
              <p className="text-white/45">MID</p>
              <p className="font-semibold text-white">{startingCounts.MID}</p>
            </div>
            <div>
              <p className="text-white/45">FWD</p>
              <p className="font-semibold text-white">{startingCounts.FWD}</p>
            </div>
          </div>
        </div>
      </div>

      {myTeam.length > 0 && (
        <div className="mt-6 rounded-2xl bg-[#0d1729] p-4">
          <p className="text-sm text-white/60">Current Squad Value Breakdown</p>
          <div className="mt-3 grid gap-2 text-sm text-white/80">
            {myTeam.map((player, index) => (
              <div
                key={`${player.name}-${index}`}
                className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2"
              >
                <span>
                  {player.name} <span className="text-white/45">({player.team})</span>
                </span>
                <span className="font-semibold text-yellow-300">
                  {getPlayerPrice(player)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SquadSummary;