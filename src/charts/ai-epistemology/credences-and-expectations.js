import * as Plot from "@observablehq/plot";
import { theme, plotDefaults, mount } from "../_lib/runtime.js";

const pct = (p) => `${+(100 * p).toFixed(1)}%`;
// Header readout: whole percentages in a fixed-width box, so it never jumps
// width (the expectation always lies between 1% and 99% here).
const pct1 = (p) => `${Math.round(100 * p)}%`;
const fmt = (x) => `${+x.toFixed(1)}`;

// Log-gamma via the Lanczos approximation (g = 7, n = 9).
const LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
  x -= 1;
  let a = LANCZOS[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

// Continued fraction for the incomplete beta function (modified Lentz).
function betacf(a, b, x) {
  const tiny = 1e-30;
  let c = 1;
  let d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-12) break;
  }
  return h;
}

// Beta(a, b) CDF: the regularised incomplete beta function. Exact CDFs let us
// draw interval-average densities without losing the integrable
// singularities at 0 and 1 when a or b is below 1.
function betaCdf(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2)
    ? (front * betacf(a, b, x)) / a
    : 1 - (front * betacf(b, a, 1 - x)) / b;
}

function densityBins(a, b) {
  const n = 200;
  let prev = 0;
  return Array.from({ length: n }, (_, i) => {
    const lo = i / n;
    const hi = (i + 1) / n;
    const next = betaCdf(hi, a, b);
    const mass = Math.max(0, next - prev);
    prev = next;
    return { lo, hi, density: mass * n, mass };
  });
}

// Roughly log-spaced round values, so the sliders give as much travel to
// 0.2–1 (U- and J-shapes) as to 1–20. Slider positions index into this.
const LADDER = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20];
const ladderIndex = (v) => String(LADDER.indexOf(v));

// Scoped slider styling: a thin rail filled up to the thumb, themed via the
// site's CSS custom properties.
const STYLE = `
  .ce-range { -webkit-appearance: none; appearance: none; height: 16px; background: transparent; cursor: pointer; }
  .ce-range:focus-visible { outline: none; }
  .ce-range::-webkit-slider-runnable-track {
    height: 4px; border-radius: 999px;
    background: linear-gradient(to right, rgb(var(--c-link)) var(--fill, 50%), rgb(var(--c-rule)) var(--fill, 50%));
  }
  .ce-range::-moz-range-track { height: 4px; border-radius: 999px; background: rgb(var(--c-rule)); }
  .ce-range::-moz-range-progress { height: 4px; border-radius: 999px; background: rgb(var(--c-link)); }
  .ce-range::-webkit-slider-thumb {
    -webkit-appearance: none; appearance: none; margin-top: -5px;
    width: 14px; height: 14px; border-radius: 50%;
    background: rgb(var(--c-link)); border: 2px solid rgb(var(--c-panel));
    box-shadow: 0 0 0 1px rgb(var(--c-link) / 0.5); transition: transform 120ms ease, box-shadow 120ms ease;
  }
  .ce-range::-moz-range-thumb {
    width: 10px; height: 10px; border-radius: 50%;
    background: rgb(var(--c-link)); border: 2px solid rgb(var(--c-panel));
    box-shadow: 0 0 0 1px rgb(var(--c-link) / 0.5); transition: transform 120ms ease, box-shadow 120ms ease;
  }
  .ce-range:hover::-webkit-slider-thumb, .ce-range:active::-webkit-slider-thumb { transform: scale(1.15); }
  .ce-range:hover::-moz-range-thumb, .ce-range:active::-moz-range-thumb { transform: scale(1.15); }
  .ce-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px rgb(var(--c-link) / 0.35); }
  .ce-range:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 3px rgb(var(--c-link) / 0.35); }`;

const fill = (input) => {
  const t = (input.valueAsNumber - +input.min) / (+input.max - +input.min);
  input.style.setProperty("--fill", `${100 * t}%`);
};

const header = (title) => `
  <div class="flex items-center justify-between gap-2 whitespace-nowrap">
    <h3 class="min-w-0 truncate text-sm font-medium text-ink">${title}</h3>
    <span class="shrink-0 flex items-center text-ink" style="gap: 6px" title="Expected value (dashed line)">
      <svg width="2" height="14" aria-hidden="true"><line x1="1" y1="0" x2="1" y2="14" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2.5"/></svg>
      <output class="text-base tabular-nums" style="min-width: 3.6ch; text-align: right" data-mean aria-live="polite" aria-label="Expected value"></output>
    </span>
  </div>`;

const slider = (label, attrs, key) => `
  <label class="flex items-center gap-3 text-xs text-soft">
    <span class="shrink-0">${label}</span>
    <input type="range" ${attrs} class="ce-range min-w-0 w-full" ${key ? `data-${key}` : ""}>
    <output class="shrink-0 w-8 text-right text-ink tabular-nums" ${key ? `data-${key}-value` : "data-weight"}></output>
  </label>`;

