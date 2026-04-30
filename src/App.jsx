import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TeamsPage from "./pages/TeamsPage";
import StatsPage from "./pages/StatsPage";
import SquadSelectionPage from "./pages/SquadSelectionPage";
import { getPlayers } from "./services/playerService";

const SQUAD_LIMITS = {
  GK: 2,
  DEF: 5,
  MID: 5,
  FWD: 3,
};

const FORMATIONS = {
  "4-4-2": { DEF: 4, MID: 4, FWD: 2 },
  "4-3-3": { DEF: 4, MID: 3, FWD: 3 },
  "3-4-3": { DEF: 3, MID: 4, FWD: 3 },
  "3-5-2": { DEF: 3, MID: 5, FWD: 2 },
  "4-5-1": { DEF: 4, MID: 5, FWD: 1 },
  "5-3-2": { DEF: 5, MID: 3, FWD: 2 },
  "5-4-1": { DEF: 5, MID: 4, FWD: 1 },
};

const MAX_PLAYERS = 15;
const MAX_PLAYERS_PER_TEAM = 3;
const TOTAL_BUDGET = 120;

function normalizePosition(pos = "") {
  const upperPos = pos.toUpperCase();

  if (upperPos.includes("GK")) return "GK";
  if (upperPos.includes("DF") || upperPos.includes("DEF")) return "DEF";
  if (upperPos.includes("MF") || upperPos.includes("MID")) return "MID";
  if (
    upperPos.includes("FW") ||
    upperPos.includes("ST") ||
    upperPos.includes("ATT")
  ) {
    return "FWD";
  }

  return "UNKNOWN";
}

function getPositionCounts(team) {
  return team.reduce(
    (counts, player) => {
      const normalizedPos = normalizePosition(player.pos);

      if (counts[normalizedPos] !== undefined) {
        counts[normalizedPos] += 1;
      }

      return counts;
    },
    { GK: 0, DEF: 0, MID: 0, FWD: 0 }
  );
}

function getClubCounts(team) {
  return team.reduce((counts, player) => {
    const clubName = player.team || "Unknown";
    counts[clubName] = (counts[clubName] || 0) + 1;
    return counts;
  }, {});
}

function getPlayerPrice(player) {
  const goals = Number(player.gls || 0);
  const assists = Number(player.ast || 0);
  const xg = Number(player.xg || 0);
  const xag = Number(player.xag || 0);
  const minutes = Number(player.min || 0);
  const starts = Number(player.starts || 0);

  const calculatedPrice =
    4 +
    goals * 0.9 +
    assists * 0.7 +
    xg * 0.35 +
    xag * 0.3 +
    starts * 0.08 +
    minutes / 1000;

  return Number(calculatedPrice.toFixed(1));
}

function getTeamCost(team) {
  return Number(
    team.reduce((total, player) => total + getPlayerPrice(player), 0).toFixed(1)
  );
}

