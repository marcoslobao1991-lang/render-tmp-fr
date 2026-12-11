// LOTE 1 — LEAD + PRÉSENTATION (VSL Friends FRANCE, Manuela). Base: Netflix Trick (mesma copy da /friends BR) com o kit Friends da BR2.
// Uma ideia por quadro; o que é dito em sequência TROCA no mesmo lugar. Frases de at() = texto EXATO do roteiro em francês.
import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Chave, Visto, Seta, Conta, useLin, useP } from "./tema";
import { EsforcoEps, Mapa, pinosMundo, TK, Player, SubES, SubCola, useClipT, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Rosca, VERM, CINZA, CLIPS, ROXO, useAt } from "./kit";

// HOOK: a cena real de Friends já tocando no frame 0, legenda acendendo na fala
export const Hook: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const { tc } = useClipT("c1", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="l'astuce toute simple" top={170} gap={10}>
        <TK t="L'anglais avec *Friends*" d={0} size={110} />
      </Cabeca>
      <Meio top={470}><Player clip="c1" d={-1} w={1000} barra={tc / CLIPS.c1.dur} sub={<SubES clip="c1" tc={tc} size={48} />} /></Meio>
      <Meio top={1120}>
        <Slot itens={[
          [at("pendant que tu fais autre chose"), <Clipe nome="dirigir" w={1000} h={520} rot="pendant que tu conduis" seg={3} />],
          [at("dans ta journée"), <Clipe nome="bike" w={1000} h={520} rot="pendant ton sport" seg={3} />],
          [at("juste avec tes écouteurs"), <Clipe nome="fone" w={1000} h={520} rot="juste avec tes écouteurs" seg={4} pos="50% 30%" />],
        ]} />
      </Meio>
    </Tela>
  );
};

// la traduction mentale se coupe
export const Traducao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const off = at("tu coupes la traduction mentale");
  const on = 1 - useLin(off, 7);
  const apagado = f >= off + 4;
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="pourquoi ça marche" top={150}>
        <TK t="Traduction mentale" d={0} size={104} />
        <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 14 }}>
          <Chave on={on} w={300} corOn={CINZA} />
          <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 64, letterSpacing: 6, color: apagado ? VERM : CINZA }}>{apagado ? "OFF" : "ON"}</div>
        </div>
      </Cabeca>
      <Meio top={720} style={{ gap: 0 }}>
        <Chip size={76} fundo="#15171C">it's just some guy</Chip>
        <div style={{ height: 300, position: "relative", width: 900, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ position: "absolute", left: 449, top: 12, width: 4, height: 276, background: apagado ? VERM : "var(--tr)" }} />
          <div style={{ position: "relative", opacity: apagado ? 0.35 : 1 }}>
            <Chip size={50} cor={CINZA} fundo="#0E1014" borda="var(--tr)"><Riscado d={off + 2}>traduire en français d'abord</Riscado></Chip>
          </div>
        </div>
        <Pop d={at("acquérir la langue")}><Chip size={76} fundo={ROXO} borda={ROXO} cor="#fff">tu comprends, tout simplement</Chip></Pop>
      </Meio>
      <Meio top={1480}><Reveal d={at("acquérir la langue pour de vrai", de, true) - 22}><Sub size={58}>Ton cerveau <span style={{ color: "var(--tx)", fontWeight: 800 }}>acquiert</span> la langue</Sub></Reveal></Meio>
    </Tela>
  );
};

// la même scène encore: l'oreille s'affine
export const Repeticao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fim = at("de mieux en mieux", de, true);
  const claro = interpolate(f, [0, fim], [0, 1], { extrapolateRight: "clamp" });
  const { tc } = useClipT("c2", 0);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="répétition" top={150}><TK t="La même scène. *Encore.*" d={0} size={104} /></Cabeca>
      <Meio top={520}><Player clip="c2" w={1000} rep barra={tc / CLIPS.c2.dur} sub={<SubCola clip="c2" claro={claro} size={46} />} /></Meio>
      <Meio top={1190} style={{ gap: 26 }}>
        <Rotulo cor={CINZA} size={34}>ce que ton oreille capte</Rotulo>
        <Barra v={0.1 + claro * 0.86} w={900} h={34} />
        <Giga size={210}><Conta d={0} dur={fim} de={10} ate={96} sufixo="%" /></Giga>
      </Meio>
    </Tela>
  );
};