export default function (el) {
  el.classList.add("font-sans");
  el.innerHTML = `
    <style>${STYLE}</style>
    <div class="grid grid-cols-1 tablet:grid-cols-2">
      <section class="min-w-0 p-3 border-b tablet:border-b-0 tablet:border-r border-rule" data-discrete>
        ${header("Discrete credences")}
        <div class="h-48 mt-1" style="margin-bottom: 8px" data-plot></div>
        ${slider("Credence in 10%", 'min="0" max="100" step="1" value="50"')}
      </section>
      <section class="min-w-0 p-3" data-continuous>
        ${header("Continuous credences (Beta)")}
        <div class="h-48 mt-1" style="margin-bottom: 8px" data-plot></div>
        <div class="space-y-1">
          ${slider("α", `min="0" max="${LADDER.length - 1}" step="1" value="${ladderIndex(2)}" aria-label="Alpha"`, "alpha")}
          ${slider("β", `min="0" max="${LADDER.length - 1}" step="1" value="${ladderIndex(8)}" aria-label="Beta"`, "beta")}
        </div>
      </section>
    </div>`;

  const discrete = el.querySelector("[data-discrete]");
  const continuous = el.querySelector("[data-continuous]");
  const weight = discrete.querySelector("input");
  const alpha = continuous.querySelector("[data-alpha]");
  const beta = continuous.querySelector("[data-beta]");
  const common = (width, height) => ({
    ...plotDefaults(width, height),
    style: { ...plotDefaults(width, height).style, fontSize: "11px" },
    marginLeft: 40,
    marginRight: 20,
    marginTop: 16,
    marginBottom: 32,
    x: { domain: [0, 1], ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], tickFormat: pct, label: "True chance, p", labelAnchor: "center" },
  });
  const expectation = (mean) => Plot.ruleX([mean], {
    stroke: theme.text, strokeWidth: 1.5, strokeDasharray: "4 4",
  });

  const left = mount(discrete.querySelector("[data-plot]"), (width, height) => {
    const w = weight.valueAsNumber / 100;
    const mean = w * 0.1 + (1 - w) * 0.3;
    discrete.querySelector("[data-mean]").value = pct1(mean);
    discrete.querySelector("[data-weight]").value = pct(w);
    fill(weight);
    const values = [{ p: 0.1, credence: w }, { p: 0.3, credence: 1 - w }];
    return Plot.plot({
      ...common(width, height),
      ariaLabel: `Discrete credences. ${pct(w)} credence in a 10% chance and ${pct(1 - w)} in a 30% chance. Expectation ${pct(mean)}.`,
      y: { domain: [0, 1], ticks: [0, 0.5, 1], tickFormat: pct, label: null, grid: true },
      marks: [
        Plot.ruleY([0], { stroke: theme.grid }),
        Plot.ruleX(values, { x: "p", y1: 0, y2: "credence", stroke: theme.series[0], strokeWidth: 5 }),
        expectation(mean),
        Plot.dot(values, { x: "p", y: "credence", r: 5, fill: theme.series[0], title: (d) => `True chance: ${pct(d.p)}\nCredence: ${pct(d.credence)}`, tip: true }),
        Plot.text(values, { x: "p", y: "credence", text: (d) => pct(d.credence), dy: -12, fill: theme.series[0], fontWeight: 600 }),
      ],
    });
  });

  const right = mount(continuous.querySelector("[data-plot]"), (width, height) => {
    const a = LADDER[alpha.valueAsNumber];
    const b = LADDER[beta.valueAsNumber];
    const mean = a / (a + b);
    continuous.querySelector("[data-mean]").value = pct1(mean);
    continuous.querySelector("[data-alpha-value]").value = fmt(a);
    continuous.querySelector("[data-beta-value]").value = fmt(b);
    alpha.setAttribute("aria-valuetext", fmt(a));
    beta.setAttribute("aria-valuetext", fmt(b));
    fill(alpha);
    fill(beta);
    return Plot.plot({
      ...common(width, height),
      ariaLabel: `Beta(${fmt(a)}, ${fmt(b)}) credence density, with expectation ${pct(mean)}.`,
      // Fixed so shapes stay comparable while dragging; spikes near 0 or 1
      // (α or β below 1) run off the top.
      y: { domain: [0, 10], ticks: [0, 5, 10], label: null, grid: true },
      clip: true,
      marks: [
        Plot.rectY(densityBins(a, b), {
          x1: "lo", x2: "hi", y: "density", inset: 0,
          fill: theme.series[1], fillOpacity: 0.55,
          title: (d) => `True chance: ${pct(d.lo)}–${pct(d.hi)}\nCredence in interval: ${pct(d.mass)}\nAverage density: ${d.density.toFixed(2)}`,
          tip: true,
        }),
        Plot.ruleY([0], { stroke: theme.grid }),
        expectation(mean),
      ],
    });
  });

  weight.addEventListener("input", left.redraw);
  alpha.addEventListener("input", right.redraw);
  beta.addEventListener("input", right.redraw);
}