function App() {
  const [myTeam, setMyTeam] = useState(() => {
    const savedTeam = localStorage.getItem("myTeam");
    return savedTeam ? JSON.parse(savedTeam) : [];
  });

  const [startingEleven, setStartingEleven] = useState(() => {
    const saved = localStorage.getItem("startingEleven");
    return saved ? JSON.parse(saved) : [];
  });

  const [captain, setCaptain] = useState(() => localStorage.getItem("captain") || "");
  const [viceCaptain, setViceCaptain] = useState(
    () => localStorage.getItem("viceCaptain") || ""
  );
  const [viewMode, setViewMode] = useState(
    () => localStorage.getItem("viewMode") || "pitch"
  );
  const [formation, setFormation] = useState(
    () => localStorage.getItem("formation") || "4-4-2"
  );
  const [savedSquads, setSavedSquads] = useState(() => {
    const saved = localStorage.getItem("savedSquads");
    return saved ? JSON.parse(saved) : [];
  });

  const [transferOutPlayer, setTransferOutPlayer] = useState(null);

  useEffect(() => {
    localStorage.setItem("myTeam", JSON.stringify(myTeam));
  }, [myTeam]);

  useEffect(() => {
    localStorage.setItem("startingEleven", JSON.stringify(startingEleven));
  }, [startingEleven]);

  useEffect(() => {
    localStorage.setItem("captain", captain);
  }, [captain]);

  useEffect(() => {
    localStorage.setItem("viceCaptain", viceCaptain);
  }, [viceCaptain]);

  useEffect(() => {
    localStorage.setItem("viewMode", viewMode);
  }, [viewMode]);

  useEffect(() => {
    localStorage.setItem("formation", formation);
  }, [formation]);

  useEffect(() => {
    localStorage.setItem("savedSquads", JSON.stringify(savedSquads));
  }, [savedSquads]);

  function isSamePlayer(a, b) {
    return a.name === b.name && a.team === b.team;
  }

  function isStarter(player, starters = startingEleven) {
    return starters.some((starter) => isSamePlayer(starter, player));
  }

  function canAddPlayer(player, currentTeam = myTeam) {
    const alreadyAdded = currentTeam.some((currentPlayer) => isSamePlayer(currentPlayer, player));

    if (alreadyAdded) {
      return { allowed: false, reason: "already added" };
    }

    if (currentTeam.length >= MAX_PLAYERS) {
      return { allowed: false, reason: "squad full" };
    }

    const normalizedPos = normalizePosition(player.pos);

    if (normalizedPos === "UNKNOWN") {
      return { allowed: false, reason: "unknown position" };
    }

    const positionCounts = getPositionCounts(currentTeam);

    if (positionCounts[normalizedPos] >= SQUAD_LIMITS[normalizedPos]) {
      return { allowed: false, reason: "position full" };
    }

    const clubCounts = getClubCounts(currentTeam);
    const currentClubCount = clubCounts[player.team] || 0;

    if (currentClubCount >= MAX_PLAYERS_PER_TEAM) {
      return { allowed: false, reason: "club limit" };
    }

    const currentCost = getTeamCost(currentTeam);
    const newPlayerPrice = getPlayerPrice(player);

    if (currentCost + newPlayerPrice > TOTAL_BUDGET) {
      return { allowed: false, reason: "over budget" };
    }

    return { allowed: true };
  }

  function canAddStarter(player, currentStarters = startingEleven, currentFormation = formation) {
    if (!myTeam.some((teamPlayer) => isSamePlayer(teamPlayer, player))) {
      return { allowed: false, reason: "not in squad" };
    }

    if (currentStarters.some((starter) => isSamePlayer(starter, player))) {
      return { allowed: false, reason: "already starter" };
    }

    if (currentStarters.length >= 11) {
      return { allowed: false, reason: "starting full" };
    }

    const formationConfig = FORMATIONS[currentFormation];
    const nextStarters = [...currentStarters, player];
    const counts = getPositionCounts(nextStarters);
    const normalizedPos = normalizePosition(player.pos);

    if (normalizedPos === "GK" && counts.GK > 1) {
      return { allowed: false, reason: "only one goalkeeper" };
    }

    if (normalizedPos === "DEF" && counts.DEF > formationConfig.DEF) {
      return { allowed: false, reason: "defenders full" };
    }

    if (normalizedPos === "MID" && counts.MID > formationConfig.MID) {
      return { allowed: false, reason: "midfielders full" };
    }

    if (normalizedPos === "FWD" && counts.FWD > formationConfig.FWD) {
      return { allowed: false, reason: "forwards full" };
    }

    return { allowed: true };
  }

  function addToTeam(player) {
    if (transferOutPlayer) {
      const teamWithoutOutgoing = myTeam.filter(
        (currentPlayer) => !isSamePlayer(currentPlayer, transferOutPlayer)
      );

      const startersWithoutOutgoing = startingEleven.filter(
        (currentPlayer) => !isSamePlayer(currentPlayer, transferOutPlayer)
      );

      const result = canAddPlayer(player, teamWithoutOutgoing);

      if (!result.allowed) {
        if (result.reason === "already added") {
          alert("This player is already in your squad.");
        } else if (result.reason === "unknown position") {
          alert("This player has an unknown position.");
        } else if (result.reason === "position full") {
          alert("That replacement does not fit the squad rules.");
        } else if (result.reason === "club limit") {
          alert(`You can only select ${MAX_PLAYERS_PER_TEAM} players from that club.`);
        } else if (result.reason === "over budget") {
          alert("That transfer would exceed your budget.");
        } else {
          alert("That transfer could not be completed.");
        }
        return;
      }

      const outgoingWasStarter = isStarter(transferOutPlayer, startingEleven);

      setMyTeam([...teamWithoutOutgoing, player]);

      if (outgoingWasStarter) {
        const starterCheck = canAddStarter(player, startersWithoutOutgoing, formation);
        if (starterCheck.allowed) {
          setStartingEleven([...startersWithoutOutgoing, player]);
        } else {
          setStartingEleven(startersWithoutOutgoing);
        }
      } else {
        setStartingEleven(startersWithoutOutgoing);
      }

      if (captain === transferOutPlayer.name) {
        setCaptain("");
      }

      if (viceCaptain === transferOutPlayer.name) {
        setViceCaptain("");
      }

      setTransferOutPlayer(null);
      return;
    }

    const result = canAddPlayer(player, myTeam);

    if (!result.allowed) {
      if (result.reason === "already added") {
        alert("This player is already in your squad.");
      } else if (result.reason === "squad full") {
        alert("You can only add 15 players to your squad.");
      } else if (result.reason === "unknown position") {
        alert("This player has an unknown position.");
      } else if (result.reason === "position full") {
        alert("You already reached the squad limit for that position.");
      } else if (result.reason === "club limit") {
        alert(`You can only select ${MAX_PLAYERS_PER_TEAM} players from that club.`);
      } else if (result.reason === "over budget") {
        alert("Adding this player would exceed your budget.");
      }
      return;
    }

    setMyTeam((prev) => [...prev, player]);
  }

  function removeFromTeam(playerToRemove) {
    setMyTeam((prev) => prev.filter((player) => !isSamePlayer(player, playerToRemove)));

    setStartingEleven((prev) =>
      prev.filter((player) => !isSamePlayer(player, playerToRemove))
    );

    if (captain === playerToRemove.name) {
      setCaptain("");
    }

    if (viceCaptain === playerToRemove.name) {
      setViceCaptain("");
    }

    if (transferOutPlayer && isSamePlayer(transferOutPlayer, playerToRemove)) {
      setTransferOutPlayer(null);
    }
  }

  function clearTeam() {
    setMyTeam([]);
    setStartingEleven([]);
    setCaptain("");
    setViceCaptain("");
    setTransferOutPlayer(null);
  }

  function selectCaptain(playerName) {
    const isInStarters = startingEleven.some((player) => player.name === playerName);

    if (!isInStarters) {
      alert("Captain must be in the starting eleven.");
      return;
    }

    if (viceCaptain === playerName) {
      setViceCaptain("");
    }

    setCaptain(playerName);
  }

  function selectViceCaptain(playerName) {
    const isInStarters = startingEleven.some((player) => player.name === playerName);

    if (!isInStarters) {
      alert("Vice-captain must be in the starting eleven.");
      return;
    }

    if (captain === playerName) {
      setCaptain("");
    }

    setViceCaptain(playerName);
  }

  function startTransfer(player) {
    setTransferOutPlayer(player);
  }

  function cancelTransfer() {
    setTransferOutPlayer(null);
  }

  function saveCurrentSquad(name) {
    const squadName = name.trim();

    if (!squadName) {
      alert("Please enter a squad name.");
      return;
    }

    if (myTeam.length === 0) {
      alert("You cannot save an empty squad.");
      return;
    }

    const newSavedSquad = {
      id: Date.now(),
      name: squadName,
      myTeam,
      startingEleven,
      captain,
      viceCaptain,
      formation,
      createdAt: new Date().toISOString(),
    };

    setSavedSquads((prev) => [newSavedSquad, ...prev]);
  }

  function loadSavedSquad(savedSquad) {
    setMyTeam(savedSquad.myTeam || []);
    setStartingEleven(savedSquad.startingEleven || []);
    setCaptain(savedSquad.captain || "");
    setViceCaptain(savedSquad.viceCaptain || "");
    setFormation(savedSquad.formation || "4-4-2");
    setTransferOutPlayer(null);
  }

  function deleteSavedSquad(id) {
    setSavedSquads((prev) => prev.filter((squad) => squad.id !== id));
  }

  function autoBuildStarters(fullTeam, currentFormation = "4-4-2") {
    const formationConfig = FORMATIONS[currentFormation];

    const gk = fullTeam
      .filter((player) => normalizePosition(player.pos) === "GK")
      .slice(0, 1);

    const def = fullTeam
      .filter((player) => normalizePosition(player.pos) === "DEF")
      .slice(0, formationConfig.DEF);

    const mid = fullTeam
      .filter((player) => normalizePosition(player.pos) === "MID")
      .slice(0, formationConfig.MID);

    const fwd = fullTeam
      .filter((player) => normalizePosition(player.pos) === "FWD")
      .slice(0, formationConfig.FWD);

    return [...gk, ...def, ...mid, ...fwd];
  }

  async function autoPickTeam() {
    const players = await getPlayers();

    if (!Array.isArray(players) || players.length === 0) {
      alert("Could not load players for auto pick.");
      return;
    }

    const validPlayers = players.filter(
      (player) => normalizePosition(player.pos) !== "UNKNOWN"
    );

    const byPosition = {
      GK: validPlayers
        .filter((player) => normalizePosition(player.pos) === "GK")
        .sort((a, b) => getPlayerPrice(a) - getPlayerPrice(b)),
      DEF: validPlayers
        .filter((player) => normalizePosition(player.pos) === "DEF")
        .sort((a, b) => getPlayerPrice(a) - getPlayerPrice(b)),
      MID: validPlayers
        .filter((player) => normalizePosition(player.pos) === "MID")
        .sort((a, b) => getPlayerPrice(a) - getPlayerPrice(b)),
      FWD: validPlayers
        .filter((player) => normalizePosition(player.pos) === "FWD")
        .sort((a, b) => getPlayerPrice(a) - getPlayerPrice(b)),
    };

    const required = {
      GK: 2,
      DEF: 5,
      MID: 5,
      FWD: 3,
    };

    let generatedTeam = [];

    function tryAddCheapest(positionKey, amountNeeded) {
      const pool = byPosition[positionKey];

      for (const player of pool) {
        if (amountNeeded <= 0) break;

        const result = canAddPlayer(player, generatedTeam);

        if (result.allowed) {
          generatedTeam.push(player);
          amountNeeded -= 1;
        }
      }

      return amountNeeded;
    }

    const gkLeft = tryAddCheapest("GK", required.GK);
    const defLeft = tryAddCheapest("DEF", required.DEF);
    const midLeft = tryAddCheapest("MID", required.MID);
    const fwdLeft = tryAddCheapest("FWD", required.FWD);

    if (
      gkLeft > 0 ||
      defLeft > 0 ||
      midLeft > 0 ||
      fwdLeft > 0 ||
      generatedTeam.length !== 15
    ) {
      alert(
        "Auto Pick could not build a full valid 15-man squad. Your rules and prices are still restrictive."
      );
      return;
    }

    const finalCost = getTeamCost(generatedTeam);

    if (finalCost > TOTAL_BUDGET) {
      alert("Auto Pick could not stay within the budget.");
      return;
    }

    const defaultFormation = "4-4-2";
    const starters = autoBuildStarters(generatedTeam, defaultFormation);

    setMyTeam(generatedTeam);
    setStartingEleven(starters);
    setFormation(defaultFormation);
    setTransferOutPlayer(null);

    const sortedStarters = [...starters].sort(
      (a, b) => Number(b.fantasyPoints || 0) - Number(a.fantasyPoints || 0)
    );

    setCaptain(sortedStarters[0]?.name || "");
    setViceCaptain(sortedStarters[1]?.name || "");
  }

  function toggleStarter(player) {
    const currentlyStarter = isStarter(player, startingEleven);

    if (currentlyStarter) {
      const updatedStarters = startingEleven.filter(
        (starter) => !isSamePlayer(starter, player)
      );

      if (captain === player.name) {
        setCaptain("");
      }

      if (viceCaptain === player.name) {
        setViceCaptain("");
      }

      setStartingEleven(updatedStarters);
      return;
    }

    const result = canAddStarter(player, startingEleven, formation);

    if (!result.allowed) {
      if (result.reason === "starting full") {
        alert("Your starting eleven already has 11 players.");
      } else if (result.reason === "only one goalkeeper") {
        alert("You can only start 1 goalkeeper.");
      } else if (result.reason === "defenders full") {
        alert(`This formation already has enough defenders for ${formation}.`);
      } else if (result.reason === "midfielders full") {
        alert(`This formation already has enough midfielders for ${formation}.`);
      } else if (result.reason === "forwards full") {
        alert(`This formation already has enough forwards for ${formation}.`);
      } else {
        alert("This player cannot be moved into the starting eleven right now.");
      }
      return;
    }

    setStartingEleven((prev) => [...prev, player]);
  }

  function handleFormationChange(newFormation) {
    setFormation(newFormation);

    const rebuiltStarters = autoBuildStarters(startingEleven, newFormation).filter(
      (player) => myTeam.some((teamPlayer) => isSamePlayer(teamPlayer, player))
    );

    setStartingEleven(rebuiltStarters);

    if (!rebuiltStarters.some((player) => player.name === captain)) {
      setCaptain("");
    }

    if (!rebuiltStarters.some((player) => player.name === viceCaptain)) {
      setViceCaptain("");
    }
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#07111f] text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route
            path="/teams/:teamName"
            element={
              <SquadSelectionPage
                myTeam={myTeam}
                startingEleven={startingEleven}
                addToTeam={addToTeam}
                removeFromTeam={removeFromTeam}
                clearTeam={clearTeam}
                autoPickTeam={autoPickTeam}
                toggleStarter={toggleStarter}
                captain={captain}
                viceCaptain={viceCaptain}
                selectCaptain={selectCaptain}
                selectViceCaptain={selectViceCaptain}
                normalizePosition={normalizePosition}
                squadLimits={SQUAD_LIMITS}
                formations={FORMATIONS}
                formation={formation}
                setFormation={handleFormationChange}
                maxPlayersPerTeam={MAX_PLAYERS_PER_TEAM}
                totalBudget={TOTAL_BUDGET}
                getPlayerPrice={getPlayerPrice}
                getTeamCost={getTeamCost}
                getPositionCounts={getPositionCounts}
                getClubCounts={getClubCounts}
                transferOutPlayer={transferOutPlayer}
                startTransfer={startTransfer}
                cancelTransfer={cancelTransfer}
                savedSquads={savedSquads}
                saveCurrentSquad={saveCurrentSquad}
                loadSavedSquad={loadSavedSquad}
                deleteSavedSquad={deleteSavedSquad}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />
            }
          />
          <Route
            path="/squad"
            element={
              <SquadSelectionPage
                myTeam={myTeam}
                startingEleven={startingEleven}
                addToTeam={addToTeam}
                removeFromTeam={removeFromTeam}
                clearTeam={clearTeam}
                autoPickTeam={autoPickTeam}
                toggleStarter={toggleStarter}
                captain={captain}
                viceCaptain={viceCaptain}
                selectCaptain={selectCaptain}
                selectViceCaptain={selectViceCaptain}
                normalizePosition={normalizePosition}
                squadLimits={SQUAD_LIMITS}
                formations={FORMATIONS}
                formation={formation}
                setFormation={handleFormationChange}
                maxPlayersPerTeam={MAX_PLAYERS_PER_TEAM}
                totalBudget={TOTAL_BUDGET}
                getPlayerPrice={getPlayerPrice}
                getTeamCost={getTeamCost}
                getPositionCounts={getPositionCounts}
                getClubCounts={getClubCounts}
                transferOutPlayer={transferOutPlayer}
                startTransfer={startTransfer}
                cancelTransfer={cancelTransfer}
                savedSquads={savedSquads}
                saveCurrentSquad={saveCurrentSquad}
                loadSavedSquad={loadSavedSquad}
                deleteSavedSquad={deleteSavedSquad}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;