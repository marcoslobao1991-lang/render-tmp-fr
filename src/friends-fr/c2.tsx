// LOTE 2 — LA LEÇON (VSL Friends FRANCE): por qué Friends, inglés esencial, el embudo hasta 1 escena, entrenamiento concentrado, el músico, las metas.
// Base: netflix-trick/c2.tsx (mismo motion) con escenas reales de Friends, palabras de ejemplo en INGLÉS y textos en francés. at() = texto exacto del guion francés.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Conta, Traco, useLin } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, useTx, ROXO, useAt, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, VERM, CINZA, CLIPS } from "./kit";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };

// "ya oíste hablar de Friends"
export const Dica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="si tu as déjà essayé l'anglais" top={150}><TK t="Tu connais *ce conseil*" d={0} size={108} /></Cabeca>
      <Meio top={520}>
        <Pop d={at("tu as déjà entendu parler de la série Friends") - 4} from={0.9}>
          <div style={{ width: 920, background: "#6D3FF2", borderRadius: "70px 70px 70px 16px", padding: "64px 60px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 106, lineHeight: 1.04, letterSpacing: -5, color: "#FFFFFF", boxShadow: "0 40px 80px -30px rgba(109,63,242,.6)" }}>« Apprends l'anglais avec Friends. »</div>
        </Pop>
      </Meio>
      <Meio top={1260}>
        <Slot itens={[
          [at("Il y en a qui aiment"), <Sub size={76}>certains <B>adorent</B></Sub>],
          [at("d'autres non"), <Sub size={76} cor={CINZA}>d'autres disent que <B cor={VERM}>ça ne marche pas</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// quien se volvió fluido usó Friends
export const Series: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ceux qui parlent vraiment couramment" top={150}>
        <Slot itens={[[0, <TK t="Ils ont utilisé *Friends*" d={0} size={110} />], [at("Ce qui est intéressant, c'est de comprendre"), <Titulo size={150}>Pourquoi ?</Titulo>], [at("Et alors, quelle est"), <Titulo size={100}>La <span style={{ color: VERM }}>meilleure façon</span> d'apprendre l'anglais avec Friends</Titulo>]]} />
      </Cabeca>
      <Meio top={640}><Player clip="c0" ini={4} w={1000} barra={null} /></Meio>
    </Tela>
  );
};

// conversación del día a día = inglés esencial
export const Cotidiano: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c4", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="le bon type de série" top={150}><TK t="Des conversations *du quotidien*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c4" w={1000} barra={tc / CLIPS.c4.dur} sub={<SubES clip="c4" tc={tc} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 30 }}>
        <Reveal d={at("Exactement le genre de sujets")}><Sub size={60}>ce qu'on dit dans une <B>conversation normale</B></Sub></Reveal>
        <Pop d={at("l'anglais essentiel")}><Chip size={84} fundo={ROXO} borda={ROXO} cor="#fff">anglais essentiel</Chip></Pop>
      </Meio>
    </Tela>
  );
};

// película de ciencia ficción × serie de conversación: el vocabulario
const Lista: React.FC<{ tit: string; itens: string[]; d: number; morto?: number; vivo?: boolean }> = ({ tit, itens, d, morto = 99999, vivo = false }) => {
  const f = useCurrentFrame();
  if (f < d) return null;
  const m = f >= morto;
  return (
    <Painel w={960} pad={46} style={{ opacity: m ? 0.5 : 1, border: vivo ? `3px solid ${VERM}` : undefined }}>
      <Rotulo cor={vivo ? "#fff" : CINZA} size={32} style={{ textAlign: "left", marginBottom: 22 }}>{tit}</Rotulo>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 34px", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -2, lineHeight: 1.1, color: vivo ? "var(--tx)" : CINZA }}>
        {itens.map((w, i) => <span key={i}>{m ? <Riscado d={morto + i * 3}>{w}</Riscado> : w}</span>)}
      </div>
    </Painel>
  );
};
export const Vocab: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const conv = at("Friends utilise exactement le vocabulaire");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ce que chacune t'apprend" top={150}><TK t="Toutes les séries ne *se valent pas*" d={0} size={112} /></Cabeca>
      <Meio top={520} style={{ gap: 44 }}>
        <Lista tit="science-fiction · sujets au hasard" itens={["wormhole", "hyperdrive", "quantum flux"]} d={at("contrairement à un film")} morto={conv} />
        <Lista tit="Friends · conversation" itens={["I don't know", "come on", "what's up?", "I mean", "you know"]} d={conv} vivo />
      </Meio>
    </Tela>
  );
};

// 500 palabras (Paul Nation)
export const Quinhentas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("500 mots");
  const n = Math.round(useLin(q, 50) * 500);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Paul Nation · linguiste" top={150} />
      <Meio top={290}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(25, 30px)", gap: 8 }}>
          {Array.from({ length: 500 }, (_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 7, background: f >= q && i < n ? VERM : "var(--tr)" }} />)}
        </div>
      </Meio>
      <Meio top={1100} style={{ gap: 0 }}>
        <Giga size={330}>{f >= q ? n : 0}</Giga>
        <Slot itens={[[q, <Sub size={70}>mots</Sub>], [at("c'est largement suffisant"), <Sub size={64}>assez pour discuter<br /><B cor={VERM}>toute ta vie</B></Sub>]]} />
      </Meio>
    </Tela>
  );
};

