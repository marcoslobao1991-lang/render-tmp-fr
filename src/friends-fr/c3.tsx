// LOTE 3 — PREUVE + OFFRE (VSL Friends FRANCE): ce qu'apporte l'entraînement, l'app en action (oreille et parole), prix 97 € paiement unique, phases.
// Base: netflix-trick/c3.tsx. El app aparece RECREADO en código (AppOuvido/AppFala/AppSeries en español, serie Friends) dentro del iPhone: la grabación real tiene la interfaz en portugués.
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, useLin, useNa } from "./tema";
import { useTx, ROXO, useAt, TK, Player, Clipe, Chip, Giga, Riscado, Barra, Cabeca, Meio, Sub, Coment, Painel, AudioMsg, Botao, Item, AppOuvido, AppFala, AppSeries, SERIES, VERM, VERDE, CINZA } from "./kit";
import { ALUNO } from "./legenda";
import { INS } from "./cortes";
import { PRECO } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `${PRECO} €`;
// iPhone con el app: troca de tela en cada palabra (corte seco, sin animar de nuevo)
const Tel: React.FC<{ w?: number; children: React.ReactNode }> = ({ w = 560, children }) => <Celular w={w} seco>{children}</Celular>;

// el audio REAL del alumno (portugués, subtítulo grande en español). La frase "Mira lo que este alumno…" es AVATAR.
export const Aluno: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const na = useNa(de);
  const f = useCurrentFrame();
  const ini = na(INS[0]), fim = na(INS[1]);
  const p = interpolate(f, [ini, fim], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const toca = f >= ini && f < fim;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="après avoir commencé l'entraînement concentré" top={150}>
        <Slot itens={[[0, <TK t="Ce que *cet élève* nous a envoyé" d={0} size={100} />], [ini, <Titulo size={100}>Il a quitté son <span style={{ color: VERM }}>école d'anglais</span> aux États-Unis</Titulo>]]} />
      </Cabeca>
      <Meio top={560}><AudioMsg p={p} tocando={toca} /></Meio>
      <Meio top={960} style={{ gap: 22 }}>
        {f < ini ? (
          <>
            <Reveal d={at("él vive en Estados Unidos")}><Chip size={58}>il vit aux <B>États-Unis</B></Chip></Reveal>
            <Reveal d={at("y estaba tomando clases presenciales")}><Chip size={58}>il prenait des <B cor={VERM}>cours en présentiel</B> là-bas</Chip></Reveal>
          </>
        ) : (
          <div style={{ width: 980, minHeight: 420, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Slot itens={ALUNO.map(([a, , tx]) => [na(a), <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 100, lineHeight: 1.06, letterSpacing: -4, color: "var(--tx)", textAlign: "center", textWrap: "balance" } as React.CSSProperties}>“{tx}”</div>] as [number, React.ReactNode])} />
          </div>
        )}
      </Meio>
      {f >= ini && <Meio top={1480}><Rotulo cor={CINZA} size={32}>vrai audio · traduit</Rotulo></Meio>}
    </Tela>
  );
};

// es solo un ejemplo
export const Exemplo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="et ce n'est qu'un exemple" top={150}>
        <Slot itens={[[0, <TK t="Les messages qu'on *reçoit*" d={0} size={108} />], [at("Et ça peut t'arriver à toi aussi"), <Titulo size={108}>Ça peut t'arriver <span style={{ color: VERM }}>à toi</span> aussi</Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [0, <Coment user="cristina_b123santos" likes={4} size={62} texto={<>La meilleure vidéo que j'aie vue sur comment apprendre une langue. <B>C'est la pure vérité.</B></>} />],
          [at("quand ils commencent à sentir leur progression"), <Coment user="alexandredantas89" likes={1} size={66} texto={<>J'ai fait le même chemin pour apprendre ! Cette technique <B>a très bien marché.</B></>} />],
          [at("Et ça peut t'arriver à toi aussi") + 20, <Coment user="celsorocha514" likes={4} size={66} texto={<>Excellent. Ce que j'ai appris avec des films, <B>je ne l'ai jamais oublié.</B></>} />],
        ]} />
      </Meio>
      <Meio top={1380}><Rotulo cor={CINZA} size={32}>vrais commentaires · traduits</Rotulo></Meio>
    </Tela>
  );
};

// qué esperar del entrenamiento
export const OQue: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={470} style={{ gap: 50 }}>
        <Rotulo cor="#fff" size={36}>tu te demandes peut-être</Rotulo>
        <Pop d={at("d'accord, mais qu'est-ce que je peux attendre") - 4} from={0.85}><Giga size={160} cor="#fff" style={{ lineHeight: 1 }}>Qu'est-ce que<br />je reçois ?</Giga></Pop>
        <Reveal d={at("de l'entraînement Fluency Route")}><Sub size={66} cor="#fff">dans l'entraînement <B>Fluency Route</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// una meta clara: los 5 primeros episodios y discursos
export const MetaClara: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cinco = at("tes cinq premiers épisodes");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="d'abord" top={150}>
        <Slot itens={[[0, <TK t="Un objectif réel, clair et *solide*" d={0} size={104} />], [at("te fait sentir ta progression chaque jour"), <Titulo size={104}>Une progression que tu <span style={{ color: VERM }}>sens</span> chaque jour</Titulo>], [cinco - 40, <Titulo size={100}>Tes <span style={{ color: VERM }}>5 premiers épisodes</span> et discours</Titulo>], [at("Parce qu'après ça"), <Titulo size={100}>Ton oreille ne sera <span style={{ color: VERM }}>plus jamais la même</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600}>
        <div style={{ display: "flex", gap: 20 }}>
          {[1, 2, 3, 4, 5].map((n) => {
            const d = cinco + (n - 1) * 6;
            const on = f >= d;
            return (
              <div key={n} style={{ width: 176, height: 300, borderRadius: 26, background: on ? VERM : "#15171C", border: `1.5px solid ${on ? VERM : "var(--tr)"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <div style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 40, letterSpacing: 3, color: on ? "#fff" : CINZA }}>EP</div>
                <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: on ? "#fff" : CINZA }}>{n}</div>
              </div>
            );
          })}
        </div>
      </Meio>
      <Meio top={1010} style={{ gap: 26 }}>
        <Reveal d={at("100 % en anglais", de + 8)}><Chip size={66}>100 % en anglais</Chip></Reveal>
        <Reveal d={at("sans sous-titres", de + 8)}><Chip size={66} cor="#fff" fundo={ROXO} borda={ROXO}>sans sous-titres</Chip></Reveal>
      </Meio>
    </Tela>
  );
};

// y es solo el comienzo: series, discursos, bloques
const CartaoSerie: React.FC<{ fundo: string; nome: string }> = ({ fundo, nome }) => (
  <div style={{ position: "relative", width: 1000, height: 250, borderRadius: 30, overflow: "hidden", background: "#000", boxShadow: "0 0 0 1.5px rgba(255,255,255,.14)" }}>
    <Img src={staticFile(`img/${fundo}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.1) 78%)" }} />
    <div style={{ position: "absolute", left: 44, bottom: 40, fontFamily: FONTE.tit, fontWeight: 800, fontSize: 80, letterSpacing: -3, color: "#fff" }}>{nome}</div>
    <div style={{ position: "absolute", left: 46, top: 38, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: "rgba(255,255,255,.85)" }}>SAISONS COMPLÈTES</div>
  </div>
);
export const Conteudo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const sr = at("tu vas avoir accès à toutes les saisons");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="et ce n'est que le début" top={150}>
        <Slot itens={[
          [0, <TK t="L'entraînement *ne s'arrête pas*" d={0} size={100} />],
          [sr, <Titulo size={106}>Saisons <span style={{ color: VERM }}>complètes</span></Titulo>],
          [at("des discours entiers prêts"), <Titulo size={110}>Discours <span style={{ color: VERM }}>entiers</span></Titulo>],
          [at("les principaux blocs essentiels"), <Titulo size={106}>Les <span style={{ color: VERM }}>blocs essentiels</span></Titulo>],
          [at("et tout le matériel qui va"), <Titulo size={100}>La fluidité essentielle en <span style={{ color: VERM }}>temps record</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c0" ini={6} w={1000} barra={null} />],
          [sr, (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
              <div style={{ display: "flex", gap: 24 }}>
                {SERIES.map(([img, nome], i) => <Pop key={nome} d={sr + i * 6} from={0.85}><div style={{ width: 310, height: 465, borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 60px -24px rgba(0,0,0,.6)", transform: `rotate(${(i - 1) * 2}deg)` }}><Img src={staticFile(`img/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div></Pop>)}
              </div>
              <Pop d={sr + 20}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>saisons complètes</Chip></Pop>
            </div>
          )],
          [at("des discours entiers prêts"), <Clipe nome="discurso" w={1000} h={760} rot="prêts à être entraînés" seg={4} />],
          [at("les principaux blocs essentiels"), (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, width: 980 }}>
              {["what's up?", "I have to", "let's go", "come on", "no way", "the thing is", "really?", "right now"].map((b) => <Chip key={b} size={70}>{b}</Chip>)}
            </div>
          )],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo dentro del app: el APP HACIENDO (repetición, repaso, guion EN/ES, audios, clases, organizado)
export const AppEntrega: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const cont = at("avec du matériel de répétition continue"), esp = at("du matériel de répétition espacée"), gui = at("des scripts complets en anglais"), es = at("et en français", de + 5), aud = at("des audios d'entraînement"), cls = at("et des cours complémentaires"), org = at("Et le meilleur : tout est organisé");
  const tela = f >= org ? <AppSeries d={org} /> : f >= cls ? <AppSeries d={cls} /> : f >= aud ? <AppOuvido clip="c4" d={aud} n={6} ouvido={6} nota={3} /> : f >= es ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="en" /> : f >= gui ? <AppOuvido clip="c1" d={gui} n={2} ouvido={2} modo="es" /> : f >= esp ? <AppOuvido clip="c2" d={esp} n={3} ouvido={3} nota={2} /> : f >= cont ? <AppOuvido clip="c1" d={cont} n={1} /> : <AppSeries d={0} />;
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="dans l'app Fluency Route" top={130}>
        <Slot itens={[
          [0, <TK t="Tout, *dans une seule app*" d={0} size={100} />],
          [cont, <Titulo size={100}>Répétition <span style={{ color: VERM }}>continue</span></Titulo>],
          [esp, <Titulo size={100}>Répétition <span style={{ color: VERM }}>espacée</span></Titulo>],
          [gui, <Titulo size={96}>Scripts <span style={{ color: VERM }}>en anglais et en français</span></Titulo>],
          [aud, <Titulo size={100}>Audios <span style={{ color: VERM }}>d'entraînement</span></Titulo>],
          [cls, <Titulo size={100}>Cours <span style={{ color: VERM }}>complémentaires</span></Titulo>],
          [org, <Titulo size={100}>Étape par étape. <span style={{ color: VERM }}>Sans détour.</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={420}><Tel>{tela}</Tel></Meio>
    </Tela>
  );
};

// el plan de vuelo: cruzaste la línea, no se detiene
export const PlanoVoo: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const cruza = at("tu franchis cette ligne");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="c'est ton" top={150}><TK t="Plan de vol vers la *fluidité essentielle*" d={0} size={100} /></Cabeca>
      <div style={{ position: "absolute", left: 80, top: 560, width: 920, height: 760 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, borderTop: "5px dashed var(--tr)" }} />
        <div style={{ position: "absolute", right: 0, top: 236, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: "var(--tx)" }}>FLUIDITÉ ESSENTIELLE</div>
        <div style={{ position: "absolute", left: 0, bottom: -60, fontFamily: FONTE.mono, fontWeight: 600, fontSize: 38, letterSpacing: 3, color: CINZA }}>AUJOURD'HUI</div>
        <Traco d={6} dur={cruza - 6} w={16} cor={VERM} path="M0,740 C260,730 420,600 560,360 S760,60 900,10" />
        <Pop d={cruza} style={{ position: "absolute", left: 540, top: 260 }}><div style={{ width: 80, height: 80, borderRadius: "50%", background: "#fff", border: `12px solid ${VERM}`, boxSizing: "border-box" }} /></Pop>
      </div>
      <Meio top={1420}><Reveal d={at("tu entres dans un cycle de progression")}><Sub size={66}>un cycle de progression qui <B cor={VERM}>ne s'arrête plus</B></Sub></Reveal></Meio>
    </Tela>
  );
};

// entrenamiento de HABLA: graba, compara, nota de la IA por palabra
const FALA: [string, number][] = [["There's", 92], ["nothing", 88], ["to", 95], ["tell,", 64], ["it's", 90], ["just", 86], ["some", 91], ["guy", 70], ["I", 96], ["work", 84], ["with.", 93]];
export const Fala: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("où tu peux enregistrer ta voix"), nota = at("un retour sur ta prononciation par intelligence");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="on ne va pas s'arrêter là" top={130}>
        <Slot itens={[
          [0, <TK t="Entraîne aussi ta *parole*" d={0} size={100} />],
          [at("C'est pour ça que, dans notre application"), <Titulo size={98}>Prononciation et <span style={{ color: VERM }}>conversation</span></Titulo>],
          [grava, <Titulo size={104}>Enregistre <span style={{ color: VERM }}>ta voix</span></Titulo>],
          [at("et la comparer à la voix originale"), <Titulo size={100}>Compare-la à <span style={{ color: VERM }}>l'original</span></Titulo>],
          [nota - 20, <Titulo size={100}>Retour par <span style={{ color: VERM }}>IA</span></Titulo>],
          [at("où tu es bon"), <Titulo size={100}>Où tu es <span style={{ color: VERDE }}>bon</span></Titulo>],
          [at("et où tu dois t'améliorer"), <Titulo size={100}>Et où <span style={{ color: "#F5A524" }}>progresser</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={440}><Tel w={600}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Shadowing: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const um = at("Comme ça, tu commences à voir");
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="entraînements de shadowing" top={130}>
        <Slot itens={[
          [0, <TK t="Avec les *mêmes épisodes*" d={0} size={104} />],
          [um, <Titulo size={104}>L'un <span style={{ color: VERM }}>aide l'autre</span></Titulo>],
          [at("Et tout est pensé autour de l'anglais essentiel"), <Titulo size={104}>Pensé pour <span style={{ color: VERM }}>l'anglais essentiel</span></Titulo>],
          [at("et qui va te donner l'élan"), <Titulo size={100}>L'élan pour apprendre <span style={{ color: VERM }}>beaucoup plus vite</span></Titulo>],
        ]} />
      </Cabeca>
      <div style={{ position: "absolute", left: 40, top: 500, display: "flex", gap: 40, alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppOuvido clip="c1" d={0} n={1} ouvido={1} modo="es" /></Tel><Rotulo cor="#fff" size={36}>ton oreille</Rotulo></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Tel w={480}><AppFala clip="c1" d={0} grava={10} nota={um} palavras={FALA} /></Tel><Rotulo cor="#fff" size={36}>ta parole</Rotulo></div>
      </div>
    </Tela>
  );
};

// por qué tanta gente sigue estancada durante años
const Caro: React.FC<{ rot: string; valor: string; un?: string; linha: React.ReactNode }> = ({ rot, valor, un, linha }) => (
  <Painel w={980} pad={56}>
    <Rotulo cor={CINZA} size={34} style={{ textAlign: "left" }}>{rot}</Rotulo>
    <div style={{ display: "flex", alignItems: "baseline", gap: 18, margin: "24px 0 20px" }}>
      <div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 112, letterSpacing: -5, lineHeight: 1, color: "var(--tx)", whiteSpace: "nowrap" }}>{valor}</div>
      {un && <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 56, color: CINZA }}>{un}</div>}
    </div>
    <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 58, lineHeight: 1.18, color: "var(--tx2)" }}>{linha}</div>
  </Painel>
);
export const Travados: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="regarde autour de toi" top={150}>
        <Slot itens={[[0, <TK t="Pourquoi tant de gens restent *bloqués*" d={0} size={96} />], [at("Et ce n'est pas un manque d'effort"), <Titulo size={108}>Ce n'est pas un manque <span style={{ color: CINZA }}>d'effort</span></Titulo>], [at("c'est un manque de la bonne méthode"), <Titulo size={108}>C'est la <span style={{ color: VERM }}>méthode</span></Titulo>]]} />
      </Cabeca>
      <Meio top={640}>
        <Slot itens={[
          [at("Des cours traditionnels qui coûtent"), <Caro rot="cours traditionnels" valor="100–150 €" un="/ mois" linha={<>pendant des <B>années</B>, à apprendre des règles inutiles</>} />],
          [at("Ou des cours en présentiel qui"), <Caro rot="cours en présentiel" valor="Du nouveau" linha={<>chaque semaine, sans maîtriser <B>les bases</B></>} />],
          [at("Ou pire, des gens qui ont déjà dépensé"), <Caro rot="cours et séjours linguistiques" valor="5–10 000 €" linha={<>et qui <B>bloquent</B> encore pour commander un café</>} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// podríamos cobrar 3 mil (25/11: o "no vas a pagar 3 mil / 1.500" foi pra Baixa, em c3b.tsx, depois da pilha e do avatar "compromiso")
export const Poderia: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="on pourrait faire payer" top={150}>
        <Slot itens={[
          [0, <TK t="Pour une méthode qui *marche vraiment*" d={at("pour une méthode qui marche vraiment") - 10} size={100} />],
          [at("Un résultat solide"), <Titulo size={100}>Que tu sens dans <span style={{ color: VERM }}>l'oreille</span> et dans <span style={{ color: VERM }}>la bouche</span></Titulo>],
          [at("ça vaudrait quand même chaque centime"), <Titulo size={104}>Ça vaudrait <span style={{ color: VERM }}>chaque centime</span></Titulo>],
        ]} />
      </Cabeca>
      <Meio top={640} style={{ gap: 50 }}>
        <Pop d={at("faire payer 1 000")} from={0.8}><Giga size={170} cor="#fff" style={{ whiteSpace: "nowrap" }}>2 000 €</Giga></Pop>
      </Meio>
    </Tela>
  );
};
export const Preco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const menos = at("Moins qu'un seul mois de cours");
  const v = useLin(at("Oui, c'est ça.") + 6, 16);
  return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={230} style={{ gap: 10 }}>
        <Rotulo cor="#fff" size={36}>l'entraînement complet</Rotulo>
        <Pop d={at("pour un paiement unique") + 14} from={0.7}><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 18, whiteSpace: "nowrap" }}><Giga size={400} cor="#fff" style={{ lineHeight: 1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 120, color: "#fff", marginTop: 48, marginLeft: -60 }}>€</span></div></Pop>
        <Reveal d={at("pour un paiement unique")}><div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 84, letterSpacing: -3, color: "var(--tx)" }}>paiement unique</div></Reveal>
      </Meio>
      <Meio top={1060} style={{ gap: 26 }}>
        <Reveal d={at("Oui, c'est ça.")}>
          <div style={{ width: 940, background: "rgba(0,0,0,.28)", borderRadius: 30, padding: "40px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}>
            {[["un mois de cours traditionnel", 1, "100–150 €", "var(--tr)"], ["ton entraînement complet", PRECO / 150, USD, "#fff"]].map(([r, w, val, cor]) => (
              <div key={r as string}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTE.sans, fontWeight: 700, fontSize: 42, color: "var(--tx)", marginBottom: 12 }}><span>{r}</span><span style={{ whiteSpace: "nowrap" }}>{val}</span></div>
                <Barra leitura={false} v={(w as number) * v} w={852} h={38} cor={cor as string} fundo="rgba(0,0,0,.25)" />
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal d={menos}><Sub size={56} cor="#fff">moins qu'<B>un seul mois</B> de cours traditionnel</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// no estás comprando un curso
export const NaoCurso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nc = at("tu n'achètes pas un cours");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={`pour ${USD}`} top={150}><Titulo size={108}>Tu n'achètes pas <Riscado d={nc + 18} h={14}>un cours</Riscado></Titulo></Cabeca>
      <Meio top={620} style={{ gap: 26 }}>
        <Item d={at("Tu reçois tous les entraînements")} size={58}>Tous les <B cor={VERM}>entraînements concentrés</B> dont tu as besoin</Item>
        <Item d={at("et tu nous engages comme ton Personal")} size={60}>Ton <B cor={VERM}>Personal English Trainer</B></Item>
        <Item d={at("Dans une méthode d'entraînement")} size={58}>Avec toi jusqu'à la <B cor={VERM}>fluidité essentielle</B></Item>
        <Item d={at("Et tout en suivant les phases naturelles")} size={58}>En suivant les <B cor={VERM}>phases naturelles</B> de ta progression</Item>
      </Meio>
    </Tela>
  );
};

// clic en el botón
export const Clique: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="inscris-toi maintenant" top={150}><TK t="Clique sur le *bouton ci-dessous*" d={0} size={116} /></Cabeca>
      <Meio top={600} style={{ gap: 40 }}>
        <svg width="140" height="220" viewBox="0 0 70 110" style={{ transform: `translateY(${Math.sin(f / 5) * 14}px)` }}><path d="M35 6v86M8 66l27 30 27-30" fill="none" style={{ stroke: VERM }} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <Botao seta={false} />
      </Meio>
      <Meio top={1190}>
        <Reveal d={at("tu seras redirigé vers Hotmart")}>
          <Painel w={940} pad={46} style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--tx)" }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z" /></svg>
            <div>
              <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", letterSpacing: -2 }}>Paiement sécurisé · Hotmart</div>
              <div style={{ fontFamily: FONTE.sans, fontWeight: 600, fontSize: 44, color: CINZA, marginTop: 8 }}>l'une des plus grandes plateformes de produits numériques au monde</div>
            </div>
          </Painel>
        </Reveal>
      </Meio>
    </Tela>
  );
};

// las 3 fases
const Abas: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ display: "flex", gap: 16 }}>
    {[1, 2, 3].map((i) => <div key={i} style={{ fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 3, padding: "16px 36px", borderRadius: 60, background: i === n ? VERM : "rgba(255,255,255,.07)", color: i === n ? "#fff" : CINZA, border: "1.5px solid var(--tr)" }}>PHASE {i}</div>)}
  </div>
);
export const Fases: React.FC<CP> = () => (
  <Tela fundo={FUNDO_QUENTE}>
    <Meio top={520} style={{ gap: 50 }}>
      <Rotulo cor="#fff" size={36}>ce que tu reçois aujourd'hui</Rotulo>
      <Giga size={200} cor="#fff" style={{ lineHeight: 0.98 }}>3 phases</Giga>
      <Abas n={0} />
    </Meio>
  </Tela>
);
export const Fase1: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const proc = at("Ici, tu commences le processus"), ref = at("Ton oreille va être affinée");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={1} />
        <Slot itens={[[0, <TK t="Entraînements de *l'oreille*" d={0} size={104} />], [proc, <Titulo size={100}>Débloque ton <span style={{ color: VERM }}>listening</span></Titulo>], [ref, <Titulo size={92}>Jusqu'à ce que ça ne paraisse plus <span style={{ color: VERM }}>trop rapide</span></Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}>{f >= ref ? <AppOuvido clip="c2" d={ref} n={3} ouvido={3} modo="es" /> : f >= proc ? <AppOuvido clip="c1" d={proc} n={1} nota={2} /> : <AppSeries d={0} />}</Tel></Meio>
    </Tela>
  );
};
export const Fase2: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const grava = at("où tu vas littéralement imiter"), nota = at("avec retour sur la prononciation en temps réel");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={2} />
        <Slot itens={[[0, <TK t="Entraînements de la *parole*" d={0} size={104} />], [at("C'est le moment de débloquer ta bouche"), <Titulo size={100}>Débloque ta <span style={{ color: VERM }}>bouche</span></Titulo>], [grava, <Titulo size={100}>Imite comment parlent les <span style={{ color: VERM }}>natifs</span></Titulo>], [at("Pour sortir la phrase entière"), <Titulo size={100}>La phrase entière, en <span style={{ color: VERM }}>automatique</span></Titulo>], [nota - 30, <Titulo size={100}>Retour par <span style={{ color: VERM }}>IA</span> en temps réel</Titulo>]]} />
      </Meio>
      <Meio top={520}><Tel w={560}><AppFala clip="c1" d={0} grava={grava} nota={nota} palavras={FALA} /></Tel></Meio>
    </Tela>
  );
};
export const Fase3: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const nada = at("C'est à ce moment-là que l'anglais");
  return (
    <Tela fundo={FUNDO}>
      <Meio top={110} style={{ gap: 24 }}>
        <Abas n={3} />
        <Slot itens={[[0, <TK t="La route vers *l'immersion*" d={0} size={106} />], [at("tu t'ouvres à ce que tu aimes vraiment"), <Titulo size={100}>Vers ce que tu <span style={{ color: VERM }}>aimes</span></Titulo>], [at("tout sans sous-titres"), <Titulo size={106}>Tout <span style={{ color: VERM }}>sans sous-titres</span></Titulo>], [at("D'une façon où tu peux"), <Titulo size={100}>Dans ton <span style={{ color: VERM }}>quotidien</span></Titulo>], [nada, <Titulo size={82}>On ne dirait même plus que tu <Riscado d={nada + 30}>étudies</Riscado></Titulo>]]} />
      </Meio>
      <Meio top={560}>
        <Slot itens={[
          [0, <Player clip="c3" w={1000} barra={null} />],
          [at("Des films, des séries, des podcasts"), <Clipe nome="tv" w={1000} h={800} rot="des films" seg={2} />],
          [at("des séries, des podcasts"), <Player clip="c0" ini={10} w={1000} tag="des séries" barra={null} />],
          [at("des podcasts, tout sans"), <Clipe nome="fone" w={1000} h={800} rot="podcasts" seg={3} pos="50% 30%" />],
          [at("D'une façon où tu peux"), <Clipe nome="celular2" w={1000} h={800} rot="ce que tu adores" seg={8} />],
        ]} />
      </Meio>
    </Tela>
  );
};

// el acceso completo
export const Acesso: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const inc = at("Et tout est déjà inclus");
  if (f >= inc) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={420} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>tout ça, déjà inclus</Rotulo>
        <Pop d={at("pour un paiement unique", de + 10)} from={0.7}><div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 18, whiteSpace: "nowrap" }}><Giga size={400} cor="#fff" style={{ lineHeight: 1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 120, color: "#fff", marginTop: 48, marginLeft: -60 }}>€</span></div></Pop>
        <div style={{ fontFamily: FONTE.tit, fontWeight: 700, fontSize: 84, letterSpacing: -3, color: "var(--tx)" }}>paiement unique</div>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="dans l'app Fluency Route" top={150}><TK t="Ton *accès complet*" d={0} size={120} /></Cabeca>
      <Meio top={500} style={{ gap: 22 }}>
        <Item d={at("avec tout le matériel organisé")} size={58}>Tout le matériel, organisé</Item>
        <Item d={at("des séries complètes comme Friends")} size={62}>Friends</Item>
        <Item d={at("Two and a Half Men")} size={62}>Two and a Half Men</Item>
        <Item d={at("How I Met Your Mother")} size={62}>How I Met Your Mother</Item>
        <Item d={at("et en plus intégré à l'intelligence")} size={58}>Intégré à l'<B cor={VERM}>IA</B></Item>
      </Meio>
    </Tela>
  );
};
