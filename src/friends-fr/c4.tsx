// LOTE 4 — GARANTIES + CLÔTURE (VSL Friends FRANCE). Base: netflix-trick/c4.tsx. Las frases "Y ahora déjame contarte algo…", "Ahora la decisión es tuya." y "Eso es todo. ¡Hasta pronto!" son AVATAR.
import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CP, FONTE, FUNDO, FUNDO_FRIO, FUNDO_QUENTE, FUNDO_VERDE, Tela, Slot, Pop, Reveal, Rotulo, Titulo, Traco, Celular, Chave, useLin } from "./tema";
import { useTx, ROXO, useAt, TK, Chip, Giga, Cabeca, Meio, Sub, Painel, Botao, Item, Selo, AppSeries, VERM, CINZA } from "./kit";
import { PRECO } from "./preco";

const B: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = "#fff" }) => { const { tx } = useTx(); return <span style={{ color: tx(cor), fontWeight: 800 }}>{children}</span>; };
const USD = `${PRECO} €`;

// lo que poca gente tiene el valor de ofrecer: salir del estancamiento, riesgo cero
export const Coragem: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mis = at("notre mission, c'est que tu sortes de la stagnation");
  const dois = at("tu as deux garanties");
  const sai = at("que tu te débloques une bonne fois");
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="chez Fluency Route" top={150}>
        <Slot itens={[[0, <TK t="Ce que peu osent *proposer*" d={0} size={104} />], [mis, <Titulo size={108}>Sortir de la <span style={{ color: VERM }}>stagnation</span></Titulo>], [at("et que tu sentes l'anglais entrer"), <Titulo size={108}>L'anglais en <span style={{ color: VERM }}>automatique</span></Titulo>], [dois, <Titulo size={116}><span style={{ color: VERM }}>2</span> garanties</Titulo>]]} />
      </Cabeca>
      {f < dois ? (
        <div style={{ position: "absolute", left: 90, top: 640, width: 900, height: 600 }}>
          <Traco d={mis} dur={24} w={16} cor={CINZA} path="M0,460 L470,460" />
          <Traco d={sai} dur={26} w={16} cor={VERM} path="M470,460 C600,460 700,300 900,40" />
          <Reveal d={mis + 10} style={{ position: "absolute", left: 0, top: 500 }}><Rotulo cor={CINZA} size={36}>la stagnation</Rotulo></Reveal>
          <Reveal d={sai + 10} style={{ position: "absolute", right: 0, top: -70 }}><Chip size={56} cor="#fff" fundo={ROXO} borda={ROXO}>déblocage</Chip></Reveal>
        </div>
      ) : (
        <Meio top={600} style={{ gap: 10 }}>
          <Rotulo cor={CINZA} size={38}>ton risque</Rotulo>
          <Pop d={at("tout simplement à zéro")} from={0.7}><Giga size={640} style={{ lineHeight: 0.95 }}>0</Giga></Pop>
        </Meio>
      )}
    </Tela>
  );
};

// garantie 1: 30 jours inconditionnelle
export const G7: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const como = at("Tu entres aujourd'hui");
  const se = at("Et si dans les trente jours");
  const volta = at("il te suffit de demander le remboursement");
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="garantie numéro un" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="Inconditionnelle" d={at("une garantie inconditionnelle") - 4} size={116} acento="#fff" />], [como, <Titulo size={110}>Teste <span style={{ color: "var(--tx)" }}>tout</span></Titulo>], [se, <Titulo size={110}>Pas pour toi ?</Titulo>], [volta, <Titulo size={104}>Ton argent remboursé</Titulo>]]} />
      </Cabeca>
      <Meio top={500}>
        {f < volta ? <Selo n={30} rot="JOURS" d={at("une garantie inconditionnelle de trente jours") - 6} /> : <Pop d={volta} from={0.8}><Giga size={330} cor="#fff" style={{ marginTop: 130 }}>100%</Giga></Pop>}
      </Meio>
      <Meio top={1200}>
        <Slot itens={[
          [como, <Sub size={70} cor="#fff">tu entres aujourd'hui</Sub>],
          [at("tu commences à regarder les cours"), <Sub size={70} cor="#fff">tu regardes les cours</Sub>],
          [at("tu découvres les entraînements concentrés"), <Sub size={70} cor="#fff">tu découvres les entraînements</Sub>],
          [at("tu accèdes à l'application"), <Sub size={70} cor="#fff">tu ouvres l'app</Sub>],
          [at("tu commences tes entraînements"), <Sub size={70} cor="#fff">tu commences à t'entraîner</Sub>],
          [se, <Sub size={66} cor="#fff">ce n'est pas pour toi</Sub>],
          [at("que tu n'as pas aimé ma façon"), <Sub size={66} cor="#fff">tu n'as pas aimé ma façon d'enseigner</Sub>],
          [at("que tu ne crois pas que ça va"), <Sub size={66} cor="#fff">tu ne crois pas que ça marche</Sub>],
          [at("ou que tu aurais préféré dépenser"), <Sub size={66} cor="#fff">tu aurais préféré une <B>pizza</B></Sub>],
          [volta, <Sub size={70} cor="#fff">de ton argent remboursé</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const SemPergunta: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const hm = at("Tu vas simplement sur la plateforme Hotmart");
  const um = at("en un seul clic");
  const f = useCurrentFrame();
  return (
    <Tela fundo={FUNDO}>
      <Meio top={330} style={{ gap: 36 }}>
        {[["Sans questions.", at("Sans questions")], ["Sans formulaire.", at("sans formulaire")], ["Sans te justifier.", at("sans avoir à te justifier")]].map(([tx, d]) => <Pop key={tx as string} d={d as number} from={0.9}><Giga size={116} style={{ lineHeight: 1 }}>{tx}</Giga></Pop>)}
      </Meio>
      <Meio top={1060} style={{ gap: 30 }}>
        <Reveal d={hm}><Rotulo cor={CINZA} size={36}>directement sur Hotmart</Rotulo></Reveal>
        <Reveal d={hm}><div style={{ width: 860, textAlign: "center", fontFamily: FONTE.tit, fontWeight: 700, fontSize: 66, color: "var(--tx)", border: `3px solid ${f >= um ? VERM : "var(--tr)"}`, background: f >= um ? VERM : "transparent", borderRadius: 30, padding: "40px 0" }}>Demander le remboursement</div></Reveal>
        <Reveal d={um}><Sub size={64}>en <B cor={VERM}>un seul clic</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// garantie 2: 90 jours d'application
export const G90: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="garantie numéro deux" rotCor="#fff" top={150}>
        <Slot itens={[[0, <TK t="On ne s'arrête *pas là*" d={0} size={104} acento="#fff" />], [at("qui ramène ton risque tout simplement à zéro"), <Titulo size={110}>Risque : <span style={{ color: "var(--tx)" }}>zéro</span></Titulo>], [at("Alors maintenant, je veux te montrer la garantie"), <Titulo size={116}>Étendue</Titulo>], [at("Pour celui qui veut vraiment entrer"), <Titulo size={104}>Pour qui <span style={{ color: "var(--tx)" }}>l'applique</span></Titulo>]]} />
      </Cabeca>
      <Meio top={520}><Selo n={90} rot="JOURS" d={at("garantie étendue de 90 jours") - 8} size={640} /></Meio>
      <Meio top={1250}>
        <Slot itens={[
          [at("et qui te montre à quel point"), <Sub size={66} cor="#fff">engagés pour <B>ta réussite</B></Sub>],
          [at("pour l'application réelle"), <Sub size={66} cor="#fff">pour l'<B>application réelle</B> du système</Sub>],
          [at("on va plus loin avec toi"), <Sub size={70} cor="#fff">on va <B>plus loin</B> avec toi</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};
export const G90cond: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const mesmo = at("et que malgré tout, dans les 90 jours");
  const dev = at("il te suffit de nous écrire");
  if (f >= dev) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={480} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>il te suffit de nous écrire</Rotulo>
        <Giga size={130} cor="#fff" style={{ lineHeight: 1.02 }}>On te rembourse<br />tout ton<br />investissement</Giga>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot={f >= mesmo ? "si dans les 90 jours tu ne sens pas" : "ta part"} top={150}>
        <Slot itens={[[0, <TK t="Si tu *fais l'entraînement*" d={0} size={104} />], [mesmo, <Titulo size={112}>…ces <span style={{ color: VERM }}>4 résultats</span></Titulo>]]} />
      </Cabeca>
      <Meio top={560} style={{ gap: 24 }}>
        {f < mesmo ? (
          <>
            <Item d={at("Si tu suis les entraînements concentrés")} size={58}>Tu suis les entraînements concentrés</Item>
            <Item d={at("que tu mets en pratique le pas à pas")} size={58}>Tu appliques le pas à pas</Item>
            <Item d={at("et que tu entraînes vraiment ton oreille")} size={58}>Tu entraînes oreille et parole avec régularité</Item>
          </>
        ) : (
          <>
            <Item d={at("que ton oreille s'est améliorée")} size={56}>Ton oreille s'est améliorée <B cor={VERM}>de façon impressionnante</B></Item>
            <Item d={at("que tu as commencé à comprendre des épisodes")} size={58}>Des épisodes <B cor={VERM}>sans sous-titres</B></Item>
            <Item d={at("que tu arrives déjà à comprendre tes premiers discours")} size={58}>Tes premiers <B cor={VERM}>discours complets</B></Item>
            <Item d={at("et que même ton anglais parlé")} size={58}>Ton anglais parlé coule <B cor={VERM}>naturellement</B></Item>
          </>
        )}
      </Meio>
    </Tela>
  );
};
export const Risco: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="parce que ça n'a aucun sens de continuer" top={150}><TK t="dans quelque chose qui *ne te donne rien*" d={0} size={96} /></Cabeca>
      <Meio top={640} style={{ gap: 44 }}>
        <Pop d={at("soit tu te débloques et tu sens")} from={0.9}><Painel w={940} pad={56} style={{ border: `3px solid ${VERM}` }}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 100, letterSpacing: -4, lineHeight: 1.04, color: "var(--tx)", textAlign: "center" }}>Soit tu te<br /><span style={{ color: VERM }}>débloques</span></div></Painel></Pop>
        <Pop d={at("soit c'est nous qui prenons le risque")} from={0.9}><Painel w={940} pad={56}><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 100, letterSpacing: -4, lineHeight: 1.04, color: "var(--tx)", textAlign: "center" }}>soit c'est <span style={{ color: VERM }}>nous</span> qui<br />prenons le risque</div></Painel></Pop>
      </Meio>
    </Tela>
  );
};
export const Recap: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const melhor = at("Et le meilleur : tu peux déjà commencer");
  if (f >= melhor) return (
    <Tela fundo={FUNDO_VERDE}>
      <Meio top={430} style={{ gap: 20 }}>
        <Rotulo cor="#fff" size={38}>et tu peux commencer maintenant</Rotulo>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 18, whiteSpace: "nowrap" }}><Giga size={400} cor="#fff" style={{ lineHeight: 1 }}>{PRECO}</Giga><span style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 120, color: "#fff", marginTop: 48, marginLeft: -60 }}>€</span></div>
        <Reveal d={at("pour un prix ridicule")}><Sub size={66} cor="#fff" style={{ maxWidth: 900 }}>ridicule, par rapport à ce que <B>vaut cette méthode</B></Sub></Reveal>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_QUENTE}>
      <Cabeca rot="alors voilà" rotCor="#fff" top={150}><TK t="Deux garanties" d={0} size={130} acento="#fff" /></Cabeca>
      <div style={{ position: "absolute", left: 50, top: 560, display: "flex", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={30} rot="JOURS" d={at("une garantie totale de 30 jours")} size={470} /><Reveal d={at("pour que tu entres sans aucune crainte")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}>pour entrer <B>sans crainte</B></Sub></Reveal></div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}><Selo n={90} rot="JOURS" d={at("et une garantie étendue de 90")} size={470} /><Reveal d={at("pour que tu appliques et que tu sentes")}><Sub size={52} cor="#fff" style={{ maxWidth: 460 }}>pour <B>appliquer</B> et sentir le résultat</Sub></Reveal></div>
      </div>
    </Tela>
  );
};

// cuando yo cambié el enfoque a ENTRENAR, todo cambió
export const ViraChave: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const vira = at("tout a changé pour moi");
  const on = useLin(vira, 8);
  return (
    <Tela fundo={f >= vira + 4 ? FUNDO_QUENTE : FUNDO}>
      <Cabeca rot="quand j'ai moi-même changé de cap pour" rotCor={f >= vira + 4 ? "#fff" : CINZA} top={150}>
        <Slot itens={[[0, <TK t="M'entraîner" d={0} size={150} acento="#fff" />], [vira, <Titulo size={116}>Tout a changé</Titulo>], [at("Et aujourd'hui, tu as l'occasion"), <Titulo size={112}>Maintenant, <span style={{ color: "var(--tx)" }}>à ton tour</span></Titulo>]]} />
      </Cabeca>
      <Meio top={600} style={{ gap: 60 }}>
        <Slot itens={[[at("entraîner mon oreille"), <Chip size={78}>l'oreille</Chip>], [at("entraîner mon anglais parlé"), <Chip size={78}>la parole</Chip>], [at("entraîner l'essentiel de l'anglais"), <Chip size={78}>l'essentiel</Chip>], [vira, <span />]]} />
        <Chave on={on} w={620} corOn="#fff" />
        <Reveal d={at("de prendre ce virage toi aussi")}><Sub size={70} cor="#fff">prendre ce <B>virage</B> toi aussi</Sub></Reveal>
      </Meio>
    </Tela>
  );
};

