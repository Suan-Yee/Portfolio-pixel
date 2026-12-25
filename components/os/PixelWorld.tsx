"use client";
import { useEffect, useRef } from "react";
import { loadStreetSprites, drawStreet } from "@/lib/street-life";

const NIGHT = "/wallpaper/night-lake-background.png";
const DAY = "/wallpaper/day-lake-background.png";
const ATLAS = "/wallpaper/night-lake-sprite-atlas.png";
const WIDTH = 1855, HEIGHT = 848;
const scatter = (n: number) => { const value = Math.sin(n * 127.1) * 43758.5453; return value - Math.floor(value); };
const stars = Array.from({ length: 48 }, (_, i) => ({ x: scatter(i + 1) * WIDTH, y: 20 + scatter(i + 90) * 285, size: i % 7 === 0 ? 10 : 5, phase: i * 1.73 }));
type Assets = { day: HTMLCanvasElement; night: HTMLCanvasElement; sprites: (HTMLCanvasElement | null)[]; dayClouds: (HTMLCanvasElement | null)[] };
let assetPromise: Promise<Assets> | undefined;

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  return canvas;
}
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => image.decode().then(() => resolve(image), reject);
    image.onerror = () => reject(new Error("Wallpaper image unavailable"));
    image.src = src;
  });
}
// Decode, normalize and crop once. Preference changes never reload the atlas.
function getAssets() {
  assetPromise ??= Promise.all([loadImage(DAY), loadImage(NIGHT), loadImage(ATLAS)]).then(([day, night, atlas]) => {
    const normalize = (image: HTMLImageElement) => {
      const canvas = surface(WIDTH, HEIGHT), context = canvas.getContext("2d")!;
      context.imageSmoothingEnabled = false;
      context.drawImage(image, 0, 0, WIDTH, HEIGHT);
      return canvas;
    };
    const sheet = surface(atlas.width, atlas.height), context = sheet.getContext("2d", { willReadFrequently: true })!;
    context.drawImage(atlas, 0, 0);
    const pixels = context.getImageData(0, 0, atlas.width, atlas.height).data;
    const sprites: (HTMLCanvasElement | null)[] = [];
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
      const x0 = Math.floor(col * atlas.width / 3), x1 = Math.floor((col + 1) * atlas.width / 3);
      const y0 = Math.floor(row * atlas.height / 3), y1 = Math.floor((row + 1) * atlas.height / 3);
      let left = x1, right = x0 - 1, top = y1, bottom = y0 - 1;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        if (pixels[(y * atlas.width + x) * 4 + 3] > 60) {
          left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
        }
      }
      if (right < left || bottom < top) { sprites.push(null); continue; }
      const crop = surface(right - left + 1, bottom - top + 1);
      crop.getContext("2d")!.drawImage(atlas, left, top, crop.width, crop.height, 0, 0, crop.width, crop.height);
      sprites.push(crop);
    }
    const dayClouds = sprites.slice(3, 6).map(sprite => {
      if (!sprite) return null;
      const cloud = surface(sprite.width, sprite.height), c = cloud.getContext("2d")!;
      c.filter = "brightness(1.8) saturate(.35)";
      c.drawImage(sprite, 0, 0);
      return cloud;
    });
    return { day: normalize(day), night: normalize(night), sprites, dayClouds };
  }).catch(error => { assetPromise = undefined; throw error; });
  return assetPromise;
}