// la calculadora de palabras (una temporada entera de Friends)
const ROTEIRO = ["— So, what's going on with you?", "— Nothing. There's nothing to tell.", "— Come on, you're going out with the guy.", "— It's not even a date.", "— Okay, so what do you want to do?", "— I don't know. What do you want?", "— You know what? I'm fine.", "— Are you sure you're okay?", "— Yeah, I just need some coffee.", "— Me too. Let's go.", "— Wait, who is that?", "— I have no idea.", "— Okay, that's not what I meant."];
export const Calculadora: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const res = at("800 mots différents");
  const liga = at("un compteur de mots");
  const sobe = interpolate(f, [0, res], [0, -520], { extrapolateRight: "clamp" });
  const rola = f >= liga && f < res;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="Friends · une saison" top={150}><TK t="Le script dans un *compteur de mots*" d={0} size={96} /></Cabeca>
      <Meio top={500}>
        <Painel w={980} pad={0} style={{ height: 500, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", left: 44, right: 30, top: 34, transform: `translateY(${sobe}px)`, fontFamily: FONTE.mono, fontWeight: 500, fontSize: 40, lineHeight: 1.75, color: "var(--tx2)", whiteSpace: "nowrap" }}>
            {[...ROTEIRO, ...ROTEIRO].map((l, i) => <div key={i}>{l}</div>)}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(180deg, transparent, var(--pn))" }} />
        </Painel>
      </Meio>
      <Meio top={1060} style={{ gap: 4 }}>
        <Slot itens={[[liga, <Rotulo cor={CINZA} size={34}>on compte les mots différents…</Rotulo>], [at("dans un seul épisode"), <Rotulo cor={CINZA} size={34}>un épisode · une saison</Rotulo>], [res, <Rotulo cor="#fff" size={34}>mots différents sur toute la saison</Rotulo>]]} />
        <Giga size={340} cor={f >= res ? "#fff" : CINZA} style={{ filter: rola ? "blur(3px)" : undefined, marginTop: 20 }}>{f >= res ? <Conta d={res} dur={20} ate={800} /> : rola ? String(100 + ((f * 37) % 899)) : "000"}</Giga>
        <Reveal d={res + 12}><Sub size={62}>seulement <B cor={VERM}>800</B>. Pas plus.</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// you, that, me, who, what, I: más de 100 veces en un solo episodio
export const Mesmas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ds = [at("you that me"), at("that me who"), at("me who what"), at("who what I"), at("what I qui"), at("I qui sont utilisés")];
  const ws = ["you", "that", "me", "who", "what", "I"];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="les mêmes mots" rotCor="#fff" top={150}><TK t="reviennent tout le temps" d={0} size={112} acento="#fff" /></Cabeca>
      <Meio top={560}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 30 }}>
          {ws.map((w, i) => {
            const on = f >= ds[i];
            const s = interpolate(f - ds[i], [0, 6], [1.18, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={w} style={{ height: 280, borderRadius: 36, background: on ? "#fff" : "rgba(0,0,0,.28)", border: "2px solid var(--tr)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, letterSpacing: -6, color: on ? "#1A0F3D" : "var(--tr)", transform: on ? `scale(${s})` : undefined }}>{w}</div>;
          })}
        </div>
      </Meio>
      <Meio top={1260}><Pop d={at("plus de 100 fois")}><Sub size={70} cor="#fff"><B>plus de 100 fois</B> dans un seul épisode</Sub></Pop></Meio>
    </Tela>
  );
};

// no tiene sentido aprender cosas nuevas que no vas a usar
export const SemSentido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dif = at("Mais ici, je veux te montrer");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="quand tu comprends ça" top={150}>
        <Slot itens={[[0, <TK t="Toujours plus de nouveautés : *aucun sens*" d={0} size={92} />], [dif, <Titulo size={104}>Utiliser ton temps <span style={{ color: VERM }}>intelligemment</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("apprendre plein de choses nouvelles"), (
            <Painel w={900} pad={56}>
              <Rotulo cor={CINZA} size={32} style={{ textAlign: "left" }}>mot du jour</Rotulo>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 116, letterSpacing: -5, color: "var(--tx)", margin: "22px 0 8px" }}><Riscado d={at("que tu n'utiliseras jamais")}>pencil sharpener</Riscado></div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 54, color: CINZA }}>le taille-crayon</div>
              <Reveal d={at("que tu n'utiliseras jamais") + 4}><div style={{ marginTop: 34 }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>tu ne l'utiliseras jamais</Chip></div></Reveal>
            </Painel>
          )],
          [dif, <Clipe nome="fone" w={1000} h={700} seg={6} pos="50% 30%" />],
        ]} />
      </Meio>
    </Tela>
  );
};

