import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><body></body>");
globalThis.document = dom.window.document;
globalThis.window = dom.window;
window.requestAnimationFrame = (fn) => setTimeout(fn, 16);
window.cancelAnimationFrame = (id) => clearTimeout(id);

const SVG = (await import("../src/svg.js")).default;
const Color = (await import("../src/types/Color.js")).default;

function play(label, fill, dest) {
  const draw = SVG().addTo(document.body).size(240, 160);
  const rect = draw.rect(40, 20).move(10, 12).fill(fill);
  const runner = rect.animate(1000).fill(dest);
  runner.time(500);
  const half = rect.attr("fill");
  runner.time(0);
  const start = rect.attr("fill");
  runner.time(1000);
  const end = rect.attr("fill");
  console.log(label, "start", start, "half", half, "end", end);
}

play("hex", "#e85d04", "#219ebc");
const cool = new Color(0.6484302316997531, -0.08558159129870718, -0.06930013422410641, "oklab");
play("oklab", "#e85d04", cool);
const a = new Color("#e85d04");
const b = new Color("#219ebc");
console.log("rgb05", a.to(b).at(0.5).toHex());
console.log("lab05", a.lab().to(b.lab()).at(0.5).toHex());
try {
  console.log("direct05", a.to(cool).at(0.5).toHex());
} catch (err) {
  console.log("direct05", err.message);
}
const night = new Color(0.29314357649668776, -0.03389364344680401, -0.052216998365315986, "oklab");
play("amber", "#ffb703", night);