// l'anglais embrouillé: tout collé → se sépare
export const Embolado: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const some = at("disparaît");
  const p = useP(some, 12);
  const corre = interpolate(f, [0, some], [60, -2300], { extrapolateRight: "clamp" });
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot={f < some ? "l'anglais pour toi aujourd'hui" : "après l'astuce"} rotCor="#fff" top={150}>
        {f < some ? <TK t="Tout *embrouillé*" d={0} size={124} acento="#fff" /> : <Pop d={some}><Titulo size={124}>Limpide</Titulo></Pop>}
      </Cabeca>
      {f < some ? (
        <>
          <div style={{ position: "absolute", top: 640, left: corre, whiteSpace: "nowrap", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 210, letterSpacing: -10, color: "var(--tx)", filter: "blur(5px)" }}>theresnothingtotellitsjustsomeguyiworkwith</div>
          <Meio top={1010}><Slot itens={[[at("tout collé"), <Chip size={60} fundo="rgba(0,0,0,.4)">tout collé</Chip>], [at("beaucoup trop vite"), <Chip size={60} fundo="rgba(0,0,0,.4)">beaucoup trop vite</Chip>]]} /></Meio>
        </>
      ) : (
        <div style={{ position: "absolute", left: "50%", top: 600, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          {["There's nothing", "to tell,", "it's just some guy", "I work with."].map((l, i) => {
            const q = interpolate(p, [i * 0.14, i * 0.14 + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={i} style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 104, letterSpacing: -4, lineHeight: 1.04, whiteSpace: "nowrap", color: "var(--tx)", opacity: q, transform: `translateX(${(1 - q) * -40}px)` }}>{l}</div>;
          })}
        </div>
      )}
    </Tela>
  );
};