// FLUIDEZ ESENCIAL (la idea central)
export const EssencialTit: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={520} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={36}>l'idée derrière l'astuce</Rotulo>
        <Giga size={180} cor="#fff" style={{ lineHeight: 0.98 }}>Fluidité<br />essentielle</Giga>
        <Reveal d={at("c'est-à-dire quand tu es fluide")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}>fluide dans ce qui est <B>le plus utilisé</B> en anglais</Sub></Reveal>
      </Meio>
    </Tela>
  );
};
export const Peso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const foco = at("et on concentre tout ton temps");
  const f = useCurrentFrame();
  const v = useLin(foco, 70);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="la première chose" top={150}>
        <Slot itens={[[0, <TK t="On enlève le *poids*" d={0} size={116} />], [foco, <Titulo size={104}>Tout ton temps sur <span style={{ color: VERM }}>l'essentiel</span></Titulo>], [at("Exactement le type de fluidité"), <Titulo size={110}>La fluidité de <span style={{ color: VERM }}>Friends</span></Titulo>]]} />
      </Cabeca>
      {f < foco ? (
        <Meio top={640} style={{ gap: 30 }}>
          {["un mot nouveau", "une règle nouvelle", "un nouveau temps verbal"].map((w, i) => <Pop key={w} d={at("de devoir apprendre des choses nouvelles") - 6 + i * 7}><Chip size={70} cor={CINZA}><Riscado d={at("de devoir apprendre des choses nouvelles") + 10 + i * 6}>{w}</Riscado></Chip></Pop>)}
        </Meio>
      ) : f < at("Exactement le type de fluidité") ? (
        <Meio top={700} style={{ gap: 30 }}>
          <Rotulo cor={CINZA} size={34}>ton niveau sur l'essentiel</Rotulo>
          <Barra v={0.12 + v * 0.84} w={920} h={56} />
          <Sub size={64}>de plus en plus <B>fort</B></Sub>
        </Meio>
      ) : (
        <Meio top={640}><Player clip="c3" w={1000} barra={null} /></Meio>
      )}
    </Tela>
  );
};

// ya conoces esas palabras; solo no eres fluido en ellas
export const JaConhece: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nf = at("Sauf que tu n'es pas fluide");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="si tu as un peu étudié" top={150}>
        <Slot itens={[[0, <TK t="Tu *connais* déjà ces mots" d={0} size={104} />], [nf, <Titulo size={104}>Tu n'es juste pas <span style={{ color: VERM }}>fluide</span> avec eux</Titulo>], [at("Et c'est pour ça que ça va être"), <Titulo size={104}>Donc c'est <span style={{ color: VERM }}>beaucoup plus facile</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 22, width: 960 }}>
          {["hello", "thanks", "I want", "I have", "okay", "let's go", "what?", "I don't know"].map((w, i) => <Pop key={w} d={at("tu connais probablement déjà") - 10 + i * 3}><Chip size={70}>{w}</Chip></Pop>)}
        </div>
      </Meio>
      <Meio top={1130} style={{ gap: 26 }}>
        <Reveal d={nf}>
          <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 920 }}>
            {[["tu les connais", 1, "#fff"], ["tu es fluide avec eux", 0.14, VERM]].map(([r, v, cor]) => (
              <div key={r as string}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, textTransform: "uppercase", color: CINZA, marginBottom: 12 }}>{r}</div>
                <Barra v={(v as number) * useLin(nf + 4, 16)} w={920} h={44} cor={cor as string} />
              </div>
            ))}
          </div>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// una palabra nueva por día no resuelve
export const PalavraDia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const np = at("Parce que ça ne sert à rien");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="comment tu vas faire" top={150}>
        <Slot itens={[[0, <TK t="Voilà *comment*" d={0} size={130} />], [np, <Titulo size={84} style={{ whiteSpace: "nowrap" }}><Riscado d={np + 6}>Un mot nouveau par jour</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Clipe nome="calendario" d={np} w={1000} h={640} seg={7} /></Meio>
      <Meio top={1270}><Reveal d={at("si tu n'es même pas fluide")}><Sub size={64}>d'abord, fluide sur <B cor={VERM}>l'essentiel</B></Sub></Reveal></Meio>
    </Tela>
  );
};

// Friends tiene todo lo que necesitas
export const TemTudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c3", 0);
  const linha = (n: string, txt: React.ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", gap: 30, width: 940 }}>
      <div style={{ flex: "0 0 120px", height: 120, borderRadius: 30, background: VERM, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, color: "var(--tx)" }}>{n}</div>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 76, letterSpacing: -3, lineHeight: 1.04, color: "var(--tx)" }}>{txt}</div>
    </div>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="c'est là qu'entre Friends" top={150}><TK t="Tout ce qu'il te faut, *au même endroit*" d={0} size={98} /></Cabeca>
      <Meio top={540}><Player clip="c3" w={1000} barra={tc / CLIPS.c3.dur} sub={<SubES clip="c3" tc={tc} size={46} />} /></Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("Avec les principales expressions"), linha("1", "les principales expressions")],
          [at("les principales liaisons entre les mots"), linha("2", "comment les mots s'enchaînent")],
          [at("et le vocabulaire exact"), linha("3", "le vocabulaire le plus utilisé")],
          [at("utilisé de la façon la plus courante"), linha("4", "utilisé comme dans la vraie vie")],
        ]} />
      </Meio>
    </Tela>
  );
};

