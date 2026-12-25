// The shared atlas supplies the daytime and nighttime street lamps.
let cached: Promise<HTMLCanvasElement[]> | undefined;
export function loadStreetSprites() {
  return cached ??= new Promise<HTMLCanvasElement[]>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const sheet = document.createElement("canvas");
      sheet.width = image.width; sheet.height = image.height;
      const c = sheet.getContext("2d", { willReadFrequently: true })!;
      c.drawImage(image, 0, 0);
      const pixels = c.getImageData(0, 0, image.width, image.height).data;
      resolve(Array.from({ length: 16 }, (_, i) => {
        const x0 = Math.floor(i % 4 * image.width / 4), y0 = Math.floor(Math.floor(i / 4) * image.height / 4);
        const x1 = Math.floor((i % 4 + 1) * image.width / 4), y1 = Math.floor((Math.floor(i / 4) + 1) * image.height / 4);
        let l = x1, r = x0, top = y1, b = y0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pixels[(y * image.width + x) * 4 + 3] > 80) {
          l = Math.min(l, x); r = Math.max(r, x); top = Math.min(top, y); b = Math.max(b, y);
        }
        const crop = document.createElement("canvas");
        crop.width = Math.max(1, r - l + 1); crop.height = Math.max(1, b - top + 1);
        crop.getContext("2d")!.drawImage(image, l, top, crop.width, crop.height, 0, 0, crop.width, crop.height);
        return crop;
      }));
    };
    image.onerror = () => { cached = undefined; reject(new Error("Street artwork unavailable")); };
    image.src = "/wallpaper/street-life-atlas.png";
  });
}

export function drawStreet(ctx: CanvasRenderingContext2D, sprites: HTMLCanvasElement[], night: boolean) {
  const draw = (index: number, x: number, height: number, facing = 1, bob = 0) => {
    const s = sprites[index], width = height * s.width / s.height;
    ctx.save(); ctx.translate(Math.round(x), 788 - height + bob); ctx.scale(facing, 1);
    ctx.drawImage(s, -width / 2, 0, width, height); ctx.restore();
  };
  for (const x of [275, 705, 1140, 1575]) {
    if (night) {
      const glow = ctx.createRadialGradient(x, 701, 2, x, 701, 62);
      glow.addColorStop(0, "#ffd78b35"); glow.addColorStop(1, "#ffd78b00");
      ctx.fillStyle = glow; ctx.fillRect(x - 62, 639, 124, 124);
      ctx.fillStyle = "#ffda8317"; ctx.beginPath(); ctx.ellipse(x, 788, 42, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
    draw(night ? 13 : 12, x, 112);
  }
}
