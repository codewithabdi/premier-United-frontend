function PitchSlot({
  player,
  onRemove,
  onCaptain,
  onViceCaptain,
  onTransfer,
  isCaptain,
  isViceCaptain,
  transferOutPlayer,
}) {
  const isTransferTarget =
    transferOutPlayer &&
    player &&
    transferOutPlayer.name === player.name &&
    transferOutPlayer.team === player.team;

  return (
    <div
      className={`flex min-h-[120px] flex-col items-center justify-center rounded-2xl border p-3 text-center shadow-md backdrop-blur-sm ${
        isTransferTarget
          ? "border-yellow-300 bg-yellow-400/15"
          : "border-white/15 bg-[#0d1729]/80"
      }`}
    >
      {player ? (
        <>
          <p className="text-sm font-bold text-white">{player.name}</p>
          <p className="mt-1 text-xs text-white/70">{player.team}</p>
          <p className="mt-1 text-xs font-semibold text-cyan-300">{player.pos}</p>

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {isCaptain && (
              <span className="rounded-full bg-yellow-400 px-2 py-1 text-[10px] font-bold text-black">
                Captain
              </span>
            )}
            {isViceCaptain && (
              <span className="rounded-full bg-cyan-400 px-2 py-1 text-[10px] font-bold text-black">
                Vice
              </span>
            )}
            {isTransferTarget && (
              <span className="rounded-full bg-yellow-300 px-2 py-1 text-[10px] font-bold text-black">
                Transfer Out
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => onCaptain(player.name)}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
            >
              C
            </button>
            <button
              onClick={() => onViceCaptain(player.name)}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
            >
              VC
            </button>
            <button
              onClick={() => onTransfer(player)}
              className="rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-semibold text-black transition hover:bg-yellow-300"
            >
              Transfer
            </button>
            <button
              onClick={() => onRemove(player)}
              className="rounded-full bg-red-500 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        </>
      ) : (
        <p className="text-sm font-bold text-white/55">Empty Slot</p>
      )}
    </div>
  );
}

function PitchRow({
  title,
  players,
  slots,
  onRemove,
  onCaptain,
  onViceCaptain,
  onTransfer,
  captain,
  viceCaptain,
  transferOutPlayer,
}) {
  const filledSlots = [...players];

  while (filledSlots.length < slots) {
    filledSlots.push(null);
  }

  const gridClass =
    slots === 1
      ? "mx-auto grid max-w-[220px] grid-cols-1 gap-4"
      : slots === 2
      ? "grid grid-cols-2 gap-4"
      : slots === 3
      ? "grid grid-cols-1 gap-4 md:grid-cols-3"
      : slots === 4
      ? "grid grid-cols-2 gap-4 md:grid-cols-4"
      : "grid grid-cols-2 gap-4 md:grid-cols-5";

  return (
    <div>
      <div className="mb-3 text-center">
        <p className="inline-block rounded-full bg-black/25 px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
          {title}
        </p>
      </div>

      <div className={gridClass}>
        {filledSlots.map((player, index) => (
          <PitchSlot
            key={`${title}-${index}`}
            player={player}
            onRemove={onRemove}
            onCaptain={onCaptain}
            onViceCaptain={onViceCaptain}
            onTransfer={onTransfer}
            isCaptain={player ? captain === player.name : false}
            isViceCaptain={player ? viceCaptain === player.name : false}
            transferOutPlayer={transferOutPlayer}
          />
        ))}
      </div>
    </div>
  );
}

function PitchView({
  startingEleven,
  normalizePosition,
  removeFromTeam,
  selectCaptain,
  selectViceCaptain,
  startTransfer,
  captain,
  viceCaptain,
  formation,
  formations,
  transferOutPlayer,
}) {
  const formationConfig = formations[formation];

  const groupedPlayers = {
    GK: startingEleven
      .filter((player) => normalizePosition(player.pos) === "GK")
      .slice(0, 1),
    DEF: startingEleven
      .filter((player) => normalizePosition(player.pos) === "DEF")
      .slice(0, formationConfig.DEF),
    MID: startingEleven
      .filter((player) => normalizePosition(player.pos) === "MID")
      .slice(0, formationConfig.MID),
    FWD: startingEleven
      .filter((player) => normalizePosition(player.pos) === "FWD")
      .slice(0, formationConfig.FWD),
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">Pitch View</h2>
          <p className="mt-1 text-white/65">
            Current formation: <span className="font-semibold text-cyan-300">{formation}</span>
          </p>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(to_bottom,#1f7a4b,#14532d)] p-5">
        <div className="space-y-8 rounded-[24px] border-4 border-white/20 p-5">
          <PitchRow
            title="Goalkeeper"
            players={groupedPlayers.GK}
            slots={1}
            onRemove={removeFromTeam}
            onCaptain={selectCaptain}
            onViceCaptain={selectViceCaptain}
            onTransfer={startTransfer}
            captain={captain}
            viceCaptain={viceCaptain}
            transferOutPlayer={transferOutPlayer}
          />

          <PitchRow
            title="Defenders"
            players={groupedPlayers.DEF}
            slots={formationConfig.DEF}
            onRemove={removeFromTeam}
            onCaptain={selectCaptain}
            onViceCaptain={selectViceCaptain}
            onTransfer={startTransfer}
            captain={captain}
            viceCaptain={viceCaptain}
            transferOutPlayer={transferOutPlayer}
          />

          <PitchRow
            title="Midfielders"
            players={groupedPlayers.MID}
            slots={formationConfig.MID}
            onRemove={removeFromTeam}
            onCaptain={selectCaptain}
            onViceCaptain={selectViceCaptain}
            onTransfer={startTransfer}
            captain={captain}
            viceCaptain={viceCaptain}
            transferOutPlayer={transferOutPlayer}
          />

          <PitchRow
            title="Forwards"
            players={groupedPlayers.FWD}
            slots={formationConfig.FWD}
            onRemove={removeFromTeam}
            onCaptain={selectCaptain}
            onViceCaptain={selectViceCaptain}
            onTransfer={startTransfer}
            captain={captain}
            viceCaptain={viceCaptain}
            transferOutPlayer={transferOutPlayer}
          />
        </div>
      </div>
    </div>
  );
}

export default PitchView;