// 3 temporadas sin entender nada → lo contrario
export const TresTemp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const op = at("et c'est de faire exactement l'inverse");
  const t3 = at("Ils regardent trois saisons entières");
  if (f >= op) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={600} style={{ gap: 30 }}>
        <Rotulo cor="#fff" size={36}>une façon bien meilleure</Rotulo>
        <Pop d={op} from={0.8}><Giga size={150} cor="#fff" style={{ lineHeight: 1 }}>Exactement<br />l'inverse</Giga></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ce que fait la majorité" top={150}>
        <Slot itens={[[0, <TK t="Séries et films" d={0} size={112} />], [t3, <Titulo size={112}><span style={{ color: "var(--tx)" }}>3 saisons entières</span></Titulo>], [at("L'idée a l'air plutôt bonne"), <Titulo size={112}>Ça marche… <span style={{ color: CINZA }}>un peu</span></Titulo>], [at("Mais il y a une façon bien meilleure"), <Titulo size={104}>Il y a <span style={{ color: VERM }}>mieux</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Player clip="c0" ini={8} w={1000} barra={null} escuro={0.25} sub={<div style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 48, color: "var(--tx)", textAlign: "center", filter: "blur(6px)" }}>theresgottobesomethingwrongwithhim</div>} />
      </Meio>
      <Meio top={1160} style={{ gap: 24 }}>
        {[1, 2, 3].map((s) => {
          const d = t3 + (s - 1) * 14;
          return (
            <Reveal key={s} d={d}>
              <div style={{ display: "flex", alignItems: "center", gap: 28, width: 940 }}>
                <div style={{ width: 330, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: "var(--tx)" }}>SAISON {s}</div>
                <Barra v={interpolate(f - d, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} w={380} h={30} cor="#fff" />
                <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 40, color: CINZA }}>vue</div>
              </div>
            </Reveal>
          );
        })}
        <Reveal d={at("même sans rien comprendre")}><div style={{ marginTop: 16 }}><Chip size={60} cor="#fff" fundo="rgba(0,0,0,.4)">compris : <B cor={VERM}>presque rien</B></Chip></div></Reveal>
      </Meio>
    </Tela>
  );
};