// la decisión: un año más dando vueltas, o entrenar de la manera correcta hoy
export const Decisao: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const ou = at("Ou tu peux rejoindre Fluency Route");
  const ang = (f / 46) * Math.PI * 2;
  if (f >= ou) return (
    <Tela fundo={FUNDO_QUENTE}>
      <Meio top={400} style={{ gap: 40 }}>
        <Rotulo cor="#fff" size={38}>ou tu rejoins Fluency Route</Rotulo>
        <Giga size={130} cor="#fff" style={{ lineHeight: 1 }}>Entraîner ton<br />anglais de la<br />bonne façon</Giga>
        <Pop d={at("de la bonne façon") + 16} from={0.8}><Chip size={110} cor="#1A0F3D" fundo="#fff" borda="#fff">aujourd'hui</Chip></Pop>
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO_FRIO}>
      <Cabeca rot="maintenant" top={150}><TK t="La décision *t'appartient*" d={0} size={112} /></Cabeca>
      <Meio top={560}>
        <div style={{ position: "relative", width: 560, height: 560 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "14px solid var(--tr)" }} />
          <div style={{ position: "absolute", left: 280 + Math.cos(ang) * 273 - 34, top: 280 + Math.sin(ang) * 273 - 34, width: 68, height: 68, borderRadius: "50%", background: CINZA }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE.mono, fontWeight: 600, fontSize: 44, letterSpacing: 4, color: CINZA, textAlign: "center" }}>TOURNER<br />EN ROND</div>
        </div>
      </Meio>
      <Meio top={1220}>
        <Slot itens={[
          [at("Tu peux quitter cette vidéo"), <Sub size={66} cor={CINZA}>continuer comme tu es</Sub>],
          [at("en prenant un conseil par-ci"), <Sub size={66} cor={CINZA}>un <B>conseil</B> par-ci, par-là</Sub>],
          [at("en faisant un cours de plus"), <Sub size={66} cor={CINZA}>un <B>cours</B> de plus</Sub>],
          [at("ou en achetant un livre de plus"), <Sub size={66} cor={CINZA}>un <B>livre</B> de plus</Sub>],
          [at("et passer encore une année"), <Sub size={72} cor="#fff">encore une <B cor={VERM}>année</B> à tourner en rond</Sub>],
        ]} />
      </Meio>
    </Tela>
  );
};

