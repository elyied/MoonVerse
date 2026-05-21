import { useState } from "react";
import { Sparkles, Calendar, BookOpen, Trash2, Cpu, Brain, Flame, RefreshCw } from "lucide-react";
import { MoodLog, AIInsights, DominantMood } from "../types";

interface MoodUniverseProps {
  logs: MoodLog[];
  onDeleteLog: (id: string) => void;
  onRefreshAI: () => Promise<void>;
  aiInsights: AIInsights | null;
  aiLoading: boolean;
}

export default function MoodUniverse({
  logs,
  onDeleteLog,
  onRefreshAI,
  aiInsights,
  aiLoading,
}: MoodUniverseProps) {
  const [selectedLogId, setSelectedLogId] = useState<string | null>(logs[0]?.id || null);

  // Map mood types to their corresponding sky star styling
  const getMoodStarStyle = (mood: DominantMood) => {
    switch (mood) {
      case DominantMood.REFLECTIVE:
        return { bg: "bg-indigo-500", glow: "shadow-indigo-500/40", text: "text-indigo-400" };
      case DominantMood.ENERGISED:
        return { bg: "bg-emerald-500", glow: "shadow-emerald-500/40", text: "text-emerald-400" };
      case DominantMood.FOCUSED:
        return { bg: "bg-amber-600", glow: "shadow-amber-600/40", text: "text-amber-500" };
      case DominantMood.JOYFUL:
        return { bg: "bg-yellow-400", glow: "shadow-yellow-400/45", text: "text-yellow-400" };
      case DominantMood.ANXIOUS:
        return { bg: "bg-orange-500", glow: "shadow-orange-500/40", text: "text-orange-400" };
      case DominantMood.SAD:
        return { bg: "bg-red-700", glow: "shadow-red-700/40", text: "text-red-400" };
      case DominantMood.PEACEFUL:
        return { bg: "bg-teal-400", glow: "shadow-teal-400/40", text: "text-teal-300" };
      default:
        return { bg: "bg-indigo-400", glow: "shadow-indigo-400/45", text: "text-indigo-300" };
    }
  };

  const selectedLog = logs.find((l) => l.id === selectedLogId) || logs[0];

  return (
    <div id="mood-universe-container" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* 30-Day Constellation Grid Map */}
      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-display font-medium text-lg text-slate-100">Constellation Sky</h3>
              <p className="text-xs text-slate-400">Past days are rendered as stars in your personal emotional coordinates.</p>
            </div>
            <div className="text-[10px] font-mono text-slate-400 bg-slate-800/50 px-2 py-1 rounded border border-slate-700/30">
              {logs.length} logged vectors
            </div>
          </div>

          <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-900 relative min-h-[290px] flex items-center justify-center overflow-hidden my-4">
            {/* Ambient Starry Background Matrix */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-teal-600/10 blur-3xl pointer-events-none" />

            {logs.length === 0 ? (
              <div className="text-center relative z-10 max-w-sm">
                <p className="text-sm text-slate-400 italic">"The night sky is currently pitch and dark. Establish your first log coordinates to spawn a solar emotional star."</p>
              </div>
            ) : (
              <div className="relative z-10 flex flex-wrap gap-4 items-center justify-center max-w-lg">
                {logs.map((log) => {
                  const styles = getMoodStarStyle(log.dominantMood);
                  const isCurrent = log.id === selectedLog?.id;
                  
                  // Calculate raw average intensity
                  const intensityAvg = (log.joy + log.energy + log.focus + log.social) / 4;
                  // Map intensity into star diameter sizes from 16px to 38px
                  const diameter = Math.min(38, Math.max(16, Math.floor(intensityAvg * 0.38)));

                  return (
                    <button
                      key={log.id}
                      id={`star-btn-${log.id}`}
                      onClick={() => setSelectedLogId(log.id)}
                      className={`relative rounded-full cursor-pointer flex items-center justify-center transition-all ${styles.bg} ${styles.glow} shadow-lg hover:scale-125 hover:z-20 ${
                        isCurrent ? "ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-125 z-10" : "scale-100"
                      }`}
                      style={{
                        width: `${diameter}px`,
                        height: `${diameter}px`,
                      }}
                      title={`${log.date} — Overall average ${Math.round(intensityAvg)}%`}
                    >
                      {/* Inner flare or text */}
                      <span className="text-[11px] select-none pointer-events-none">{log.weatherEmoji}</span>
                      
                      {/* Pulse halo for active selections */}
                      {isCurrent && (
                        <span className="absolute -inset-1.5 rounded-full border border-white/20 animate-ping pointer-events-none" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          
          <div className="text-[10px] text-slate-500 font-mono text-center flex items-center justify-center gap-2">
            <span>● Size represents emotional intensity</span>
            <span>·</span>
            <span>● Ring represents active celestial log</span>
          </div>
        </div>

        {/* AI Insight Section */}
        <div className="mt-6 border-t border-slate-800/80 pt-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-md bg-indigo-500/15 flex items-center justify-center text-indigo-400 border border-indigo-500/10">
                <Cpu className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-display font-medium text-xs text-slate-300 uppercase tracking-widest">AI Insights Engine</h4>
            </div>
            <button
              id="get-ai-analysis"
              onClick={onRefreshAI}
              disabled={aiLoading}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 bg-indigo-950/40 px-3 py-1 rounded-md border border-indigo-900/40 font-medium"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? "animate-spin" : ""}`} />
              {aiLoading ? "Reading Galaxy..." : "Recalculate AI Insights"}
            </button>
          </div>

          <div className="bg-slate-950/50 rounded-xl p-4 border border-violet-950/30">
            {aiInsights ? (
              <div className="space-y-3.5">
                <div>
                  <div className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase mb-1">Celestial Synthesis:</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{aiInsights.insight}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-900">
                  <div className="bg-slate-900/40 border border-slate-800/50 p-2.5 rounded-lg">
                    <div className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Weekday Acceleration:</div>
                    <p className="text-[11px] text-slate-300 font-medium mt-1 leading-normal">{aiInsights.tuesdayStat}</p>
                  </div>
                  <div className="bg-slate-900/40 border border-slate-800/50 p-2.5 rounded-lg">
                    <div className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Periodicity Marker:</div>
                    <p className="text-[11px] text-slate-300 font-medium mt-1 leading-normal">{aiInsights.periodStat}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-2">
                <p className="text-xs text-slate-400 leading-normal italic">
                  "No historical insight models loaded in this quadrant. Click 'Recalculate AI Insights' to generate full pattern analyses."
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Chronicle Details Section */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md flex flex-col justify-between">
        {selectedLog ? (
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-4 border-b border-slate-800/60 pb-3">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span className="font-mono text-xs">{selectedLog.date}</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded ml-auto flex items-center gap-1">
                  🪙 +{selectedLog.stardustAwarded} Stardust
                </span>
              </div>

              {/* Dominant banner */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex items-center justify-between mb-5">
                <div>
                  <div className="text-[10px] text-slate-500 font-mono uppercase">Dominant State</div>
                  <div className="text-md font-display font-medium text-slate-200 mt-1 flex items-center gap-1.5">
                    <span>{getMoodStarStyle(selectedLog.dominantMood).text === "text-indigo-400" ? "🌙" : selectedLog.weatherEmoji}</span>
                    <span className={getMoodStarStyle(selectedLog.dominantMood).text}>{selectedLog.dominantMood}</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getMoodStarStyle(selectedLog.dominantMood).bg} ${getMoodStarStyle(selectedLog.dominantMood).glow} shadow-md`}>
                  {selectedLog.weatherEmoji}
                </div>
              </div>

              {/* Slider readouts */}
              <div className="space-y-3.5 mb-5">
                <h4 className="font-display font-medium text-xs text-slate-300 uppercase tracking-widest">Atmospheric Ratios</h4>
                
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-mono">
                    <span>Joy Rating</span>
                    <span className="text-indigo-400">{selectedLog.joy}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-gradient-to-r from-violet-600 to-indigo-400 transition-all" style={{ width: `${selectedLog.joy}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-mono">
                    <span>Energy Drive</span>
                    <span className="text-emerald-400">{selectedLog.energy}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all" style={{ width: `${selectedLog.energy}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-mono">
                    <span>Focus Density</span>
                    <span className="text-amber-400">{selectedLog.focus}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-gradient-to-r from-amber-600 to-orange-400 transition-all" style={{ width: `${selectedLog.focus}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-mono">
                    <span>Social Outreach</span>
                    <span className="text-rose-400">{selectedLog.social}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div className="h-full bg-gradient-to-r from-rose-600 to-pink-400 transition-all" style={{ width: `${selectedLog.social}%` }} />
                  </div>
                </div>
              </div>

              {/* Journal log */}
              <div className="bg-slate-950/40 border border-slate-905 p-3.5 rounded-xl">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>Log Journal Entry</span>
                </div>
                {selectedLog.journal ? (
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{selectedLog.journal}"
                  </p>
                ) : (
                  <p className="text-xs text-slate-500 leading-normal italic">
                    No optional written coordinates registered with this starlight.
                  </p>
                )}
              </div>
            </div>

            <button
              id={`delete-log-${selectedLog.id}`}
              onClick={() => {
                if (confirm("Are you sure you want to extinguish this star? Stardust accumulated remains active.")) {
                  onDeleteLog(selectedLog.id);
                  setSelectedLogId(null);
                }
              }}
              className="mt-6 w-full bg-slate-950 hover:bg-slate-900 text-rose-500 border border-rose-500/20 hover:border-rose-500/40 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Extinguish Celestial Star</span>
            </button>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xs text-slate-500 italic">Select a coordinate point inside the sky matrix to display specific day metrics.</p>
          </div>
        )}
      </div>

    </div>
  );
}