export default function PixelWorld({ night = false, animate = true, motionOverride = false }: {
  night?: boolean; animate?: boolean; motionOverride?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const settings = useRef({ night, animate, motionOverride });
  const refresh = useRef<() => void>(() => {});
  useEffect(() => {
    const canvas = ref.current!, output = canvas.getContext("2d");
    if (!output) return;
    // Composite at the artwork's native size first: adjacent water strips share
    // exact pixel boundaries, so scaling cannot expose seams between strips.
    const scene = surface(WIDTH, HEIGHT), ctx = scene.getContext("2d", { alpha: false })!;
    ctx.imageSmoothingEnabled = false;
    let assets: Assets | undefined, frame = 0, last: number | null = null, disposed = false;
    let street: HTMLCanvasElement[] | undefined;
    loadStreetSprites().then(s => { if (!disposed) { street = s; restart(); } }).catch(() => {});
    let w = 0, h = 0;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const moving = () => settings.current.animate && (!preference.matches || settings.current.motionOverride) && !document.hidden;
    const water = new Path2D();
    water.moveTo(150, 584); water.lineTo(1410, 584); water.lineTo(1390, 670); water.lineTo(1330, 690);
    water.lineTo(1300, 724); water.lineTo(1110, 718); water.lineTo(1010, 698); water.lineTo(940, 744);
    water.lineTo(625, 744); water.lineTo(540, 725); water.lineTo(425, 718); water.lineTo(355, 680);
    water.lineTo(200, 670); water.lineTo(150, 630); water.closePath();
    function sprite(index: number, x: number, y: number, width: number, alpha = 1, height?: number) {
      const s = assets?.sprites[index];
      if (!s) return;
      const image = !settings.current.night && index >= 3 && index <= 5 ? assets!.dayClouds[index - 3] ?? s : s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(image, Math.round(x), Math.round(y), width, height ?? width * s.height / s.width);
      ctx.globalAlpha = 1;
    }
    function render() {
      if (!assets || disposed || !w || !h) return;
      const isNight = settings.current.night, background = isNight ? assets.night : assets.day;
      const t = elapsed.current;
      ctx.drawImage(background, 0, 0);
      ctx.save(); ctx.clip(water);
      ctx.globalAlpha = .6;
      for (let y = 584; y < 752; y += 4) {
        const depth = (y - 584) / 168;
        const shift = Math.round(Math.sin(y * .085 + t * 1.2) * (1 + depth * 2));
        ctx.drawImage(background, 0, y, WIDTH, 4, shift, y, WIDTH, 4);
      }
      ctx.fillStyle = isNight ? "#d6bee8" : "#e3fcf5";
      for (let i = 0; i < 35; i++) {
        const y = 593 + scatter(i + 43) * 143;
        const x = 180 + scatter(i + 12) * 1160 + Math.sin(t * .65 + i) * 9;
        ctx.globalAlpha = .035 + .055 * (1 + Math.sin(t * .8 + i));
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(14 + scatter(i + 5) * 42), 2);
      }
      ctx.restore();
      if (isNight) for (const star of stars) sprite(star.size === 10 ? 7 : 8, star.x, star.y, star.size, .28 + .65 * ((Math.sin(t * .7 + star.phase) + 1) / 2));
      for (let i = 0; i < 5; i++) {
        const x = ((i * 435 + t * (2 + i * .25)) % (WIDTH + 430)) - 430;
        sprite(3 + i % 3, x, 94 + i % 3 * 75 + Math.sin(t * .14 + i) * 5, 300 + i % 2 * 90, isNight ? .75 : .6, 65 + Math.sin(t * .12 + i) * 3);
      }
      for (let i = 0; i < 5; i++) {
        const x = WIDTH + 95 - ((t * (27 + i * 2) + i * 288 + 320) % (WIDTH + 190));
        const pose = [0, 1, 2, 1][Math.floor(t * 4 + i * 1.7) % 4];
        const size = i < 2 ? 65 : 40;
        sprite(pose, x, 175 + (i % 3) * 47 + Math.sin(t * 1.1 + i) * 9, size, .95, size * .62);
      }
      if (street) drawStreet(ctx, street, isNight);
      const car = assets.sprites[6];
      if (car) {
        const carAt = (time: number) => WIDTH + 150 - ((time * 54 + 340) % (WIDTH + 300));
        // Puffs retain their emission position when the car loops off-screen.
        // Stable emission times avoid random flicker and freeze with motion off.
        const emission = Math.floor(t / .24);
        for (let i = 6; i >= 0; i--) {
          const born = (emission - i) * .24;
          if (born < 0) continue;
          const age = t - born, life = 1.65;
          if (age >= life) continue;
          const size = 5 + Math.floor(age * 7);
          const x = Math.round(carAt(born) + 125 + age * 10), y = Math.round(790 - age * 13);
          ctx.globalAlpha = .42 * Math.min(1, age / .12) * (1 - age / life);
          ctx.fillStyle = isNight ? "#b2bcc5" : "#d8dfdf";
          ctx.fillRect(x, y, size, size);
          ctx.fillRect(x + 3, y - 3, Math.max(3, size - 2), size);
        }
        ctx.globalAlpha = 1;
        sprite(6, carAt(t), 799 - 126 * car.height / car.width, 126);
      }
      const scale = Math.max(w / WIDTH, h / HEIGHT);
      output!.imageSmoothingEnabled = false;
      output!.setTransform(scale, 0, 0, scale, (w - WIDTH * scale) / 2, h - HEIGHT * scale);
      output!.drawImage(scene, 0, 0);
    }
    function tick(now: number) {
      frame = 0;
      if (!moving() || disposed) { last = null; return; }
      if (last !== null) elapsed.current += Math.min((now - last) / 1000, .05);
      last = now;
      render();
      frame = requestAnimationFrame(tick);
    }
    function restart() {
      cancelAnimationFrame(frame); frame = 0; last = null;
      render();
      if (assets && moving() && !disposed) frame = requestAnimationFrame(tick);
    }
    function resize() {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (width === w && height === h) return;
      w = width; h = height;
      if (assets && w && h) { canvas.width = w; canvas.height = h; }
      restart();
    }
    refresh.current = restart;
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    preference.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    getAssets().then(loaded => {
      if (disposed) return;
      assets = loaded;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w; canvas.height = h;
      restart();
    }).catch(() => { /* Keep the full-size CSS artwork if an asset cannot load. */ });
    return () => {
      disposed = true; cancelAnimationFrame(frame); refresh.current = () => {};
      observer.disconnect(); preference.removeEventListener("change", restart); document.removeEventListener("visibilitychange", restart);
    };
  }, []);
  useEffect(() => {
    settings.current = { night, animate, motionOverride };
    refresh.current();
  }, [night, animate, motionOverride]);
  return <canvas ref={ref} className="pixel-world living-lake" style={{ backgroundImage: `url("${night ? NIGHT : DAY}")` }} aria-hidden="true"/>;
}
