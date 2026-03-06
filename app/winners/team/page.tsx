import Image from "next/image";

export const revalidate = 60;

type Winner = {
  Type: string;
  Gender: string;
  Event: string;
  Position: string;
  Winner: string;
  Team: string;
};

async function getWinners(): Promise<Winner[]> {
  const res = await fetch(
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSZyRvH3UURgOwZhRj8KTymP05AlIRw5bmwwvRrj2XUXjQ1sfnkq0MFAzcY44776VdtJOTFlrd8_0T5/pub?gid=0&single=true&output=csv",
    { next: { revalidate: 60 } }
  );

  const text = await res.text();

  const rows = text
    .trim()
    .split("\n")
    .slice(1)
    .map((row) => row.split(","));

  return rows.map((row) => ({
    Type: row[0],
    Gender: row[1],
    Event: row[2],
    Position: row[3],
    Winner: row[4],
    Team: row[5],
  }));
}

function getMedal(position: string) {
  if (position === "1") return "🥇";
  if (position === "2") return "🥈";
  if (position === "3") return "🥉";
  return `#${position}`;
}

export default async function TeamPage() {
  const data = await getWinners();

  // Include both Team and Mixed
  const teamData = data.filter((item) => {
    const type = item.Type?.toLowerCase().trim();
    return type === "team" || type === "mixed";
  });

  // Group by event
  const grouped = teamData.reduce((acc: any, curr) => {
    if (!acc[curr.Event]) acc[curr.Event] = [];
    acc[curr.Event].push(curr);
    return acc;
  }, {});

  const logoMap: Record<string, string> = {
    falcons: "/logos/falcons.jpeg",
    titans: "/logos/titans.jpeg",
    spartans: "/logos/spartans.jpeg",
    gladiators: "/logos/gladiators.jpeg",
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-yellow-400/30 overflow-hidden">

      {/* Background with Ambient Glow */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Voltra Background"
          fill
          priority
          className="object-cover opacity-20 blur-[4px] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        {/* Animated Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
      </div>

      <main className="relative z-10 px-4 sm:px-6 md:px-10 py-20 max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="text-center mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 backdrop-blur-md mb-4">
            <span className="text-[10px] font-black tracking-[0.3em] text-yellow-500 uppercase">Hall of Fame</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            <span className="block bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]">
              TEAM CHAMPIONS
            </span>
          </h1>
          <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto">
            Celebrating the dominant forces of Voltra '26. Where teamwork forged victory.
          </p>
        </div>

        {Object.entries(grouped).map(([event, winners]: any) => (
          <div key={event} className="mb-24 relative">
            {/* Section Decoration */}
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400/50 to-transparent rounded-full hidden md:block" />

            <div className="flex items-end justify-between mb-10 pl-0 md:pl-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase">
                  {event}
                </h2>
                <div className="h-1.5 w-20 bg-yellow-400 mt-3 rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]" />
              </div>
              <span className="text-[10px] font-bold tracking-[0.4em] text-gray-500 uppercase mb-2">Category: {winners[0]?.Type}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pl-0 md:pl-6">
              {winners
                .sort(
                  (a: Winner, b: Winner) =>
                    Number(a.Position) - Number(b.Position)
                )
                .map((item: Winner, index: number) => {
                  const teamKey = item.Team?.toLowerCase().trim();
                  const logo = logoMap[teamKey] || "/logos/default.png";
                  const isFirst = item.Position === "1";

                  return (
                    <div
                      key={index}
                      className={`group relative ${isFirst
                          ? 'bg-yellow-400/5 border-yellow-400/30'
                          : 'bg-white/5 border-white/10'
                        } backdrop-blur-2xl border rounded-[2.5rem] p-6 sm:p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-yellow-400/10 overflow-hidden`}
                    >
                      {/* Win Glow Effect */}
                      {isFirst && (
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
                      )}

                      <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="relative mb-8">
                          <Image
                            src={logo}
                            alt={item.Team}
                            width={100}
                            height={100}
                            className={`rounded-full border-4 ${isFirst ? 'border-yellow-400 shadow-[0_0_20px_rgba(255,215,0,0.4)]' : 'border-white/10'
                              } group-hover:scale-110 transition-transform duration-500`}
                          />
                          <div className={`absolute -bottom-2 -right-2 ${isFirst ? 'bg-yellow-400 text-black' : 'bg-white/10 text-white'
                            } rounded-full w-10 h-10 flex items-center justify-center font-black text-lg shadow-xl backdrop-blur-md`}>
                            {getMedal(item.Position)}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h3 className={`text-2xl font-black tracking-tight ${isFirst ? 'text-yellow-400' : 'text-white'
                            }`}>
                            {item.Team}
                          </h3>

                          <div className="space-y-1">
                            <p className="text-gray-300 font-bold text-base">
                              {item.Winner}
                            </p>
                            <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-gray-400 tracking-widest uppercase">
                              {item.Gender}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </main>

      {/* Branded Footer */}
      <footer className="relative z-10 py-10 text-center border-t border-white/5 text-gray-500 text-sm font-medium">
        <p>© 2026 VOLTRA. Team Champions Archive.</p>
      </footer>
    </div>
  );
}