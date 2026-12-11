// Varredura CONTÍNUA (sem gerar vídeo): renderiza 1 a cada N quadros em sequência, na mesma página, pra pegar erro que still não pega
// (ordem de hooks mudando no meio da cena, frase não achada, asset faltando). uso: node src/netflix-trick/varre.mjs [N=12]
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";
import { readdirSync, rmSync, mkdirSync } from "node:fs";
import path from "node:path";
const N = +(process.argv[2] || 12);
const RAIZ = "C:/Users/Asus/my-video", D = `${RAIZ}/src/netflix-trick`;
const TEMP = process.env.TEMP || "C:/Users/Asus/AppData/Local/Temp";
const antes = new Set(readdirSync(TEMP).filter((n) => /^remotion-/i.test(n)));
const out = path.join(TEMP, "netflix-trick-varre"); mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: `${D}/index.tsx`, publicDir: `${RAIZ}/public-netflix`, webpackOverride: (c) => c, outDir: path.join(TEMP, "netflix-trick-bundle") });
const inputProps = { legenda: true, trilha: false };
const composition = await selectComposition({ serveUrl, id: "NetflixTrick", inputProps });
let n = 0;
try {
  await renderFrames({ composition, serveUrl, inputProps, outputDir: out, imageFormat: "jpeg", jpegQuality: 40, scale: 0.15, everyNthFrame: N, concurrency: 1, chromiumOptions: { gl: "angle" }, timeoutInMilliseconds: 180000, onStart: () => {}, onFrameUpdate: (f) => { n = f; if (f % 200 === 0) console.log("quadros", f); } });
  console.log("OK sem erro ·", n, "quadros de", composition.durationInFrames);
} catch (e) { console.error("ERRO depois de", n, "quadros (≈ frame", n * N, "):", String(e).slice(0, 1500)); }
rmSync(out, { recursive: true, force: true });
for (const nome of readdirSync(TEMP)) if (/^remotion-/i.test(nome) && !antes.has(nome)) { try { rmSync(path.join(TEMP, nome), { recursive: true, force: true }); } catch {} }
