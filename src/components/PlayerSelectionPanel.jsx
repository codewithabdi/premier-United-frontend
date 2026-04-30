import { useEffect, useMemo, useState } from "react";
import { getPlayers } from "../services/playerService";

function PlayerSelectionPanel({
  myTeam,
  startingEleven,
  addToTeam,
  normalizePosition,
  squadLimits,
  maxPlayersPerTeam,
  totalBudget,
  getPlayerPrice,
  getTeamCost,
  initialTeamFilter = "",
  transferOutPlayer = null,
}) {
  const [players, setPlayers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [teamFilter, setTeamFilter] = useState(initialTeamFilter);
  const [positionFilter, setPositionFilter] = useState("");
  const [sortBy, setSortBy] = useState("fantasy");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setTeamFilter(initialTeamFilter || "");
  }, [initialTeamFilter]);

  useEffect(() => {
    async function loadPlayers() {
      try {
        setLoading(true);
        setError("");
        const data = await getPlayers();
        setPlayers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Could not load players.");
      } finally {
        setLoading(false);
      }
    }

    loadPlayers();
  }, []);

  const teams = useMemo(() => {
    return [...new Set(players.map((player) => player.team).filter(Boolean))].sort();
  }, [players]);

  function isPlayerAdded(player) {
    return myTeam.some(
      (currentPlayer) =>
        currentPlayer.name === player.name && currentPlayer.team === player.team
    );
  }

  function isStarter(player) {
    return startingEleven.some(
      (currentPlayer) =>
        currentPlayer.name === player.name && currentPlayer.team === player.team
    );
  }

  function getPositionCount(pos) {
    return myTeam.filter(
      (player) => normalizePosition(player.pos) === normalizePosition(pos)
    ).length;
  }

  function getClubCount(teamName) {
    return myTeam.filter((player) => player.team === teamName).length;
  }

  function getDisableReason(player) {
    if (isPlayerAdded(player)) return "Added";
    if (myTeam.length >= 15 && !transferOutPlayer) return "Squad Full";

    const normalizedPos = normalizePosition(player.pos);

    if (normalizedPos === "UNKNOWN") return "Unknown Position";

    if (transferOutPlayer) {
      return "";
    }

    if (getPositionCount(player.pos) >= squadLimits[normalizedPos]) {
      return `${normalizedPos} Full`;
    }

    if (getClubCount(player.team) >= maxPlayersPerTeam) {
      return "Club Limit";
    }

    const currentCost = getTeamCost(myTeam);
    const playerPrice = getPlayerPrice(player);

    if (currentCost + playerPrice > totalBudget) {
      return "Over Budget";
    }

    return "";
  }

  const filteredPlayers = useMemo(() => {
    const search = searchTerm.toLowerCase();

    let result = players.filter((player) => {
      const matchesSearch =
        player.name?.toLowerCase().includes(search) ||
        player.team?.toLowerCase().includes(search) ||
        player.pos?.toLowerCase().includes(search);

      const matchesTeam = teamFilter ? player.team === teamFilter : true;

      const matchesPosition = positionFilter
        ? normalizePosition(player.pos) === positionFilter
        : true;

      return matchesSearch && matchesTeam && matchesPosition;
    });

    if (sortBy === "fantasy") {
      result = result.sort(
        (a, b) => Number(b.fantasyPoints || 0) - Number(a.fantasyPoints || 0)
      );
    } else if (sortBy === "price-high") {
      result = result.sort((a, b) => getPlayerPrice(b) - getPlayerPrice(a));
    } else if (sortBy === "price-low") {
      result = result.sort((a, b) => getPlayerPrice(a) - getPlayerPrice(b));
    } else if (sortBy === "name") {
      result = result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    players,
    searchTerm,
    teamFilter,
    positionFilter,
    sortBy,
    normalizePosition,
    getPlayerPrice,
  ]);

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Player Selection
        </h2>
        <p className="mt-1 text-white/65">
          Build a full 15-man squad and choose your starting eleven.
        </p>
      </div>

      {transferOutPlayer && (
        <div className="mb-4 rounded-2xl border border-yellow-300/20 bg-yellow-400/10 p-4">
          <p className="text-sm font-semibold text-yellow-300">Transfer Mode Active</p>
          <p className="mt-1 text-sm text-white/75">
            Pick a replacement for <span className="font-semibold">{transferOutPlayer.name}</span>.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Search by player, team, or position"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#0d1729] px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-cyan-400"
        />

        <div className="grid gap-3 md:grid-cols-3">
          <select
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0d1729] px-4 py-3 text-white outline-none"
          >
            <option value="">All Teams</option>
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0d1729] px-4 py-3 text-white outline-none"
          >
            <option value="">All Positions</option>
            <option value="GK">Goalkeeper</option>
            <option value="DEF">Defender</option>
            <option value="MID">Midfielder</option>
            <option value="FWD">Forward</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-2xl border border-white/10 bg-[#0d1729] px-4 py-3 text-white outline-none"
          >
            <option value="fantasy">Sort by Fantasy Points</option>
            <option value="price-high">Price High to Low</option>
            <option value="price-low">Price Low to High</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-sm font-bold text-[#111827]">
          {filteredPlayers.length} players shown
        </div>
      </div>

      {loading ? (
        <div className="mt-5 rounded-2xl bg-white/5 p-5 text-white/80">
          Loading players...
        </div>
      ) : error ? (
        <div className="mt-5 rounded-2xl bg-red-500/20 p-5 text-white">
          {error}
        </div>
      ) : (
        <div className="mt-5 max-h-[850px] space-y-3 overflow-y-auto pr-1">
          {filteredPlayers.map((player, index) => {
            const disableReason = getDisableReason(player);
            const disabled = disableReason !== "";

            return (
              <div
                key={`${player.name}-${player.team}-${index}`}
                className="rounded-2xl border border-white/10 bg-[#0d1729] p-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{player.name}</h3>
                    <p className="mt-1 text-sm text-white/65">
                      {player.team} • {player.pos}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {isStarter(player) && (
                        <span className="rounded-full bg-cyan-400 px-2 py-1 text-[10px] font-bold text-black">
                          Starter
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

                <div className="mt-4">
                  <button
                    onClick={() => addToTeam(player)}
                    disabled={disabled}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                      disabled
                        ? "cursor-not-allowed bg-gray-500 text-white"
                        : transferOutPlayer
                        ? "bg-yellow-400 text-black hover:scale-[1.02]"
                        : "bg-gradient-to-r from-cyan-400 to-violet-500 text-black hover:scale-[1.02]"
                    }`}
                  >
                    {disabled
                      ? disableReason
                      : transferOutPlayer
                      ? "Use as Replacement"
                      : "Add to Squad"}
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

export default PlayerSelectionPanel;