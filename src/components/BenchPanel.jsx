function BenchPanel({
  benchPlayers,
  startingEleven,
  toggleStarter,
  captain,
  viceCaptain,
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white">Bench</h2>
      <p className="mt-2 text-white/65">
        Manage your substitutes. Bench players cannot be captain or vice-captain.
      </p>

      {benchPlayers.length === 0 ? (
        <div className="mt-5 rounded-2xl bg-white/5 p-5 text-white/70">
          No bench players yet.
        </div>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {benchPlayers.map((player, index) => {
            const isStarter = startingEleven.some(
              (starter) =>
                starter.name === player.name && starter.team === player.team
            );

            return (
              <div
                key={`${player.name}-${player.team}-${index}`}
                className="rounded-2xl border border-white/10 bg-[#0d1729] p-4"
              >
                <h3 className="text-lg font-bold text-white">{player.name}</h3>
                <p className="mt-1 text-sm text-white/65">
                  {player.team} • {player.pos}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {captain === player.name && (
                    <span className="rounded-full bg-yellow-400 px-2 py-1 text-[10px] font-bold text-black">
                      Captain
                    </span>
                  )}
                  {viceCaptain === player.name && (
                    <span className="rounded-full bg-cyan-400 px-2 py-1 text-[10px] font-bold text-black">
                      Vice
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => toggleStarter(player)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isStarter
                        ? "bg-white/10 text-white hover:bg-white/20"
                        : "bg-gradient-to-r from-cyan-400 to-violet-500 text-black hover:scale-[1.02]"
                    }`}
                  >
                    {isStarter ? "In Starting XI" : "Move to Starting XI"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default BenchPanel;