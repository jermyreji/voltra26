export default function Events() {
  const sections = [
    {
      title: "Men’s Team Events",
      events: ["Cricket", "Football", "Handball", "Tug of War"],
    },
    {
      title: "Women’s Team Events",
      events: ["Handball"],
    },
    {
      title: "Men’s Individual Events",
      events: [
        "Badminton – Singles",
        "Badminton – Doubles",
        "Table Tennis – Singles",
        "Table Tennis – Doubles",
        "Carroms – Doubles",
      ],
    },
    {
      title: "Women’s Individual Events",
      events: [
        "Badminton – Singles",
        "Badminton – Doubles",
        "Table Tennis – Singles",
        "Table Tennis – Doubles",
        "Carroms – Doubles",
      ],
    },
    {
      title: "Mixed Events",
      events: ["Badminton", "Table Tennis", "Carroms"],
    },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

      <div className="relative z-10 px-6 py-20 max-w-6xl mx-auto">

        {/* Page Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-20 tracking-widest bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          EVENTS
        </h1>

        {/* Sections */}
        <div className="space-y-16">

          {sections.map((section) => (
            <div
              key={section.title}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-10 text-yellow-400 tracking-tight flex items-center gap-4">
                <span className="w-2 h-10 bg-orange-500 rounded-full" />
                {section.title}
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {section.events.map((event) => (
                  <div
                    key={event}
                    className="p-5 rounded-2xl bg-black/60 border border-white/10 hover:border-yellow-400/50 transition-all duration-300 hover:scale-[1.02] group cursor-default shadow-lg"
                  >
                    <p className="text-xl font-bold text-gray-200 group-hover:text-white transition-colors">
                      {event}
                    </p>
                    <div className="mt-2 text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] group-hover:text-orange-400/70 transition-colors">
                      VOLTRA 2026
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}