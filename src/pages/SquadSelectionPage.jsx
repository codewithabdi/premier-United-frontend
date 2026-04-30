import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import PitchView from "../components/PitchView";
import PlayerSelectionPanel from "../components/PlayerSelectionPanel";
import SquadSummary from "../components/SquadSummary";
import LeaderboardPanel from "../components/LeaderboardPanel";
import BenchPanel from "../components/BenchPanel";

function SavedSquadsPanel({
  savedSquads,
  loadSavedSquad,
  deleteSavedSquad,
  saveCurrentSquad,
}) {
  const [squadName, setSquadName] = useState("");

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white">Saved Squads</h2>
      <p className="mt-2 text-white/65">
        Save different squad ideas and load them anytime.
      </p>

      <div className="mt-5 flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          value={squadName}
          onChange={(e) => setSquadName(e.target.value)}
          placeholder="Enter squad name"
          className="w-full rounded-2xl border border-white/10 bg-[#0d1729] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-cyan-400"
        />
        <button
          onClick={() => {
            saveCurrentSquad(squadName);
            setSquadName("");
          }}
          className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-bold text-black transition hover:scale-[1.02]"
        >
          Save Squad
        </button>
      </div>

      {savedSquads.length === 0 ? (
        <div className="mt-5 rounded-2xl bg-white/5 p-5 text-white/70">
          No saved squads yet.
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {savedSquads.map((squad) => (
            <div
              key={squad.id}
              className="rounded-2xl border border-white/10 bg-[#0d1729] p-4"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{squad.name}</h3>
                  <p className="mt-1 text-sm text-white/60">
                    Formation {squad.formation} • Squad {squad.myTeam.length} •
                    {" "}Starters {squad.startingEleven?.length || 0}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => loadSavedSquad(squad)}
                    className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => deleteSavedSquad(squad.id)}
                    className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SquadListView({
  myTeam,
  startingEleven,
  getPlayerPrice,
  removeFromTeam,
  selectCaptain,
  selectViceCaptain,
  startTransfer,
  toggleStarter,
  captain,
  viceCaptain,
  transferOutPlayer,
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Squad List</h2>
        <p className="mt-1 text-white/65">
          Manage starters, bench, captaincy, and transfers.
        </p>
      </div>

      {myTeam.length === 0 ? (
        <div className="rounded-2xl bg-white/5 p-6 text-white/70">
          No players selected yet.
        </div>
      ) : (
        <div className="space-y-3">
          {myTeam.map((player, index) => {
            const isCaptain = captain === player.name;
            const isViceCaptain = viceCaptain === player.name;
            const isTransferTarget =
              transferOutPlayer &&
              transferOutPlayer.name === player.name &&
              transferOutPlayer.team === player.team;
            const isStarter = startingEleven.some(
              (starter) =>
                starter.name === player.name && starter.team === player.team
            );

            return (
              <div
                key={`${player.name}-${player.team}-${index}`}
                className={`rounded-2xl border p-4 ${
                  isTransferTarget
                    ? "border-yellow-300 bg-yellow-400/10"
                    : "border-white/10 bg-[#0d1729]"
                }`}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{player.name}</h3>
                    <p className="mt-1 text-sm text-white/65">
                      {player.team} • {player.pos}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {isStarter ? (
                        <span className="rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-black">
                          Starter
                        </span>
                      ) : (
                        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
                          Bench
                        </span>
                      )}
                      {isCaptain && (
                        <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                          Captain
                        </span>
                      )}
                      {isViceCaptain && (
                        <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-bold text-black">
                          Vice Captain
                        </span>
                      )}
                      {isTransferTarget && (
                        <span className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-bold text-black">
                          Transfer Out
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-white/45">Price</p>
                      <p className="font-semibold text-yellow-300">
                        {getPlayerPrice(player)}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/45">Fantasy</p>
                      <p className="font-semibold text-cyan-300">
                        {player.fantasyPoints}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/45">Goals / Assists</p>
                      <p className="font-semibold text-white">
                        {player.gls} / {player.ast}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => toggleStarter(player)}
                    className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 md:text-sm"
                  >
                    {isStarter ? "Move to Bench" : "Move to Starting XI"}
                  </button>

                  <button
                    onClick={() => selectCaptain(player.name)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold text-white transition md:text-sm ${
                      isCaptain
                        ? "bg-yellow-500"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    {isCaptain ? "Captain Selected" : "Make Captain"}
                  </button>

                  <button
                    onClick={() => selectViceCaptain(player.name)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold text-white transition md:text-sm ${
                      isViceCaptain
                        ? "bg-cyan-500"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    {isViceCaptain ? "Vice Selected" : "Make Vice Captain"}
                  </button>

                  <button
                    onClick={() => startTransfer(player)}
                    className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-semibold text-black transition hover:bg-yellow-300 md:text-sm"
                  >
                    Transfer Out
                  </button>

                  <button
                    onClick={() => removeFromTeam(player)}
                    className="rounded-full bg-red-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-600 md:text-sm"
                  >
                    Remove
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

function SquadSelectionPage({
  myTeam,
  startingEleven,
  addToTeam,
  removeFromTeam,
  clearTeam,
  autoPickTeam,
  toggleStarter,
  captain,
  viceCaptain,
  selectCaptain,
  selectViceCaptain,
  normalizePosition,
  squadLimits,
  formations,
  formation,
  setFormation,
  maxPlayersPerTeam,
  totalBudget,
  getPlayerPrice,
  getTeamCost,
  getPositionCounts,
  getClubCounts,
  transferOutPlayer,
  startTransfer,
  cancelTransfer,
  savedSquads,
  saveCurrentSquad,
  loadSavedSquad,
  deleteSavedSquad,
  viewMode,
  setViewMode,
}) {
  const { teamName } = useParams();

  const squadCounts = getPositionCounts(myTeam);
  const starterCounts = getPositionCounts(startingEleven);
  const totalCost = getTeamCost(myTeam);
  const formationConfig = formations[formation];

  const benchPlayers = myTeam.filter(
    (player) =>
      !startingEleven.some(
        (starter) => starter.name === player.name && starter.team === player.team
      )
  );

  const validationMessages = useMemo(() => {
    const messages = [];

    if (myTeam.length < 15) {
      messages.push(`You still need ${15 - myTeam.length} more squad player(s).`);
    }

    if (startingEleven.length < 11) {
      messages.push(
        `You still need ${11 - startingEleven.length} more starting player(s).`
      );
    }

    if (squadCounts.GK < 2) {
      messages.push("You need 2 goalkeepers in the full squad.");
    }

    if (squadCounts.DEF < 5) {
      messages.push("You need 5 defenders in the full squad.");
    }

    if (squadCounts.MID < 5) {
      messages.push("You need 5 midfielders in the full squad.");
    }

    if (squadCounts.FWD < 3) {
      messages.push("You need 3 forwards in the full squad.");
    }

    if (starterCounts.GK !== 1) {
      messages.push("Starting XI must have exactly 1 goalkeeper.");
    }

    if (starterCounts.DEF !== formationConfig.DEF) {
      messages.push(`Starting XI needs exactly ${formationConfig.DEF} defenders.`);
    }

    if (starterCounts.MID !== formationConfig.MID) {
      messages.push(`Starting XI needs exactly ${formationConfig.MID} midfielders.`);
    }

    if (starterCounts.FWD !== formationConfig.FWD) {
      messages.push(`Starting XI needs exactly ${formationConfig.FWD} forwards.`);
    }

    if (totalCost > totalBudget) {
      messages.push("Your squad is over budget.");
    }

    const clubCounts = getClubCounts(myTeam);
    const clubViolations = Object.entries(clubCounts).filter(
      ([, count]) => count > maxPlayersPerTeam
    );

    if (clubViolations.length > 0) {
      messages.push("You have too many players from one club.");
    }

    if (startingEleven.length === 11 && !captain) {
      messages.push("Choose a captain from the starting XI.");
    }

    if (startingEleven.length === 11 && !viceCaptain) {
      messages.push("Choose a vice-captain from the starting XI.");
    }

    return messages;
  }, [
    myTeam.length,
    startingEleven.length,
    squadCounts,
    starterCounts,
    formationConfig,
    totalCost,
    totalBudget,
    getClubCounts,
    myTeam,
    maxPlayersPerTeam,
    captain,
    viceCaptain,
  ]);

  const squadComplete = myTeam.length === 15;
  const startersComplete = startingEleven.length === 11;
  const squadStructureValid =
    squadCounts.GK === 2 &&
    squadCounts.DEF === 5 &&
    squadCounts.MID === 5 &&
    squadCounts.FWD === 3;

  const startingFormationValid =
    starterCounts.GK === 1 &&
    starterCounts.DEF === formationConfig.DEF &&
    starterCounts.MID === formationConfig.MID &&
    starterCounts.FWD === formationConfig.FWD;

  const budgetValid = totalCost <= totalBudget;
  const clubCounts = getClubCounts(myTeam);
  const clubLimitValid = Object.values(clubCounts).every(
    (count) => count <= maxPlayersPerTeam
  );
  const leadershipValid = startersComplete ? captain && viceCaptain : true;

  return (
    <div className="min-h-[calc(100vh-88px)] bg-[#07111f] px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,#0b1324_0%,#0f1d33_55%,#172554_100%)] p-8 text-white shadow-xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Fantasy Squad Builder
          </p>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">
            {teamName ? `${teamName} Squad Selection` : "Squad Selection"}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium text-white/70">
            Build a full 15-man squad, choose your starting eleven, manage your
            bench, set captaincy, and compare saved squads.
          </p>
        </div>

        {transferOutPlayer && (
          <div className="mb-6 rounded-2xl border border-yellow-300/20 bg-yellow-400/10 p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
                  Transfer Mode
                </p>
                <p className="mt-1 text-white/80">
                  Replacing <span className="font-semibold">{transferOutPlayer.name}</span>.
                  Choose a new player from the selection panel.
                </p>
              </div>
              <button
                onClick={cancelTransfer}
                className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Cancel Transfer
              </button>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
              <button
                onClick={() => setViewMode("pitch")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  viewMode === "pitch"
                    ? "bg-white text-[#111827]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Pitch View
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  viewMode === "list"
                    ? "bg-white text-[#111827]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                List View
              </button>
            </div>

            <select
              value={formation}
              onChange={(e) => setFormation(e.target.value)}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white outline-none"
            >
              {Object.keys(formations).map((formationOption) => (
                <option key={formationOption} value={formationOption}>
                  Formation {formationOption}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={autoPickTeam}
              className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Auto Pick
            </button>

            <button
              onClick={clearTeam}
              className="rounded-full bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
            >
              Reset Squad
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
          <PlayerSelectionPanel
            myTeam={myTeam}
            startingEleven={startingEleven}
            addToTeam={addToTeam}
            normalizePosition={normalizePosition}
            squadLimits={squadLimits}
            maxPlayersPerTeam={maxPlayersPerTeam}
            totalBudget={totalBudget}
            getPlayerPrice={getPlayerPrice}
            getTeamCost={getTeamCost}
            initialTeamFilter={teamName || ""}
            transferOutPlayer={transferOutPlayer}
          />

          <div className="space-y-6">
            <SquadSummary
              myTeam={myTeam}
              startingEleven={startingEleven}
              captain={captain}
              viceCaptain={viceCaptain}
              getPlayerPrice={getPlayerPrice}
              getTeamCost={getTeamCost}
              totalBudget={totalBudget}
              getPositionCounts={getPositionCounts}
              getClubCounts={getClubCounts}
              maxPlayersPerTeam={maxPlayersPerTeam}
            />

            {viewMode === "pitch" ? (
              <PitchView
                startingEleven={startingEleven}
                normalizePosition={normalizePosition}
                removeFromTeam={removeFromTeam}
                selectCaptain={selectCaptain}
                selectViceCaptain={selectViceCaptain}
                startTransfer={startTransfer}
                captain={captain}
                viceCaptain={viceCaptain}
                formation={formation}
                formations={formations}
                transferOutPlayer={transferOutPlayer}
              />
            ) : (
              <SquadListView
                myTeam={myTeam}
                startingEleven={startingEleven}
                getPlayerPrice={getPlayerPrice}
                removeFromTeam={removeFromTeam}
                selectCaptain={selectCaptain}
                selectViceCaptain={selectViceCaptain}
                startTransfer={startTransfer}
                toggleStarter={toggleStarter}
                captain={captain}
                viceCaptain={viceCaptain}
                transferOutPlayer={transferOutPlayer}
              />
            )}

            <BenchPanel
              benchPlayers={benchPlayers}
              startingEleven={startingEleven}
              toggleStarter={toggleStarter}
              captain={captain}
              viceCaptain={viceCaptain}
            />

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-white">Validation</h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-2xl bg-[#0d1729] p-4">
                  <p className="text-sm text-white/60">Full Squad</p>
                  <p className={`mt-2 font-semibold ${squadComplete ? "text-green-300" : "text-yellow-300"}`}>
                    {squadComplete ? "Complete" : "Incomplete"}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0d1729] p-4">
                  <p className="text-sm text-white/60">Starters</p>
                  <p className={`mt-2 font-semibold ${startersComplete ? "text-green-300" : "text-yellow-300"}`}>
                    {startersComplete ? "Complete" : "Incomplete"}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0d1729] p-4">
                  <p className="text-sm text-white/60">Squad Structure</p>
                  <p className={`mt-2 font-semibold ${squadStructureValid ? "text-green-300" : "text-yellow-300"}`}>
                    {squadStructureValid ? "Valid" : "Invalid"}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0d1729] p-4">
                  <p className="text-sm text-white/60">Formation</p>
                  <p className={`mt-2 font-semibold ${startingFormationValid ? "text-green-300" : "text-yellow-300"}`}>
                    {startingFormationValid ? `Valid for ${formation}` : `Not ready for ${formation}`}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0d1729] p-4">
                  <p className="text-sm text-white/60">Captain & Vice</p>
                  <p className={`mt-2 font-semibold ${leadershipValid ? "text-green-300" : "text-yellow-300"}`}>
                    {leadershipValid ? "Ready" : "Missing"}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#0d1729] p-4">
                <p className="text-sm text-white/60">Budget</p>
                <p className={`mt-2 font-semibold ${budgetValid ? "text-green-300" : "text-yellow-300"}`}>
                  {budgetValid ? "Valid" : "Over Budget"}
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-[#0d1729] p-4">
                <p className="text-sm text-white/60">Club Limit Rule</p>
                <p className={`mt-2 font-semibold ${clubLimitValid ? "text-green-300" : "text-red-300"}`}>
                  {clubLimitValid
                    ? `Valid - max ${maxPlayersPerTeam} per club`
                    : "Invalid - too many players from one club"}
                </p>
              </div>

              <div className="mt-5 rounded-2xl bg-[#0d1729] p-4">
                <p className="text-sm text-white/60">Missing / Fix Needed</p>
                {validationMessages.length === 0 ? (
                  <p className="mt-2 font-semibold text-green-300">
                    Squad is fully valid.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-2 text-sm text-yellow-300">
                    {validationMessages.map((message, index) => (
                      <li key={index}>• {message}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <SavedSquadsPanel
              savedSquads={savedSquads}
              loadSavedSquad={loadSavedSquad}
              deleteSavedSquad={deleteSavedSquad}
              saveCurrentSquad={saveCurrentSquad}
            />

            <LeaderboardPanel
              currentSquadName="Current Squad"
              myTeam={myTeam}
              startingEleven={startingEleven}
              captain={captain}
              savedSquads={savedSquads}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SquadSelectionPage;