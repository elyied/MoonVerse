import { useState } from "react";
import { Compass, Users, MapPin, Eye, Minimize2, Sparkles, Star } from "lucide-react";
import { DominantMood, GalacticNeighbor, CitySentiment } from "../types";

interface MoodMapProps {
  onVisitNeighbor: (neighbor: GalacticNeighbor | null) => void;
  activeVisitedNeighbor: GalacticNeighbor | null;
}

export default function MoodMap({ onVisitNeighbor, activeVisitedNeighbor }: MoodMapProps) {
  const [selectedCityName, setSelectedCityName] = useState("Bhopal");

  const cities: CitySentiment[] = [
    {
      cityName: "Bhopal",
      dominantMood: DominantMood.REFLECTIVE,
      percentage: 67,
      weatherEmoji: "🌙",
      pulseColor: "bg-indigo-500",
      latitude: 23.2599,
      longitude: 77.4126,
    },
    {
      cityName: "Bangalore",
      dominantMood: DominantMood.FOCUSED,
      percentage: 74,
      weatherEmoji: "💻",
      pulseColor: "bg-amber-500",
      latitude: 12.9716,
      longitude: 77.5946,
    },
    {
      cityName: "Mumbai",
      dominantMood: DominantMood.ENERGISED,
      percentage: 58,
      weatherEmoji: "⚡",
      pulseColor: "bg-emerald-500",
      latitude: 19.0760,
      longitude: 72.8777,
    },
    {
      cityName: "Delhi",
      dominantMood: DominantMood.JOYFUL,
      percentage: 62,
      weatherEmoji: "✨",
      pulseColor: "bg-yellow-400",
      latitude: 28.6139,
      longitude: 77.2090,
    },
    {
      cityName: "San Francisco",
      dominantMood: DominantMood.PEACEFUL,
      percentage: 46,
      weatherEmoji: "🧘",
      pulseColor: "bg-teal-400",
      latitude: 37.7749,
      longitude: -122.4194,
    },
  ];

  const neighbors: GalacticNeighbor[] = [
    {
      id: "aria",
      name: "Aria Geller",
      dominantMood: DominantMood.REFLECTIVE,
      avatarEmoji: "🌙",
      planetSkin: "from-indigo-950 via-purple-900 to-indigo-950",
      weatherDesc: "Deep star twilight",
      joy: 60,
      energy: 35,
      focus: 80,
      social: 25,
    },
    {
      id: "leo",
      name: "Leo Rivers",
      dominantMood: DominantMood.ENERGISED,
      avatarEmoji: "⚡",
      planetSkin: "from-teal-950 via-cyan-900 to-emerald-950",
      weatherDesc: "Electric aurora activity",
      joy: 85,
      energy: 95,
      focus: 45,
      social: 75,
    },
    {
      id: "pyro",
      name: "Pyro Sparks",
      dominantMood: DominantMood.FOCUSED,
      avatarEmoji: "🔥",
      planetSkin: "from-stone-900 via-amber-900 to-orange-950",
      weatherDesc: "High thermal sun spots",
      joy: 55,
      energy: 85,
      focus: 90,
      social: 40,
    },
    {
      id: "maya",
      name: "Maya Frost",
      dominantMood: DominantMood.SAD,
      avatarEmoji: "😔",
      planetSkin: "from-slate-900 via-blue-950 to-slate-900",
      weatherDesc: "Steady condensation showers",
      joy: 20,
      energy: 15,
      focus: 60,
      social: 12,
    },
  ];

  const currentCity = cities.find((c) => c.cityName === selectedCityName) || cities[0];

  return (
    <div id="mood-map-main" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Anonymous Regional Mood Map card */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center border border-pink-500/20 text-pink-400">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-medium text-sm text-slate-100">Regional Atmosphere Map</h3>
              <p className="text-[11px] text-slate-400">Anonymous · Live regional averages (opt-in network)</p>
            </div>
          </div>

          {/* Interactive City Selector */}
          <div className="flex flex-wrap gap-1.5 my-4">
            {cities.map((city) => (
              <button
                key={city.cityName}
                id={`city-tab-${city.cityName.toLowerCase().replace(" ", "-")}`}
                onClick={() => setSelectedCityName(city.cityName)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedCityName === city.cityName
                    ? "bg-slate-800 text-slate-200 border border-slate-700 shadow-inner"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent"
                }`}
              >
                {city.cityName}
              </button>
            ))}
          </div>

          {/* Map Vector Visualization */}
          <div className="relative bg-slate-950/80 border border-slate-950 rounded-2xl p-6 min-h-[190px] flex items-center justify-center overflow-hidden">
            {/* Background grid representation */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none animate-pulse" />

            {/* Pulsing interactive nodes */}
            <div className="relative z-10 grid grid-cols-4 gap-4 p-4">
              {[...Array(12)].map((_, i) => {
                const pulseClass = (i + 1) % 3 === 0 ? "scale-90 opacity-60" : "scale-100 opacity-90";
                return (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs bg-slate-900 border border-slate-800 relative ${pulseClass}`}
                  >
                    <span className="text-[10px] select-none pointer-events-none">{currentCity.weatherEmoji}</span>
                    {/* Pulsing ring emitters */}
                    {i === 5 && (
                      <span className={`absolute -inset-2 rounded-full opacity-40 animate-radar-ripple ${currentCity.pulseColor}`} />
                    )}
                    {i === 9 && (
                      <span className={`absolute -inset-1.5 rounded-full opacity-30 animate-ping ${currentCity.pulseColor}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 bg-slate-950/60 border border-slate-900 rounded-xl p-4">
          <div className="flex items-center gap-1 text-[11px] text-indigo-400 uppercase font-mono tracking-wider mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Map coordinates calibrated: {currentCity.cityName}</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans mt-1.5">
            Right now, <span className="text-slate-100 font-bold">{currentCity.percentage}%</span> of tracked inhabitants in <span className="font-bold text-slate-100">{currentCity.cityName}</span> register a <span className="text-indigo-300 font-bold italic">{currentCity.dominantMood}</span> orbit due to ambient cycles.
          </p>
        </div>
      </div>

      {/* Galactic Neighbors / Visits card */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-medium text-sm text-slate-100">Friend Planets Portal</h3>
                <p className="text-[11px] text-slate-400">Visit friend atmospheres & align orbits</p>
              </div>
            </div>
            {activeVisitedNeighbor && (
              <button
                id="btn-close-telescope-top"
                onClick={() => onVisitNeighbor(null)}
                className="text-slate-400 hover:text-slate-200 transition-colors p-1"
                title="Disconnect Telescope Link"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="space-y-3">
            {neighbors.map((neighbor) => {
              const isActive = activeVisitedNeighbor?.id === neighbor.id;
              return (
                <div
                  key={neighbor.id}
                  id={`friend-card-${neighbor.id}`}
                  className={`bg-slate-950/80 border rounded-xl p-3.5 flex items-center justify-between transition-all ${
                    isActive ? "border-indigo-500/80 bg-slate-950" : "border-slate-900 hover:border-slate-800/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {/* Floating planet orb visual */}
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${neighbor.planetSkin} flex items-center justify-center shadow-md shadow-indigo-500/5 border border-slate-800`}>
                        <span className="text-lg select-none">{neighbor.avatarEmoji}</span>
                      </div>
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border border-slate-950 flex items-center justify-center text-[8px] text-white">
                        ●
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-200 leading-tight">{neighbor.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5 font-mono">
                        <span>Mood: {neighbor.dominantMood}</span>
                        <span>·</span>
                        <span>{neighbor.weatherDesc}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    id={`btn-visit-${neighbor.id}`}
                    onClick={() => {
                      if (isActive) {
                        onVisitNeighbor(null);
                      } else {
                        onVisitNeighbor(neighbor);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1 border ${
                      isActive
                        ? "bg-rose-950/40 text-rose-400 border-rose-900/60"
                        : "bg-indigo-500 text-white border-transparent hover:bg-indigo-600"
                    }`}
                  >
                    {isActive ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" />
                        <span>Disconnect</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Telescope</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Telescope Feedback */}
        {activeVisitedNeighbor ? (
          <div className="mt-5 p-4 rounded-xl bg-indigo-950/30 border border-indigo-900/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Telescope: Orbit Synced</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {Math.round((activeVisitedNeighbor.joy + activeVisitedNeighbor.energy + activeVisitedNeighbor.focus) / 3)}% alignment
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300 font-sans mt-1">
                Looking through your telescope lens, <span className="font-semibold text-slate-100">{activeVisitedNeighbor.name}</span>'s planet is currently wrapped in a <span className="italic text-indigo-300 font-semibold">{activeVisitedNeighbor.weatherDesc}</span> climate. You can trigger their generative synth weather pattern inside the active console.
              </p>
            </div>
            <button
              id="disconnect-visited-neighbor"
              onClick={() => onVisitNeighbor(null)}
              className="mt-3.5 bg-indigo-950/80 border border-indigo-900/40 text-indigo-300 py-1.5 rounded-lg text-xs hover:bg-indigo-900 hover:text-indigo-200 transition-all font-medium"
            >
              Close Friend Viewport
            </button>
          </div>
        ) : (
          <div className="mt-5 p-4 rounded-xl bg-slate-950/40 border border-slate-905 flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-xs">
              🔭
            </div>
            <span className="text-xs text-slate-400 leading-normal italic">
              "Sync your telescope tracker with any companion moon above to observe their active atmospheric storm gradients."
            </span>
          </div>
        )}

      </div>

    </div>
  );
}
