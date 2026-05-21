import { useState, useEffect } from "react";
import { Play, Square, Music, Volume2, Sparkles } from "lucide-react";
import { DominantMood, SynthParameters } from "../types";

// Keep active synth states in module level to prevent thread duplicates
let audioCtx: AudioContext | null = null;
let activeSynthNodes: {
  osc: OscillatorNode;
  mod: OscillatorNode;
  modGain: GainNode;
  filter: BiquadFilterNode;
  gain: GainNode;
} | null = null;

interface MoodSoundtrackProps {
  currentMood: {
    dominantMood: DominantMood;
    joy: number;
    energy: number;
    focus: number;
    social: number;
  };
}

export default function MoodSoundtrack({ currentMood }: MoodSoundtrackProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [synthConfig, setSynthConfig] = useState<SynthParameters | null>(null);
  const [synthLoading, setSynthLoading] = useState(false);
  const [audioStatus, setAudioStatus] = useState("Calibrated & ready for playback.");
  const [waveRing, setWaveRing] = useState<number[]>([]);

  // Periodical waveform movement for aesthetics while music streams
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setWaveRing((prev) => {
          const next = [...prev, Math.random() * 100];
          if (next.length > 12) next.shift();
          return next;
        });
      }, 150);
    } else {
      setWaveRing([]);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Clean up audio on unmount safely
  useEffect(() => {
    return () => {
      silenceSynthesizer();
    };
  }, []);

  const silenceSynthesizer = () => {
    if (activeSynthNodes) {
      try {
        activeSynthNodes.osc.stop();
        activeSynthNodes.mod.stop();
        activeSynthNodes.osc.disconnect();
        activeSynthNodes.mod.disconnect();
        activeSynthNodes.modGain.disconnect();
        activeSynthNodes.filter.disconnect();
        activeSynthNodes.gain.disconnect();
      } catch (e) {
        // Safe bypass for inactive oscillators
      }
      activeSynthNodes = null;
    }
    setIsPlaying(false);
  };

  const fetchSoundtrack = async () => {
    setSynthLoading(true);
    setAudioStatus("AI is designing waves...");
    try {
      const resp = await fetch("/api/mood/ambient-soundtrack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentMood),
      });
      if (resp.ok) {
        const data = await resp.json();
        setSynthConfig(data);
        setAudioStatus(`Generated '${data.title}' successfully.`);
        return data as SynthParameters;
      }
    } catch (err: any) {
      console.warn("Could not retrieve AI script:", err.message);
    } finally {
      setSynthLoading(false);
    }
    return null;
  };

  const handleToggleSound = async () => {
    if (isPlaying) {
      silenceSynthesizer();
      setAudioStatus("Atmospheric transmitter silenced.");
      return;
    }

    let config = synthConfig;
    // Always regenerate if the active mood characteristics have drifted
    if (!config) {
      config = await fetchSoundtrack();
    }

    if (!config) {
      // Emergency offline fallback parameters
      config = {
        title: "Ambient Equilibrium",
        description: "Restorative deep triangle frequencies engineered to ground thoughts.",
        oscillatorType: "triangle",
        baseFrequency: 110,
        modulatorType: "sine",
        modulatorFrequency: 0.5,
        filterCutoff: 300,
        filterQ: 4,
        playbackDuration: 20,
      };
    }

    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      silenceSynthesizer();

      const now = audioCtx.currentTime;

      // Build components
      const osc = audioCtx.createOscillator();
      const mod = audioCtx.createOscillator();
      const modGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      // Osc configuration
      osc.type = config.oscillatorType;
      osc.frequency.setValueAtTime(config.baseFrequency, now);

      // Lowpass resonance configuration
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(config.filterCutoff, now);
      filter.Q.setValueAtTime(config.filterQ, now);

      // Modulator LFO (Vibrato or sweep)
      mod.type = config.modulatorType;
      mod.frequency.setValueAtTime(config.modulatorFrequency, now);
      modGain.gain.setValueAtTime(32, now); // frequency offset sweep

      // Dynamic envelope limits (warm fades)
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 1.2); // Slower, rich attack
      gain.gain.exponentialRampToValueAtTime(0.001, now + config.playbackDuration);

      // Routing
      mod.connect(modGain);
      modGain.connect(osc.frequency);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      // Trigger
      osc.start(now);
      mod.start(now);

      activeSynthNodes = { osc, mod, modGain, filter, gain };
      setIsPlaying(true);
      setAudioStatus(`Streaming: ${config.title}`);

      // Auto end hook
      setTimeout(() => {
        setIsPlaying((current) => {
          if (current) {
            setAudioStatus("Soundtrack cycle completed.");
            return false;
          }
          return false;
        });
      }, config.playbackDuration * 1000);

    } catch (err: any) {
      setAudioStatus(`Synthesizer error: ${err.message}`);
    }
  };

  return (
    <div id="mood-soundtrack-container" className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
            <Music className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display font-medium text-sm text-slate-200">Cosmic Soundtrack</h3>
            <p className="text-[11px] text-slate-400">Generative atmospheric synth weather</p>
          </div>
        </div>
        <button
          id="btn-soundtrack-update"
          onClick={() => fetchSoundtrack()}
          disabled={synthLoading}
          className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 bg-indigo-950/40 px-2.5 py-1 rounded-md border border-indigo-900/40"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          {synthLoading ? "Writing..." : "Recalculate AI Waves"}
        </button>
      </div>

      <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-900 flex flex-col md:flex-row items-center gap-4">
        <button
          id="btn-soundtrack-play"
          onClick={handleToggleSound}
          disabled={synthLoading}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            isPlaying
              ? "bg-rose-500 text-white hover:bg-rose-600 shadow-md shadow-rose-500/20"
              : "bg-indigo-500 text-white hover:bg-indigo-600 shadow-md shadow-indigo-500/20"
          }`}
          title={isPlaying ? "Silence Synthesizer" : "Stream Space Atmospheric Drone"}
        >
          {isPlaying ? <Square className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
        </button>

        <div className="flex-1 text-center md:text-left">
          {synthConfig ? (
            <div>
              <h4 className="font-medium text-sm text-slate-200 flex items-center gap-1.5 justify-center md:justify-start">
                <span>{synthConfig.title}</span>
                <span className="text-[10px] uppercase font-mono tracking-wider bg-slate-800 text-indigo-400 px-1.5 py-0.5 rounded border border-slate-700">
                  {synthConfig.oscillatorType} wave
                </span>
              </h4>
              <p className="text-xs text-slate-400 mt-1 italic">{synthConfig.description}</p>
            </div>
          ) : (
            <div>
              <h4 className="font-medium text-xs text-slate-300">Procedural Synthesis Mode</h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Converts present mood parameters ({currentMood.dominantMood} weather) into direct structural audio oscillators.
              </p>
            </div>
          )}
        </div>

        {/* CSS Real-time Visualizer Animation */}
        <div className="flex gap-1 h-8 items-end w-14 justify-center md:justify-end">
          {isPlaying ? (
            waveRing.map((height, i) => (
              <span
                key={i}
                className="w-1 bg-indigo-400 rounded-full transition-all duration-150"
                style={{ height: `${Math.max(10, height)}%` }}
              />
            ))
          ) : (
            [10, 15, 8, 12, 11, 7].map((height, i) => (
              <span
                key={i}
                className="w-1 bg-slate-800 rounded-full"
                style={{ height: `${height}px` }}
              />
            ))
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
        <Volume2 className="w-3.5 h-3.5" />
        <span className="truncate">{audioStatus}</span>
      </div>
    </div>
  );
}
