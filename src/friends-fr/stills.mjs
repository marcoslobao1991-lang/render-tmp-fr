// Stills da VSL Friends FR com UM bundle (public mínimo) e faxina do TEMP no fim.
// uso: node src/netflix-trick/stills.mjs <out_dir> [rotulo=segundoBruto ...] [--meio] [--de=a-b] [--so=nome1,nome2]
//   sem pares = 1 still perto do fim de cada cena; --meio = 3 por cena; --de=120-200 = só cenas que começam nessa janela (s da voz bruta)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
const args = process.argv.slice(2);
const meio = args.includes("--meio");
const so = (args.find((a) => a.startsWith("--de=")) || "").slice(5);
const nomes = (args.find((a) => a.startsWith("--so=")) || "").slice(5).split(",").filter(Boolean);
const [outDir, ...pares] = args.filter((a) => !a.startsWith("--"));
mkdirSync(outDir, { recursive: true });
const RAIZ = "C:/Users/Asus/my-video", D = `${RAIZ}/src/friends-fr`;
const TEMP = process.env.TEMP || "C:/Users/Asus/AppData/Local/Temp";
const antes = new Set(readdirSync(TEMP).filter((n) => /^remotion-/i.test(n)));
const BUNDLE = path.join(TEMP, "friends-fr-bundle");
const wsrc = readFileSync(`${D}/words.ts`, "utf8"); const WORDS = JSON.parse(wsrc.slice(wsrc.indexOf("= [") + 2).replace(/;\s*$/, ""));
const limpa = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
const WN = WORDS.map((w) => limpa(w[2]));
const IX = WN.map((w, i) => (w ? i : -1)).filter((i) => i >= 0);
const t = (frase, apos = 0) => { const alvo = frase.split(/\s+/).map(limpa).filter(Boolean); for (let p = 0; p + alvo.length <= IX.length; p++) { if (WORDS[IX[p]][0] < apos - 0.35) continue; let ok = true; for (let k = 0; k < alvo.length; k++) if (WN[IX[p + k]] !== alvo[k]) { ok = false; break; } if (ok) return WORDS[IX[p]][0]; } throw new Error("frase não achada: " + frase); };
const csrc = readFileSync(`${D}/cortes.ts`, "utf8");
const CT = JSON.parse(csrc.match(/CORTES[^=]*= (\[.*\]);/)[1]); const VEL = +csrc.match(/VEL = ([\d.]+)/)[1]; const INS = JSON.parse(csrc.match(/INS[^=]*= (\[.*\]);/)[1]); const FIM = +csrc.match(/VOZ_ORIG = ([\d.]+)/)[1];
const rem = (s) => { let r = 0; for (const [a, b] of CT) { if (s >= b) r += b - a; else if (s > a) { r += s - a; break; } else break; } return r; };
const BA = (INS[0] - rem(INS[0])) / VEL;
const mapa = (s) => (s <= INS[0] ? (s - rem(s)) / VEL : s <= INS[1] ? BA + (s - INS[0]) : BA + (INS[1] - INS[0]) + (s - INS[1] - (rem(s) - rem(INS[0]))) / VEL);
// registro: c("nome", "frase" | número, ...)
const reg = []; { const src = readFileSync(`${D}/cenas.ts`, "utf8"); const re = /c\("(\w+)", (?:"([^"]+)"|([\d.]+))/g; let m, ant = 0; while ((m = re.exec(src))) { const de = m[2] ? t(m[2], ant) : +m[3]; reg.push({ nome: m[1], de }); ant = de; } }
reg.forEach((r, i) => (r.ate = i + 1 < reg.length ? reg[i + 1].de : FIM));
writeFileSync(`${D}/DISPOSICAO.json`, JSON.stringify(reg.map((r) => ({ ...r, de: +r.de.toFixed(2), ate: +r.ate.toFixed(2), video: +mapa(r.de).toFixed(1) })), null, 1));
let lista = pares.map((p) => p.split("="));
if (!lista.length) reg.forEach((r, i) => {
  if (so && !(r.de >= +so.split("-")[0] && r.de < +so.split("-")[1])) return;
  if (nomes.length && !nomes.includes(r.nome)) return;
  const n = String(i + 1).padStart(2, "0"), a = r.de, b = r.ate;
  if (meio) { lista.push([`${n}a-${r.nome}`, a + (b - a) * 0.3]); lista.push([`${n}b-${r.nome}`, a + (b - a) * 0.62]); }
  lista.push([`${n}${meio ? "c" : ""}-${r.nome}`, Math.max(a + 0.2, b - 0.3)]);
});
const serveUrl = await bundle({ entryPoint: `${D}/index.tsx`, publicDir: `${RAIZ}/public-fr`, webpackOverride: (c) => c, outDir: BUNDLE });
const inputProps = { legenda: true, trilha: false };
const composition = await selectComposition({ serveUrl, id: "FriendsFr", inputProps });
for (const [rot, s] of lista) {
  const frame = Math.round(mapa(Number(s)) * 30);
  try { await renderStill({ composition, serveUrl, frame, output: path.join(outDir, `${rot}.jpg`), inputProps, imageFormat: "jpeg", jpegQuality: 80, scale: 0.4, chromiumOptions: { gl: "angle" }, timeoutInMilliseconds: 180000 }); console.log(rot, Number(s).toFixed(1)); }
  catch (e) { console.error("FALHOU", rot, String(e).slice(0, 700)); }
}
for (const nome of readdirSync(TEMP)) if (/^remotion-/i.test(nome) && !antes.has(nome)) { try { rmSync(path.join(TEMP, nome), { recursive: true, force: true }); } catch {} }
try { rmSync(BUNDLE, { recursive: true, force: true }); } catch {}
