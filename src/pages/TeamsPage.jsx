import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const teams = [
  {
    name: "Arsenal",
    logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    color: "#EF0107",
  },
  {
    name: "Aston Villa",
    logo: "https://en.wikipedia.org/wiki/Special:Redirect/file/Aston_Villa_FC_new_crest.svg",
    color: "#95BFE5",
  },
  {
    name: "Bournemouth",
    logo: "https://upload.wikimedia.org/wikipedia/en/e/e5/AFC_Bournemouth_%282013%29.svg",
    color: "#DA291C",
  },
  {
    name: "Brentford",
    logo: "https://upload.wikimedia.org/wikipedia/en/2/2a/Brentford_FC_crest.svg",
    color: "#E30613",
  },
  {
    name: "Brighton",
    logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg",
    color: "#0057B8",
  },
  {
    name: "Burnley",
    logo: "https://upload.wikimedia.org/wikipedia/en/6/6d/Burnley_FC_Logo.svg",
    color: "#6C1D45",
  },
  {
    name: "Chelsea",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    color: "#034694",
  },
  {
    name: "Crystal Palace",
    logo: "https://upload.wikimedia.org/wikipedia/en/a/a2/Crystal_Palace_FC_logo_%282022%29.svg",
    color: "#1B458F",
  },
  {
    name: "Everton",
    logo: "https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg",
    color: "#003399",
  },
  {
    name: "Fulham",
    logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Fulham_FC_%28shield%29.svg",
    color: "#000000",
  },
  {
    name: "Liverpool",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    color: "#C8102E",
  },
  {
    name: "Luton Town",
    logo: "https://upload.wikimedia.org/wikipedia/en/9/9d/Luton_Town_logo.svg",
    color: "#F78F1E",
  },
  {
    name: "Manchester City",
    logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    color: "#6CABDD",
  },
  {
    name: "Manchester United",
    logo: "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg",
    color: "#DA291C",
  },
  {
    name: "Newcastle United",
    logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg",
    color: "#FFFFFF",
  },
  {
    name: "Nottingham Forest",
    logo: "https://upload.wikimedia.org/wikipedia/en/e/e5/Nottingham_Forest_F.C._logo.svg",
    color: "#DD0000",
  },
  {
    name: "Sheffield United",
    logo: "https://en.wikipedia.org/wiki/Special:Redirect/file/Sheffield_United_FC_logo.svg",
    color: "#EE2737",
  },
  {
    name: "Tottenham",
    logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",
    color: "#132257",
  },
  {
    name: "West Ham",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg",
    color: "#7A263A",
  },
  {
    name: "Wolves",
    logo: "https://upload.wikimedia.org/wikipedia/en/f/fc/Wolverhampton_Wanderers.svg",
    color: "#FDB913",
  },
];

function TeamsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTeams = useMemo(() => {
    return teams.filter((team) =>
      team.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-[calc(100vh-88px)] bg-[#07111f] px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,#0b1324_0%,#0f1d33_55%,#172554_100%)] p-8 text-white shadow-xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Premier Clubs
          </p>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Teams</h1>
          <p className="mt-4 max-w-3xl text-lg font-medium text-white/70">
            Click any club to open the squad builder with that team already filtered.
          </p>
        </div>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for a team"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-cyan-400"
          />
        </div>

        {filteredTeams.length === 0 ? (
          <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-10 text-center text-white/80 shadow-xl backdrop-blur-sm">
            No teams found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filteredTeams.map((team) => (
              <Link
                key={team.name}
                to={`/teams/${encodeURIComponent(team.name)}`}
                className="group rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/10"
              >
                <div
                  className="flex h-44 items-center justify-center rounded-[24px] border border-white/10 bg-[#0d1729] transition duration-300"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 35px ${team.color}66`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <img
                    src={team.logo}
                    alt={team.name}
                    className="h-28 w-28 object-contain transition duration-300 group-hover:scale-105 md:h-32 md:w-32"
                  />
                </div>

                <h2 className="mt-5 text-2xl font-bold text-white">{team.name}</h2>
                <p className="mt-2 text-white/60">
                  View players from this club inside the squad builder.
                </p>

                <div className="mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"></div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TeamsPage;