// EL EMBUDO: el idioma entero → esencial → 1 episodio → 1 escena
const NUVEM = "you I the to a it and that what is know no oh just this okay yeah me so don't we have of do in my are it's not I'm like right go on with her out get he all your can was there here want think be well hey for at mean gonna look come guys really she good got one about wait sorry thanks why who time how did all believe tell little love now could would never something nothing everything wormhole hyperdrive photosynthesis jurisprudence thermodynamics otorhinolaryngologist deoxyribonucleic idiosyncrasy".split(" ");
export const Funil: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = [at("Quand on pense à la langue anglaise"), at("Alors on la réduit à l'anglais essentiel"), at("Alors on la réduit à un seul épisode"), at("Alors on la réduit à une seule scène"), at("Et c'est à partir de là")];
  let est = -1; e.forEach((d, i) => { if (f >= d) est = i; });
  const W = [980, 700, 470, 470, 1000][Math.max(0, est)], H = [860, 600, 400, 264, 562][Math.max(0, est)];
  const s = est < 0 ? 0 : spring({ frame: f - e[est], fps, config: { damping: 18, stiffness: 130, mass: 0.8 } });
  const Wa = est > 0 ? [980, 700, 470, 470][est - 1] : W, Ha = est > 0 ? [860, 600, 400, 264][est - 1] : H;
  const w = Wa + (W - Wa) * s, h = Ha + (H - Ha) * s;
  const ROT = ["toute la langue anglaise", "anglais essentiel", "1 épisode", "1 scène", "tout commence ici"];
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="réfléchis avec moi" top={150}>
        <Slot itens={[[0, <TK t="Moins à entraîner = *plus de focus*" d={0} size={100} />], [e[0], <Titulo size={108}>C'est <span style={{ color: CINZA }}>énorme</span> à apprendre</Titulo>], [e[1], <Titulo size={104}><span style={{ color: VERM }}>90 %</span> du vocabulaire en moins</Titulo>], [e[2], <Titulo size={108}>Un seul <span style={{ color: VERM }}>épisode</span></Titulo>], [e[3], <Titulo size={108}>Une seule <span style={{ color: VERM }}>scène</span></Titulo>]]} />
      </Cabeca>
      {est >= 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 500, height: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {est > 0 && est < 4 && <div style={{ position: "absolute", width: 980, height: 860, borderRadius: 30, border: "2px dashed var(--tr)" }} />}
          <div style={{ position: "relative", width: w, height: h, borderRadius: 30, overflow: "hidden", background: "#15171C", border: `${est >= 1 ? 4 : 1.5}px solid ${est >= 1 ? VERM : "var(--tr)"}` }}>
            {est <= 1 && <div style={{ position: "absolute", inset: 24, display: "flex", flexWrap: "wrap", gap: "6px 16px", alignContent: "flex-start", fontFamily: FONTE.sans, fontWeight: 600, fontSize: 34, lineHeight: 1.2, color: est === 1 ? "#fff" : "#9DA2AD" }}>{(est === 1 ? NUVEM.slice(0, 60) : NUVEM).map((p, i) => <span key={i}>{p}</span>)}</div>}
            {est >= 2 && <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${w / 1000})`, transformOrigin: "50% 50%" }}><Player clip={est === 2 ? "c0" : "c1"} ini={est === 2 ? 2 : 0} d={e[Math.min(est, 3)]} w={1000} raio={0} barra={null} tag={est === 2 ? "Épisode 1" : est === 3 ? "Scène 1" : undefined} /></div>}
          </div>
        </div>
      )}
      <Meio top={1440}><Slot itens={e.map((d, i) => [d, <Chip size={62} cor="#fff" fundo={i >= 1 ? VERM : "rgba(255,255,255,.08)"} borda={i >= 1 ? VERM : "var(--tr)"}>{ROT[i]}</Chip>] as [number, React.ReactNode])} /></Meio>
    </Tela>
  );
};

// ENTRENAMIENTO CONCENTRADO: la misma escena, varias veces, hasta dominarla (los 1,9 s de la frase son AVATAR)
export const Focado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const dom = at("jusqu'à ce que tu maîtrises complètement");
  const claro = interpolate(f, [at("et la répéter plusieurs fois"), dom + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { tc } = useClipT("c1", 0);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="moi, j'appelle ça" rotCor="#fff" top={150}><TK t="Entraînement concentré" d={0} size={108} acento="#fff" /></Cabeca>
      <Meio top={520}><Player clip="c1" w={1000} rep barra={tc / CLIPS.c1.dur} sub={claro > 0.95 ? <SubES clip="c1" tc={tc} size={46} /> : <SubCola clip="c1" claro={claro} size={46} />} /></Meio>
      <Meio top={1200} style={{ gap: 26 }}>
        <Slot itens={[
          [at("lieu de regarder plein de choses"), <Sub size={64} cor="#fff"><Riscado d={at("de façon superficielle et au hasard") + 4} cor="#fff">plein de choses au hasard</Riscado></Sub>],
          [at("tu vas prendre une seule scène"), <Sub size={70} cor="#fff"><B>une scène</B>, en boucle</Sub>],
          [dom, <div style={{ display: "flex", alignItems: "center", gap: 24 }}><Visto d={dom + 4} size={100} cor="#fff" grossura={15} /><Sub size={74} cor="#fff">scène <B>maîtrisée</B></Sub></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// lo enredado se vuelve nítido; la velocidad era normal
export const Nitido: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c1", 0);
  const vel = at("ils parlent à une vitesse normale");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ce qui se passe ensuite" top={150}>
        <Slot itens={[[0, <TK t="Il se passe *plusieurs choses*" d={0} size={104} />], [at("D'abord, cet anglais embrouillé"), <Titulo size={104}>L'embrouillé devient <span style={{ color: VERM }}>net</span></Titulo>], [at("Tu commences à te rendre compte qu'en réalité"), <Titulo size={104}>Ce n'était jamais <span style={{ color: VERM }}>trop rapide</span></Titulo>]]} />
      </Cabeca>
      <Meio top={540}><Player clip="c1" w={1000} barra={tc / CLIPS.c1.dur} sub={<SubES clip="c1" tc={tc} size={48} />} /></Meio>
      <Meio top={1220}><Pop d={vel}><div style={{ display: "flex", alignItems: "baseline", gap: 26 }}><Giga size={230}>1.0×</Giga><Sub size={64}>vitesse normale</Sub></div></Pop></Meio>
    </Tela>
  );
};

// la segunda escena ya es más fácil
export const SegundaCena: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c2", 0);
  const rep = at("Tu commences à voir à quel point l'anglais se répète");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="ensuite tu passes à la suivante" top={150}><TK t="La scène 2 est *beaucoup plus facile*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} tag="Scène 2" barra={tc / CLIPS.c2.dur} sub={<SubES clip="c2" tc={tc} size={48} />} /></Meio>
      <Meio top={1190} style={{ gap: 30 }}>
        <Reveal d={rep}><Sub size={64}>l'anglais <B cor={VERM}>se répète</B> tout le temps</Sub></Reveal>
        <div style={{ display: "flex", gap: 18 }}>{["you", "the", "that", "what", "with"].map((w, i) => <Pop key={w} d={rep + 6 + i * 4}><Chip size={62} cor="#fff" fundo={ROXO} borda={ROXO}>{w}</Chip></Pop>)}</div>
        <Reveal d={rep + 26}><Rotulo cor={CINZA} size={32}>des mots que tu as déjà entraînés</Rotulo></Reveal>
      </Meio>
    </Tela>
  );
};

// escena por escena hasta la 1ª meta: el episodio entero, 100 %, sin subtítulos
export const MetaEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cem = at("100 % en anglais, sans sous-titres");
  const ep = at("20 minutes de conversation");
  const n = Math.round(interpolate(f, [0, cem + 10], [0, 96], { extrapolateRight: "clamp" }));
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ton premier objectif de fluidité" top={150}>
        <Slot itens={[[0, <TK t="Scène par scène" d={0} size={116} />], [at("L'objectif de comprendre cet épisode"), <Titulo size={108}>L'<span style={{ color: VERM }}>épisode</span> entier</Titulo>], [at("Et tu peux le faire en quelques jours"), <Titulo size={100}>En <span style={{ color: VERM }}>jours</span>. Pas en <Riscado d={at("et pas en quelques années", de + 10) + 2}>années</Riscado>.</Titulo>]]} />
      </Cabeca>
      {f < ep ? (
        <>
          <Meio top={520}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 66px)", gap: 12 }}>
              {Array.from({ length: 96 }, (_, i) => <div key={i} style={{ width: 66, height: 66, borderRadius: 14, background: i < n ? VERM : "var(--tr)" }} />)}
            </div>
          </Meio>
          <Meio top={1200} style={{ gap: 6 }}>
            <Giga size={260}>{Math.round((n / 96) * 100)}%</Giga>
            <Slot itens={[[0, <Sub size={60}>scènes que tu comprends</Sub>], [cem, <Sub size={60}>100 % en anglais</Sub>], [at("sans sous-titres", de + 5), <Sub size={64}><B cor={VERM}>sans sous-titres</B></Sub>]]} />
          </Meio>
        </>
      ) : (
        <>
          <Meio top={540}><Player clip="c0" ini={2} d={ep} w={1000} tag="Épisode 1 · sans sous-titres" barra={Math.min(1, (f - ep) / (at("Et tu peux le faire en quelques jours") - ep + 60))} /></Meio>
          <Meio top={1220}><Slot itens={[[ep, <Sub size={66}>du début <B>à la fin</B></Sub>], [at("et toi qui comprends absolument"), <Sub size={70}>et tu comprends <B cor={VERM}>absolument tout</B></Sub>]]} /></Meio>
        </>
      )}
    </Tela>
  );
};

// por primera vez: entrenamiento → resultado
export const Resultado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const d = at("tu entraînes vraiment ton anglais");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="la sensation" top={150}><TK t="Pour la *première fois*" d={0} size={124} /></Cabeca>
      <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 620 }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 900, height: 3, background: "var(--tr)" }} />
        <Traco d={d} dur={50} w={14} cor={VERM} path="M0,600 C200,590 320,520 450,380 S760,90 900,20" />
        <Reveal d={d} style={{ position: "absolute", left: 0, bottom: -70 }}><Rotulo cor={CINZA} size={32}>ton entraînement</Rotulo></Reveal>
        <Reveal d={at("et tu vois le résultat")} style={{ position: "absolute", right: 0, top: -90 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>résultats</Chip></Reveal>
      </div>
      <Meio top={1340}><Reveal d={d}><Sub size={68}>tu <B>entraînes</B> vraiment ton anglais</Sub></Reveal></Meio>
    </Tela>
  );
};

// los músicos conocen el entrenamiento concentrado
export const Musico: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="qui connaît l'entraînement concentré" top={150}>
        <Slot itens={[[0, <TK t="Les musiciens" d={0} size={140} />], [at("il apprend un seul morceau à la fois"), <Titulo size={112}><span style={{ color: VERM }}>Un morceau</span> à la fois</Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao" w={1000} h={900} seg={9} /></Meio>
    </Tela>
  );
};
// la canción en fragmentos: un fragmento en repetición; los siguientes son más fáciles. Después: inglés = habilidad
export const Trechos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const q = at("Il le découpe en passages");
  const r = at("et répète chaque passage");
  const facil = at("Et ce passage devient plus facile");
  const prox = at("Ils deviennent de plus en plus faciles");
  const esp = at("Et en anglais, c'est exactement pareil");
  const seg = [0.18, 0.14, 0.2, 0.16, 0.17, 0.15];
  const voltas = f >= r ? Math.min(6, 1 + Math.floor((f - r) / 14)) : 0;
  return (
    <Tela fundo={f >= esp ? FUNDO_QUENTE : FUNDO_FRIO}>
      <Cabeca rot={f >= esp ? "et en anglais" : "comment s'entraîne un musicien"} rotCor={f >= esp ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="Pas le *morceau entier*" d={0} size={112} />], [q, <Titulo size={112}>Passage par <span style={{ color: VERM }}>passage</span></Titulo>], [esp, <Titulo size={116}>Exactement pareil</Titulo>], [at("parce que l'anglais aussi est"), <Titulo size={104}>L'anglais est une <span style={{ color: "var(--tx)" }}>compétence</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 40 }}>
        <Rotulo cor={f >= esp ? "#fff" : CINZA} size={34}>{f >= esp ? "un épisode" : "un morceau"}</Rotulo>
        <div style={{ display: "flex", gap: f >= q ? 14 : 0, width: 960, height: 200 }}>
          {seg.map((w, i) => {
            const feito = i === 0 ? f >= facil : f >= prox + (i - 1) * 7;
            const ativo = i === 0 && f >= r && f < facil;
            return <div key={i} style={{ flex: w, borderRadius: f >= q ? 22 : 0, background: feito ? (f >= esp ? "#fff" : VERM) : "var(--tr)", border: ativo ? `5px solid ${VERM}` : "1.5px solid var(--tr)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 54, color: "var(--tx)" }}>{ativo ? `${voltas}×` : ""}</div>;
          })}
        </div>
        <Slot itens={[
          [r, <Sub size={66}>il répète <B>un passage</B></Sub>],
          [facil, <Sub size={66}>ce passage devient <B cor={VERM}>plus facile</B></Sub>],
          [at("Et devine ce qui se passe"), <Sub size={66}>et les suivants ?</Sub>],
          [prox, <Sub size={66}><B cor={VERM}>de plus en plus faciles</B></Sub>],
          [esp, <Sub size={66} cor="#fff">passages = <B>scènes</B></Sub>],
          [at("qui demande de l'entraînement et de la répétition"), <Sub size={66} cor="#fff">entraînement + <B>répétition</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// la ventaja: el entrenamiento de oído cabe en tu día
export const Vantagem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("à couper la traduction mentale");
  const on = 1 - useLin(off, 7);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="entraînement de l'oreille" top={150}>
        <Slot itens={[[0, <TK t="Tu as un *avantage*" d={0} size={112} />], [at("justement parce que tu entraînes le pilote automatique"), <Titulo size={104}>Le <span style={{ color: VERM }}>pilote automatique</span> de ton cerveau</Titulo>], [off - 30, <Titulo size={96}>Traduction mentale : <span style={{ color: f >= off + 4 ? VERM : CINZA }}>{f >= off + 4 ? "OFF" : "ON"}</span></Titulo>]]} />
      </Cabeca>
      <Meio top={540}>
        <Slot itens={[
          [0, <Clipe nome="fone" w={1000} h={700} rot="avec tes écouteurs" seg={4} pos="50% 30%" />],
          [at("tu peux le faire pendant que tu fais autre chose"), <Clipe nome="dirigir" w={1000} h={700} rot="pendant que tu conduis" seg={4} />],
          [at("justement parce que tu entraînes le pilote automatique"), <Clipe nome="bike" w={1000} h={700} rot="pendant ton sport" seg={5} />],
          [at("Quand tu fais autre chose"), <Clipe nome="dirigir" ini={6} w={1000} h={700} rot="pendant n'importe quoi d'autre" seg={7} />],
        ]} />
      </Meio>
      <Meio top={1310} style={{ gap: 26 }}>
        {f >= off - 30 && <Chave on={on} w={320} corOn={CINZA} />}
        <Reveal d={at("à acquérir la langue pour de vrai")}><Sub size={66}>et là, tu <B cor={VERM}>acquiers</B> la langue</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la confianza para ver otras cosas
export const Confianca: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="après quelques épisodes" top={150}><TK t="Beaucoup plus *confiant*" d={0} size={116} /></Cabeca>
      <Meio top={520}>
        <Slot itens={[
          [0, <Player clip="c5" w={1000} barra={null} />],
          [at("pour regarder d'autres choses en anglais"), <Clipe nome="tv" w={1000} h={760} rot="d'autres séries en anglais" seg={4} />],
          [at("Ou même pour commencer à regarder"), <Clipe nome="celular2" w={1000} h={760} rot="ce que tu aimes regarder" seg={4} />],
          [at("ou un livre en anglais"), <Clipe nome="estudo" w={1000} h={760} rot="un livre en anglais" seg={3} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// 5 episodios · todo el mundo estudia, tú entrenas
export const Cinco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const tr = at("Parce que pendant que tout le monde");
  if (f >= tr) return (
    <Tela fundo={FUNDO}>
      <Meio top={420} style={{ gap: 70 }}>
        <div style={{ textAlign: "center" }}>
          <Rotulo cor={CINZA} size={36}>tout le monde</Rotulo>
          <Giga size={160} cor={CINZA} style={{ marginTop: 16 }}><Riscado d={at("et reste bloqué")} h={16}>étudie</Riscado></Giga>
          <Reveal d={at("et reste bloqué")}><Sub size={56} cor={CINZA} style={{ marginTop: 14 }}>et reste bloqué</Sub></Reveal>
        </div>
        <Pop d={at("toi, tu vas vraiment t'entraîner")}>
          <div style={{ textAlign: "center" }}>
            <Rotulo cor="#fff" size={36}>toi</Rotulo>
            <Giga size={150} cor={VERM} style={{ marginTop: 16 }}>tu t'entraînes</Giga>
          </div>
        </Pop>
        <Reveal d={at("pour débloquer ta fluidité")}><Sub size={60}>fluidité <B>débloquée</B>. Sans traduire.</Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={360} style={{ gap: 0 }}>
        <Rotulo cor="#fff" size={36}>avec seulement</Rotulo>
        <Giga size={760} cor="#fff" style={{ lineHeight: 0.92 }}>5</Giga>
        <Giga size={170} cor="#fff">épisodes</Giga>
        <Reveal d={at("ton anglais passe déjà à un niveau")}><Sub size={64} cor="#fff" style={{ marginTop: 44 }}>un niveau que tu n'as <B>jamais connu</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// los alumnos se ríen (la primera frase es AVATAR)
export const Risada: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="chez Fluency Route" top={150}>
        <Slot itens={[[0, <TK t="Les élèves *rient*" d={0} size={112} />], [at("Et c'est pour ça que, dans notre entraînement"), <Titulo size={112}>Le <span style={{ color: VERM }}>premier objectif</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="rindo" w={1000} h={720} seg={9} /></Meio>
      <Meio top={1300} style={{ gap: 20 }}>
        <Slot itens={[
          [at("quand ils se rendent compte"), <Sub size={62}>« attends… je <B>comprends</B> »</Sub>],
          [at("leur premier épisode 100 %"), <Sub size={62}>premier épisode · <B cor={VERM}>100 %</B> · sans sous-titres</Sub>],
          [at("et le premier objectif qu'on donne"), <Sub size={62}>épisode 1, <B cor={VERM}>sans sous-titres</B></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cada episodio se vuelve más fácil
export const Escada5: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="chaque nouvel épisode" top={130}>
        <Slot itens={[[0, <TK t="Épisode 2 : *beaucoup plus facile*" d={0} size={90} />], [at("et le troisième, je ne t'en parle même pas"), <Titulo size={90}>Épisode 3 : <span style={{ color: VERM }}>n'en parlons pas</span></Titulo>], [at("tu n'as plus jamais envie d'arrêter"), <Titulo size={96}>Tu ne veux plus <span style={{ color: VERM }}>t'arrêter</span></Titulo>], [at("D'autant plus que tout devient plus facile"), <Titulo size={96}>Plus facile. Et <span style={{ color: VERM }}>plus agréable.</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "ÉPISODE 1", v: 1, rot: "difficile" }, { d: at("le deuxième est beaucoup plus facile"), ep: "ÉPISODE 2", v: 0.42, rot: "plus facile" }, { d: at("et le troisième, je ne t'en parle même pas"), ep: "ÉPISODE 3", v: 0.14, rot: "n'en parlons pas" }]} /></Meio>
    </Tela>
  );
};

// otra vez el músico: la 1ª canción es la más difícil
export const Musico2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="comme un musicien" top={150}>
        <Slot itens={[
          [0, <TK t="Morceau 1 : *difficile*" d={at("le premier morceau est difficile") - 4} size={110} acento={CINZA} />],
          [at("le deuxième est beaucoup plus agréable"), <Titulo size={110}>Morceau 2 : <span style={{ color: VERM }}>agréable</span></Titulo>],
          [at("le troisième encore plus"), <Titulo size={110}>Morceau 3 : <span style={{ color: VERM }}>encore plus</span></Titulo>],
          [at("en quelques minutes") - 20, <Titulo size={104}>Un nouveau morceau en <span style={{ color: VERM }}>minutes</span></Titulo>],
          [at("En anglais, c'est pareil"), <Titulo size={116}>En anglais, <span style={{ color: VERM }}>pareil</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={520}><Clipe nome="violao2" w={1000} h={900} seg={12} /></Meio>
    </Tela>
  );
};

// el episodio nuevo ya viene lleno de lo que entrenaste
const BLOCOS = ["what's up?", "come on", "I don't know", "I have to", "let's go", "why?", "I'm sorry", "it's okay", "no way", "right now", "I swear", "really?"];
export const Blocos: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cheio = at("est déjà rempli de mots");
  const salto = at("Et c'est là que tu commences à sentir");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="grâce à la fluidité essentielle" top={150}>
        <Slot itens={[[0, <TK t="Chaque nouvel épisode" d={0} size={110} />], [cheio, <Titulo size={110}>te dit déjà <span style={{ color: VERM }}>quelque chose</span></Titulo>], [salto, <Titulo size={110}>Un <span style={{ color: VERM }}>bond énorme</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}>
        <Painel w={980} pad={40}>
          <Rotulo cor="#fff" size={34} style={{ textAlign: "left", marginBottom: 26 }}>Épisode 2 · ce qu'il y a dedans</Rotulo>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {BLOCOS.map((b, i) => {
              const novo = i === 5 || i === 10;
              const on = f >= cheio + i * 3 && !novo;
              return <div key={b} style={{ fontFamily: FONTE.sans, fontWeight: 700, fontSize: 56, padding: "16px 28px", borderRadius: 20, background: on ? VERM : "rgba(255,255,255,.07)", color: on ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>{b}</div>;
            })}
          </div>
        </Painel>
      </Meio>
      <Meio top={1480} style={{ gap: 18 }}>
        <Slot itens={[
          [at("de mots, d'expressions et de blocs"), <Sub size={60}>mots, expressions, blocs de conversation</Sub>],
          [at("que tu as entraînés dans le précédent"), <div style={{ display: "flex", gap: 30, alignItems: "center" }}><Chip size={50} cor="#fff" fundo={ROXO} borda={ROXO}>déjà entraîné</Chip><Chip size={50} cor={CINZA}>nouveau</Chip></div>],
        ]} />
      </Meio>
    </Tela>
  );
};

// cientos de alumnos
export const Centenas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Fluency Route aujourd'hui" top={130}><TK t="Des *centaines* d'élèves partout dans le monde" d={0} size={86} /></Cabeca>
      <Meio top={500}><Mapa d={0} pinos={pinosMundo(at("partout dans le monde") - 6, 5)} /></Meio>
      <Meio top={1160}>
        <Slot itens={[
          [at("qui sont en train de débloquer"), <Coment user="edwilsontoledo4499" likes={5} size={54} texto={<>J'ai appris la guitare tout seul et c'est exactement comme tu dis. <B>Mes oreilles ont été mes professeurs.</B></>} />],
          [at("d'intégrer la langue"), <Coment user="thimdk6" likes={1} size={54} texto={<>Ce cours, ce n'est pas que de l'anglais, <B>c'est une leçon d'apprentissage.</B> TRÈS BIEN !</>} />],
        ]} />
      </Meio>
      <Meio top={1690}><Reveal d={at("qui sont en train de débloquer")}><Rotulo cor={CINZA} size={30}>vrais commentaires · traduits</Rotulo></Reveal></Meio>
    </Tela>
  );
};
