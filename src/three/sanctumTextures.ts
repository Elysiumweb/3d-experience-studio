import * as THREE from "three";

export function createGodRayTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const vert = ctx.createLinearGradient(0, 0, 0, h);
    vert.addColorStop(0, "rgba(255, 234, 168, 0.24)");
    vert.addColorStop(0.45, "rgba(224, 184, 92, 0.10)");
    vert.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = vert;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "destination-in";
    const horiz = ctx.createLinearGradient(0, 0, w, 0);
    horiz.addColorStop(0, "rgba(0,0,0,0)");
    horiz.addColorStop(0.5, "rgba(0,0,0,1)");
    horiz.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = horiz;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMonolithPlaqueTexture(
  eyebrow: string,
  headline: string,
  subline: string,
  accentHex: string
): THREE.CanvasTexture {
  const w = 512;
  const h = 640;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#14120e");
    grad.addColorStop(1, "#0b0a08");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial spotlight
    const spot = ctx.createRadialGradient(w * 0.5, h * 0.22, 10, w * 0.5, h * 0.22, 340);
    spot.addColorStop(0, `${accentHex}33`);
    spot.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);

    // Crisp technical border & corner ticks
    ctx.strokeStyle = `${accentHex}88`;
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // Accent top bar
    ctx.fillStyle = accentHex;
    ctx.fillRect(46, 56, 72, 4);

    // Eyebrow
    ctx.fillStyle = accentHex;
    ctx.font = "600 22px sans-serif";
    ctx.fillText(eyebrow.toUpperCase(), 46, 102);

    // Giant headline
    ctx.fillStyle = "#f7f3e8";
    ctx.font = "900 78px sans-serif";
    ctx.fillText(headline.toUpperCase(), 46, 224);

    // Divider line
    ctx.fillStyle = `${accentHex}66`;
    ctx.fillRect(46, 266, w - 92, 2);

    // Wrapped subline
    ctx.fillStyle = "#b8b1a2";
    ctx.font = "500 28px sans-serif";
    const words = subline.split(" ");
    let line = "";
    let y = 330;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > w - 92) {
        ctx.fillText(line, 46, y);
        line = word;
        y += 40;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 46, y);

    // Footer stamp
    ctx.fillStyle = `${accentHex}aa`;
    ctx.font = "700 18px sans-serif";
    ctx.fillText("ELYSIUM · NOT GIVEN. EARNED.", 46, h - 52);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}