// le premier objectif: 1 épisode, 100 % en anglais, sans sous-titres
export const PrimeiroEp: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const sem = at("sans sous-titres");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ton premier objectif" top={150}><TK t="Ton premier *épisode*" d={0} size={112} /></Cabeca>
      <Meio top={500}>
        <Player clip="c0" ini={2} w={1000} tag="Épisode 1" barra={null}>
          {f >= sem && <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center" }}><Pop d={sem}><Chip size={46} fundo="rgba(0,0,0,.72)" cor="#fff">sous-titres : OFF</Chip></Pop></div>}
        </Player>
      </Meio>
      <Meio top={1130} style={{ gap: 8 }}>
        <Pop d={at("100 % en anglais")}><Giga size={300}><Conta d={at("100 % en anglais")} dur={16} ate={100} sufixo="%" /></Giga></Pop>
        <Slot itens={[
          [at("en anglais", de + 2), <Sub size={64}>en anglais</Sub>],
          [sem, <Sub size={64}>sans sous-titres</Sub>],
          [at("en quelques jours"), <Sub size={72}><span style={{ color: VERM, fontWeight: 800 }}>des jours</span>, pas des <Riscado d={at("pas en quelques années")}>années</Riscado></Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// élèves qui ont laissé tomber les cours en présentiel aux États-Unis
export const AulaEUA: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const larga = at("Et ils ont laissé tomber");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="nos élèves" top={150}>
        <Slot itens={[[0, <TK t="Cours en *présentiel*" d={0} size={104} />], [at("Aux États-Unis"), <Titulo size={108}>aux <span style={{ color: VERM }}>États-Unis</span></Titulo>], [larga, <Titulo size={108}><Riscado d={larga + 3}>Cours en présentiel</Riscado></Titulo>]]} />
      </Cabeca>
      <Meio top={480}>
        <div style={{ position: "relative", filter: f >= larga + 6 ? "grayscale(1) brightness(.55)" : undefined }}>
          <Clipe nome="sala2" w={1000} h={600} seg={9} />
        </div>
      </Meio>
      <Meio top={1150} style={{ gap: 30 }}>
        {f >= larga && <Seta d={larga + 4} x1={540} y1={-50} x2={540} y2={20} curva={0} cor={VERM} />}
        <Pop d={at("exactement cette astuce")}><div style={{ marginTop: 50 }}><Player clip="c1" w={640} tag="cette même astuce" barra={null} /></div></Pop>
      </Meio>
    </Tela>
  );
};

// le 2e épisode est plus facile
export const Segundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const e2 = at("le deuxième");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="ce qui se passe à l'épisode 2" top={130}>
        <Slot itens={[[0, <TK t="Épisode 1 : *tout est nouveau*" d={0} size={92} />], [e2, <Titulo size={88}>Épisode 2 : <span style={{ color: VERM }}>tu connais presque tout</span></Titulo>], [at("Ça va être beaucoup plus facile"), <Titulo size={104}>Beaucoup <span style={{ color: VERM }}>plus facile</span></Titulo>], [at("Mais vraiment beaucoup, beaucoup plus facile"), <Titulo size={100}>Beaucoup, <span style={{ color: VERM }}>beaucoup</span> plus facile</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><EsforcoEps linhas={[{ d: 0, ep: "ÉPISODE 1", v: 1, rot: "difficile" }, { d: e2, ep: "ÉPISODE 2", v: 0.42, rot: "plus facile" }, { d: at("Mais vraiment beaucoup, beaucoup plus facile"), ep: "ÉPISODE 3", v: 0.16, rot: "beaucoup plus facile" }]} /></Meio>
    </Tela>
  );
};

// tu comprends du premier coup → anglais opérationnel
export const DePrimeira: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const op = at("ton anglais est déjà complètement");
  const f = useCurrentFrame();
  return (
    <Tela fundo={f >= op ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot={f >= op ? "et quand ça arrive" : "les mots se répètent"} rotCor={f >= op ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="Compris. *Du premier coup.*" d={0} size={100} />], [op, <Titulo size={112}>Complètement opérationnel</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><Player clip="c5" w={1000} tag="première écoute" tagCor="rgba(0,0,0,.7)" barra={null} sub={<SubES clip="c5" tc={99} size={52} />} /></Meio>
      <Meio top={1230}><Pop d={at("du premier coup")}><div style={{ display: "flex", alignItems: "center", gap: 26 }}><Visto d={at("du premier coup") + 3} size={110} cor="#fff" grossura={16} /><Sub size={70} cor="#fff">tu as tout compris</Sub></div></Pop></Meio>
    </Tela>
  );
};

// ce que veut dire "opérationnel"
export const Operacional: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const dia = at("Et cette immersion");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="anglais opérationnel" top={150}><TK t="Tu peux déjà" d={0} size={112} /></Cabeca>
      <Meio top={470}>
        <Slot itens={[
          [0, <Clipe nome="tv" w={1000} h={760} rot="regarder des films sans sous-titres" seg={3} />],
          [at("discuter en anglais"), <Clipe nome="ligacao" w={1000} h={760} rot="discuter en anglais" seg={3} />],
          [at("lire des livres"), <Clipe nome="estudo" w={1000} h={760} rot="lire des livres en anglais" seg={3} />],
        ]} />
      </Meio>
      <Meio top={1330} style={{ gap: 26 }}>
        <Reveal d={dia}><Sub size={62}>plus fluide <span style={{ color: VERM, fontWeight: 800 }}>chaque jour</span></Sub></Reveal>
        <Reveal d={dia}><Barra v={useLin(dia, 80) * 0.9 + 0.1} w={900} h={30} /></Reveal>
      </Meio>
    </Tela>
  );
};

// pourquoi tu veux l'anglais
export const Metas: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const m = at("mesurer ta propre progression");
  const b = at("pour réussir un entretien");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="si tu veux" top={150}><TK t="L'anglais *pour de bon*" d={0} size={116} /></Cabeca>
      {f < b ? (
        <Meio top={640} style={{ gap: 60 }}>
          <Reveal d={m}><Sub size={60}>et mesurer chaque étape</Sub></Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {[0, 1, 2, 3].map((i) => {
              const d = m + 8 + i * 14;
              const on = f >= d;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{ width: 150, height: 8, background: on ? VERM : "var(--tr)" }} />}
                  <div style={{ width: 130, height: 130, borderRadius: "50%", border: `8px solid ${on ? VERM : "var(--tr)"}`, background: on ? VERM : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 56, color: on ? "#fff" : CINZA }}>{i + 1}</div>
                </React.Fragment>
              );
            })}
          </div>
          <Reveal d={m + 8}><Rotulo cor={CINZA} size={34}>chaque nouvel objectif atteint</Rotulo></Reveal>
        </Meio>
      ) : (
        <Meio top={470}>
          <Slot itens={[
            [b, <Clipe nome="entrevista" w={1000} h={760} rot="un entretien d'embauche" seg={3} />],
            [at("pour travailler dans une multinationale"), <Clipe nome="ligacao" w={1000} h={760} rot="une multinationale" seg={3} />],
            [at("ou même pour vivre à l'étranger"), <Clipe nome="aviao2" w={1000} h={760} rot="vivre à l'étranger" seg={4} />],
          ]} />
        </Meio>
      )}
    </Tela>
  );
};

