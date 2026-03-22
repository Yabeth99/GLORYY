import { Jimp } from "jimp";

async function main() {
  try {
    const image = await Jimp.read("src/logo.png");
    const w = image.bitmap.width;
    const h = image.bitmap.height;
    
    let maxRedness = 0;
    let bestRedHex = "";
    
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const color = image.getPixelColor(x, y);
        const r = (color >> 24) & 255;
        const g = (color >> 16) & 255;
        const b = (color >> 8) & 255;
        
        const redness = r - Math.max(g, b);
        if (redness > maxRedness) {
          maxRedness = redness;
          bestRedHex = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
        }
      }
    }
    console.log(`Brightest red: ${bestRedHex}`);
  } catch (e) {
    console.error(e);
  }
}

main();
