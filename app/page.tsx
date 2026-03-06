import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const features = [
    {
      title: "Champions",
      desc: "Honor the legends of Voltra '26.",
      link: "/winners/team",
      icon: "🏆",
      color: "from-yellow-400 to-orange-500",
    },
    {
      title: "Points Table",
      desc: "Live standings and team dominance.",
      link: "/points",
      icon: "📊",
      color: "from-blue-400 to-purple-500",
    },
    {
      title: "All Events",
      desc: "Explore every battle on the field.",
      link: "/events",
      icon: "📅",
      color: "from-green-400 to-emerald-500",
    },
    {
      title: "The Squads",
      desc: "Meet the warriors behind the names.",
      link: "/squads",
      icon: "🛡️",
      color: "from-red-400 to-rose-500",
    },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden selection:bg-yellow-400/30">

      {/* Background with Ambient Glow */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpeg"
          alt="Voltra Background"
          fill
          priority
          className="object-cover opacity-40 scale-105 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />

        {/* Animated Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
      </div>

      <main className="relative z-10 pt-32 pb-20 px-6 sm:px-10 max-w-7xl mx-auto">

        {/* Hero Section */}
        <div className="text-center mb-24 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-yellow-500/80 uppercase">HCLTech Sports Day 2026</span>
          </div>

          <h1 className="text-7xl md:text-9xl font-black tracking-tighter">
            <span className="block bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]">
              VOLTRA'26
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-medium leading-relaxed">
            Where sweat meets strategy. Witness the rise of legends in the ultimate arena of competition and sportsmanship.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/events"
              className="px-8 py-4 bg-yellow-400 text-black font-black rounded-2xl hover:bg-yellow-500 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
            >
              EXPLORE EVENTS
            </Link>
            <Link
              href="/winners/team"
              className="px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all"
            >
              VIEW WINNERS
            </Link>
          </div>
        </div>

        {/* Dynamic Highlights / Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.link}
              className="group relative p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl"
            >
              {/* Card Accent Glow */}
              <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-3 text-white group-hover:text-yellow-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-medium leading-relaxed">
                  {feature.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs font-bold tracking-widest text-yellow-500/60 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                  LEARN MORE ➜
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Live Stats Bar */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-8 py-10 border-t border-white/5">
          {[
            { label: "TEAMS", val: "04" },
            { label: "EVENTS", val: "32" },
            { label: "PLAYERS", val: "200+" },
          ].map(stat => (
            <div key={stat.label} className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-white group-hover:text-yellow-400 transition-colors">{stat.val}</div>
              <div className="text-[10px] font-bold tracking-[0.3em] text-gray-500 mt-2 uppercase">{stat.label}</div>
            </div>
          ))}
        </div>

      </main>

      {/* Branded Footer */}
      <footer className="relative z-10 py-10 text-center border-t border-white/5 text-gray-500 text-sm font-medium">
        <p>© 2026 VOLTRA. All Rights Reserved. Designed for HCLTech Sports Day.</p>
      </footer>

    </div>
  );
}