// la seule chose qui a marché (preuve: vrais commentaires)
export const Unica: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nao = at("Et pas seulement moi");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="après tout ce que j'ai essayé" top={150}>
        <Slot itens={[[0, <TK t="La seule chose qui a *marché*" d={0} size={100} />], [nao, <Titulo size={104}>Et des <span style={{ color: VERM }}>milliers</span> d'élèves</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Giga size={170} style={{ lineHeight: 1.04 }}>fluide en<br /><span style={{ color: VERM }}>anglais</span></Giga>],
          [nao + 6, <Coment user="alexandredantas89" likes={1} size={70} texto={<>J'ai fait le même chemin pour apprendre ! Cette technique <span style={{ color: "var(--tx)", fontWeight: 800 }}>a très bien marché.</span></>} />],
          [at("qui ont appliqué ces"), <Coment user="celsorocha514" likes={4} size={70} texto={<>Excellent. Ce que j'ai appris avec des films, <span style={{ color: "var(--tx)", fontWeight: 800 }}>je ne l'ai jamais oublié.</span></>} />],
        ]} />
      </Meio>
      <Meio top={1610}><Reveal d={nao + 6}><Rotulo cor={CINZA} size={30}>vrais commentaires · traduits</Rotulo></Reveal></Meio>
      <Meio top={1215}><Mapa d={at("partout dans le monde") - 6} w={720} h={350} pinos={pinosMundo(at("partout dans le monde"), 5)} /></Meio>
    </Tela>
  );
};

// MANUELA — o começo da cena é AVATAR em tela cheia ("Un placer… adicta al inglés"). Quando ele sai (Marcos 25/11: "crachá tá zoado, mais criativo"):
// TIPOGRAFIA EM MOVIMENTO: o nome se DIGITA gigante com cursor (como uma assinatura), "PROFESORA" cai como CARIMBO na palavra, e o logo da Fluency sobe.
export const Manuela: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prof = at("Et aujourd'hui je suis professeure");
  const fr = at("chez Fluency Route");
  const ini = Math.max(0, prof - 14);
  const nome = "Manuela";
  const n = Math.max(0, Math.min(nome.length, Math.floor((f - ini) * 1.6)));
  const cursor = Math.floor(f / 8) % 2 === 0;
  const st = spring({ frame: f - prof, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  const sl = spring({ frame: f - fr, fps, config: { damping: 16, stiffness: 140, mass: 0.7 } });
  const [l1, l2] = [nome.slice(0, Math.min(n, 7)), n > 8 ? nome.slice(8, n) : ""];
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <div style={{ position: "absolute", left: 80, right: 60, top: 470 }}>
        <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: "rgba(255,255,255,.7)", marginBottom: 18, opacity: f >= ini ? 1 : 0 }}>TA PROFESSEURE</div>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 168, lineHeight: 0.94, letterSpacing: -8, color: "#fff" }}>
          {l1}{n <= 7 && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}<br />{l2}{n > 7 && n < nome.length && cursor && <span style={{ color: "#C9B8FF" }}>|</span>}
        </div>
      </div>
      {f >= prof && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(-6deg) scale(${interpolate(st, [0, 1], [2.2, 1])})`, opacity: Math.min(1, st * 2), border: "10px solid #fff", borderRadius: 26, padding: "14px 46px 18px", fontFamily: FONTE.tit, fontWeight: 800, fontSize: 112, letterSpacing: 6, color: "#fff", boxShadow: "0 30px 70px -20px rgba(0,0,0,.45)" }}>PROFESSEURE</div>
        </div>
      )}
      {f >= fr && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, transform: `translateY(${(1 - sl) * 80}px)`, opacity: sl }}>
          <Img src={staticFile("img/logo.png")} style={{ width: 120, height: 120 }} />
          <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: "#fff" }}>Fluency Route</div>
        </div>
      )}
    </Tela>
  );
};

// Fluency Route et les 90 %
export const Noventa: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const n = at("90 % du temps");
  const v = useLin(n, 24) * 0.9;
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="la première école au monde" rotCor="#fff" top={150}><TK t="Fluidité essentielle" d={at("fluidité essentielle") - 8} size={120} acento="#fff" /></Cabeca>
      <Meio top={560}>
        <Rosca v={v} size={640} cor="#fff" grossura={54}>
          <Giga size={230} cor="#fff">{Math.round(v * 100)}%</Giga>
        </Rosca>
      </Meio>
      <Meio top={1280} style={{ gap: 14 }}>
        <Reveal d={at("l'anglais le plus parlé")}><Sub size={64} cor="#fff">de l'anglais le plus parlé</Sub></Reveal>
        <Reveal d={at("dans les discours et les conversations")}><Sub size={64} cor="#fff">dans de <span style={{ fontWeight: 800 }}>vraies conversations</span></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// élèves partout dans le monde (vrais commentaires)
export const Mundo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="Fluency Route aujourd'hui" top={130}><TK t="Des élèves *partout dans le monde*" d={0} size={104} /></Cabeca>
      <Meio top={470}><Mapa d={0} pinos={pinosMundo(at("partout dans le monde") - 4, 6)} /></Meio>
      <Meio top={1130}>
        <Slot itens={[
          [at("jour après jour"), <Coment user="cristina_b123santos" likes={4} size={62} texto={<>La meilleure vidéo que j'aie vue sur comment apprendre une langue. <span style={{ color: "var(--tx)", fontWeight: 800 }}>C'est la pure vérité.</span></>} />],
          [at("et qui aujourd'hui sentent"), <Coment user="1claudiosilva" likes={3} size={62} texto={<>Excellente vidéo ! <span style={{ color: "var(--tx)", fontWeight: 800 }}>J'ai aimé la méthode.</span> Je vais le faire.</>} />],
        ]} />
      </Meio>
      <Meio top={1668}><Reveal d={at("jour après jour")}><Rotulo cor={CINZA} size={30}>vrais commentaires · traduits</Rotulo></Reveal></Meio>
    </Tela>
  );
};
