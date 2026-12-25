"use client";
import { useEffect, useRef, useState } from "react";

// Synthesized locally: no downloads, loop gaps, or third-party audio requests.
export function useLakeAudio(night: boolean) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolume] = useState(30);
  const engine = useRef<{ context: AudioContext; master: GainNode } | null>(null);
  const mode = useRef(night);
  mode.current = night;
  const enabledRef = useRef(false);
  const level = useRef(volume);
  level.current = volume;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  function toggle(value: boolean) {
    if (!value) {
      enabledRef.current = false;
      setEnabled(false);
      void engine.current?.context.suspend();
      return;
    }
    try {
      if (!engine.current) {
        const context = new AudioContext();
        const master = context.createGain();
        master.gain.value = 0;
        master.connect(context.destination);
        engine.current = { context, master };
        const buffer = context.createBuffer(1, context.sampleRate * 8, context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = context.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const low = context.createBiquadFilter();
        low.type = "lowpass"; low.frequency.value = 650;
        const water = context.createGain(); water.gain.value = 0.19;
        noise.connect(low); low.connect(water); water.connect(master);
        const swell = context.createOscillator(); swell.frequency.value = 0.13;
        const depth = context.createGain(); depth.gain.value = 0.07;
        swell.connect(depth); depth.connect(water.gain);
        noise.start(); swell.start();
        timer.current = setInterval(() => {
          if (context.state !== "running" || !enabledRef.current || document.hidden) return;
          const nocturnal = mode.current;
          const start = context.currentTime + 0.04;
          const count = nocturnal ? 5 : 2;
          for (let i = 0; i < count; i++) {
            const t = start + i * (nocturnal ? 0.12 : 0.23);
            const voice = context.createOscillator(), gain = context.createGain();
            voice.type = "sine";
            voice.frequency.setValueAtTime(nocturnal ? 3900 : 2200, t);
            voice.frequency.exponentialRampToValueAtTime(nocturnal ? 4200 : 3400, t + 0.05);
            voice.frequency.exponentialRampToValueAtTime(nocturnal ? 3900 : 1900, t + 0.13);
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(nocturnal ? 0.018 : 0.045, t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
            voice.connect(gain); gain.connect(master);
            voice.onended = () => { voice.disconnect(); gain.disconnect(); };
            voice.start(t); voice.stop(t + 0.18);
          }
        }, 3800);
      }
      enabledRef.current = true;
      setEnabled(true);
      const { context, master } = engine.current;
      master.gain.setTargetAtTime(level.current / 100, context.currentTime, 0.3);
      void context.resume().catch(() => { enabledRef.current = false; setEnabled(false); });
    } catch { enabledRef.current = false; setEnabled(false); }
  }
  useEffect(() => {
    const e = engine.current;
    if (e) e.master.gain.setTargetAtTime(volume / 100, e.context.currentTime, 0.15);
  }, [volume]);
  useEffect(() => {
    const visibility = () => {
      const e = engine.current;
      if (!e) return;
      if (document.hidden) void e.context.suspend();
      else if (enabledRef.current) void e.context.resume().catch(() => { enabledRef.current = false; setEnabled(false); });
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      if (timer.current) clearInterval(timer.current);
      void engine.current?.context.close();
      engine.current = null;
    };
  }, []);
  return { enabled, toggle, volume, setVolume };
}
