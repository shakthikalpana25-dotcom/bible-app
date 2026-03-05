import { Music, Music2 } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { useSettings } from "../context/SettingsContext";

// Harp arpeggio notes: C4, E4, G4, B4, D5 — peaceful angelic chord
const NOTES_HZ = [261.63, 329.63, 392.0, 493.88, 587.33];
const BPM = 120;
const BEAT_DURATION = 60 / BPM; // 0.5s per beat
const BASE_GAIN = 0.08;

export default function AudioPlayer() {
  const { settings, updateSettings } = useSettings();
  const { musicEnabled, musicVolume } = settings;

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextNoteTimeRef = useRef(0);
  const noteIndexRef = useRef(0);
  const startedRef = useRef(false);
  const musicVolumeRef = useRef(musicVolume);

  // Keep volume ref in sync
  musicVolumeRef.current = musicVolume;

  // Initialize AudioContext lazily on user interaction
  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    if (!masterGainRef.current && ctxRef.current) {
      masterGainRef.current = ctxRef.current.createGain();
      masterGainRef.current.gain.value =
        BASE_GAIN * (musicVolumeRef.current / 100);
      masterGainRef.current.connect(ctxRef.current.destination);
    }
    return ctxRef.current;
  }, []);

  const scheduleNote = useCallback(
    (ctx: AudioContext, time: number, noteHz: number) => {
      const osc = ctx.createOscillator();
      const envGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.value = noteHz;

      // ADSR envelope — gentle attack and long release
      envGain.gain.setValueAtTime(0, time);
      envGain.gain.linearRampToValueAtTime(1, time + 0.04); // attack
      envGain.gain.linearRampToValueAtTime(0.7, time + 0.12); // decay
      envGain.gain.setValueAtTime(0.7, time + BEAT_DURATION * 0.6); // sustain
      envGain.gain.linearRampToValueAtTime(0, time + BEAT_DURATION * 0.95); // release

      osc.connect(envGain);
      if (masterGainRef.current) {
        envGain.connect(masterGainRef.current);
      } else {
        envGain.connect(ctx.destination);
      }

      osc.start(time);
      osc.stop(time + BEAT_DURATION);
    },
    [],
  );

  const runScheduler = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || !startedRef.current) return;

    const scheduleAhead = 0.2; // schedule 200ms ahead
    while (nextNoteTimeRef.current < ctx.currentTime + scheduleAhead) {
      const noteHz = NOTES_HZ[noteIndexRef.current % NOTES_HZ.length];
      scheduleNote(ctx, nextNoteTimeRef.current, noteHz);
      noteIndexRef.current = (noteIndexRef.current + 1) % NOTES_HZ.length;
      nextNoteTimeRef.current += BEAT_DURATION;
    }
  }, [scheduleNote]);

  const stopMusic = useCallback(() => {
    startedRef.current = false;
    if (schedulerRef.current) {
      clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
  }, []);

  const startMusic = useCallback(() => {
    const ctx = ensureContext();
    startedRef.current = true;
    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    if (schedulerRef.current) clearInterval(schedulerRef.current);
    schedulerRef.current = setInterval(runScheduler, 100);
  }, [ensureContext, runScheduler]);

  // Toggle music on/off when setting changes
  useEffect(() => {
    if (musicEnabled) {
      startMusic();
    } else {
      stopMusic();
    }
    return () => {
      stopMusic();
    };
  }, [musicEnabled, startMusic, stopMusic]);

  // Update master gain when volume changes
  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = BASE_GAIN * (musicVolume / 100);
    }
  }, [musicVolume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopMusic();
      if (ctxRef.current) {
        ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, [stopMusic]);

  function handleToggle() {
    const newEnabled = !musicEnabled;
    updateSettings({ musicEnabled: newEnabled });
    // Ensure AudioContext is started on user gesture
    if (newEnabled) {
      ensureContext();
    }
  }

  return (
    <button
      type="button"
      data-ocid="audio.toggle_button"
      onClick={handleToggle}
      title={musicEnabled ? "Pause ambient music" : "Play ambient harp music"}
      style={{
        position: "fixed",
        bottom: "1.25rem",
        left: "1.25rem",
        zIndex: 51,
        display: "flex",
        alignItems: "center",
        gap: "0.4rem",
        padding: "0.35rem 0.8rem",
        borderRadius: "9999px",
        border: "1px solid rgba(200,169,110,0.6)",
        background: "rgba(255, 250, 235, 0.88)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: "0.72rem",
        fontWeight: 600,
        color: "rgba(74,44,10,0.85)",
        letterSpacing: "0.04em",
        boxShadow:
          "0 2px 10px rgba(200,169,110,0.25), 0 1px 3px rgba(0,0,0,0.1)",
        transition: "all 0.2s ease",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow =
          "0 4px 16px rgba(200,169,110,0.4), 0 2px 6px rgba(0,0,0,0.15)";
        (e.currentTarget as HTMLButtonElement).style.transform =
          "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow =
          "0 2px 10px rgba(200,169,110,0.25), 0 1px 3px rgba(0,0,0,0.1)";
        (e.currentTarget as HTMLButtonElement).style.transform =
          "translateY(0)";
      }}
    >
      {musicEnabled ? (
        <Music className="h-3 w-3" style={{ flexShrink: 0 }} />
      ) : (
        <Music2 className="h-3 w-3" style={{ flexShrink: 0 }} />
      )}
      <span>{musicEnabled ? "♪ Playing" : "♪ Paused"}</span>
    </button>
  );
}