// todo está listo: el app esperando + botón; después de la despedida (AVATAR), el cierre
export const Pronto: React.FC<CP> = ({ de }) => {
  const at = useAt(de);
  const f = useCurrentFrame();
  const fimD = at("C'est tout.");
  if (f >= fimD) return (
    <Tela fundo={FUNDO}>
      <Meio top={380} style={{ gap: 54 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Img src={staticFile("img/logo.png")} style={{ width: 300, objectFit: "contain" }} /><div style={{ fontFamily: FONTE.tit, fontWeight: 800, fontSize: 72, letterSpacing: -2, color: "var(--tx)" }}>Fluency Route</div></div>
        <Giga size={150} style={{ lineHeight: 1 }}>On se voit <span style={{ color: VERM }}>à l'intérieur</span></Giga>
        <Botao />
      </Meio>
    </Tela>
  );
  return (
    <Tela fundo={FUNDO}>
      <Cabeca rot="Fluency Route" top={120}>
        <Slot itens={[[0, <TK t="Tout est *prêt*" d={0} size={112} />], [at("Tout t'attend"), <Titulo size={112}>Tout <span style={{ color: VERM }}>t'attend</span></Titulo>], [at("Il ne te reste plus qu'à cliquer"), <Titulo size={100}>Clique sur le <span style={{ color: VERM }}>bouton</span> ci-dessous</Titulo>], [at("Et là, la prochaine histoire"), <Titulo size={96}>La prochaine histoire peut être <span style={{ color: VERM }}>la tienne</span></Titulo>]]} />
      </Cabeca>
      <Meio top={440}><Celular w={480} seco><AppSeries d={0} /></Celular></Meio>
      <Meio top={1530}><Reveal d={at("Il ne te reste plus qu'à cliquer")}><Botao w={860} seta={false} /></Reveal></Meio>
    </Tela>
  );
};
