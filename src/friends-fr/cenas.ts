// REGISTRO DE CENAS da VSL Friends FRANCE (Manuela). c(nome, frase que abre a cena, componente). A cena vai da sua frase até a frase da próxima.
// Frase = texto EXATO do roteiro em francês (~/vsl-europa/vsl-fr.md) (words.ts). 4 lotes: c1 lead+presentación · c2 la clase · c3 prueba+oferta · c4 garantías+cierre.
import React from "react";
import { t } from "./kit";
import * as A from "./c1";
import * as B from "./c2";
import * as D from "./c3";
import * as E from "./c4";
import * as T from "./c3b";
export type Cena = { nome: string; de: number; Comp: React.FC<{ de: number }> };
let ant = 0;
const c = (nome: string, frase: string | number, Comp: React.FC<{ de: number }>): Cena => { const de = typeof frase === "number" ? frase : t(frase, ant); ant = de; return { nome, de, Comp }; };
export const CENAS: Cena[] = [
  c("hook", 0, A.Hook),
  c("traducao", "Et ça marche parce que", A.Traducao),
  c("repeticao", "Et la répétition des scènes", A.Repeticao),
  c("embolado", "Jusqu'au point où", A.Embolado),
  c("primeiroEp", "Et tu commences à comprendre ton premier épisode", A.PrimeiroEp),
  c("aulaEUA", "Et ce n'est pas un hasard si, chez Fluency Route", A.AulaEUA),
  c("segundo", "Parce qu'une fois que tu comprends ton premier épisode", A.Segundo),
  c("dePrimeira", "Jusqu'à ce que la répétition des mots", A.DePrimeira),
  c("operacional", "Tu peux déjà regarder des films", A.Operacional),
  c("metas", "Alors, si tu veux apprendre l'anglais", A.Metas),
  c("unica", "je vais te montrer la seule chose", A.Unica),
  c("manuela", "Enchantée.", A.Manuela),
  c("noventa", "la première école au monde", A.Noventa),
  c("mundo", "Aujourd'hui, Fluency Route a des élèves", A.Mundo),
  c("dica", "Et si tu as déjà essayé d'apprendre l'anglais", B.Dica),
  c("series", "Mais la plupart des gens qui parlent", B.Series),
  c("cotidiano", "La première chose pour comprendre ça", B.Cotidiano),
  c("vocab", "Donc, contrairement à un film", B.Vocab),
  c("quinhentas", "Il y a même un linguiste très connu", B.Quinhentas),
  c("calculadora", "Et moi, j'ai pris le script", B.Calculadora),
  c("mesmas", "Et il y a des mots comme", B.Mesmas),
  c("semSentido", "Quand tu comprends ça, tu commences à te rendre compte", B.SemSentido),
  c("essencialTit", "Et pour ça, maintenant je veux te montrer la fluidité essentielle", B.EssencialTit),
  c("peso", "Et la première chose avec la fluidité essentielle", B.Peso),
  c("jaConhece", "Et ce qui est intéressant, c'est que si tu as étudié", B.JaConhece),
  c("palavraDia", "Et maintenant je vais te montrer comment", B.PalavraDia),
  c("temTudo", "Et c'est là qu'on commence à utiliser Friends", B.TemTudo),
  c("tresTemp", "Et il y a des gens qui ont déjà cette idée", B.TresTemp),
  c("funil", "Alors vas-y, réfléchis à un truc avec moi", B.Funil),
  c("focado", "Moi, j'appelle ça l'entraînement concentré", B.Focado),
  c("nitido", "Quand tu fais ça, il se passe plusieurs choses", B.Nitido),
  c("segundaCena", "Mais le plus intéressant, c'est ce qui se passe", B.SegundaCena),
  c("metaEp", "Et tu entraînes chaque scène", B.MetaEp),
  c("resultado", "Et la sensation que tu as", B.Resultado),
  c("musico", "Et ceux qui comprennent très bien l'entraînement concentré", B.Musico),
  c("trechos", "Et il n'entraîne pas le morceau en entier", B.Trechos),
  c("vantagem", "Mais ici, comme on parle d'entraînement de l'oreille", B.Vantagem),
  c("confianca", "Donc, comme l'anglais essentiel commence à se répéter", B.Confianca),
  c("cinco", "En fait, avec cinq épisodes", B.Cinco),
  c("risada", "Ce n'est pas un hasard si, chez Fluency Route, quand les élèves", B.Risada),
  c("escada5", "Parce qu'une fois que tu comprends ce premier épisode", B.Escada5),
  c("musico2", "Et encore une fois, c'est très proche d'un musicien", B.Musico2),
  c("blocos", "Justement grâce à la fluidité essentielle", B.Blocos),
  c("centenas", "Et c'est pour ça qu'aujourd'hui, Fluency Route compte", B.Centenas),
  c("exemplo", "Et le plus beau, ce sont les messages", D.Exemplo),
  c("honestidad", "Et avant d'aller plus loin, réponds-moi", T.Honestidad), // 25/11 microcompromisso
  c("oQue", "Et maintenant que tu as compris comment tout ça fonctionne", D.OQue),
  c("metaClara", "D'abord, qu'ici tu as un objectif", D.MetaClara),
  c("conteudo", "Et bien sûr, ce n'est que le début", D.Conteudo),
  c("appEntrega", "Et tout ça livré dans une application", D.AppEntrega),
  c("planoVoo", "C'est ton plan de vol", D.PlanoVoo),
  c("fala", "Mais on ne va pas s'arrêter là. Parce qu'en plus d'entraîner ton oreille", D.Fala),
  c("shadowing", "Et tout ça avec des entraînements de shadowing", D.Shadowing),
  c("travados", "Et maintenant, laisse-moi te dire un truc. Quand tu comprends la logique", D.Travados),
  c("custo", "Et pense à ce que ça t'a déjà coûté", T.Custo), // 25/11 âncora: custo de não agir
  c("poderia", "Et la vérité, c'est qu'on pourrait", D.Poderia),
  c("pilha", "Regarde tout ce que tu as", T.Pilha), // 25/11 pilha antes do preço
  c("baixa", "Donc aujourd'hui, tu ne vas pas payer", T.Baixa),
  c("preco", "Et aujourd'hui, tu peux t'assurer l'accès", D.Preco),
  c("naoCurso", "Mais avec un détail", D.NaoCurso),
  c("clique", "Et maintenant, tu peux déjà cliquer", D.Clique),
  c("fases", "Et maintenant, je veux te donner plus de détails", D.Fases),
  c("fase1", "Phase 1", D.Fase1),
  c("fase2", "Phase 2", D.Fase2),
  c("fase3", "Phase 3", D.Fase3),
  c("acesso", "Et tout ça dans un accès complet", D.Acesso),
  c("coragem", "Et maintenant, laisse-moi te dire quelque chose que peu de gens", E.Coragem),
  c("g7", "Garantie numéro un", E.G7),
  c("semPergunta", "Sans questions, sans formulaire", E.SemPergunta),
  c("g90", "Mais on ne va pas s'arrêter là, parce qu'on a pensé", E.G90),
  c("g90cond", "Si tu suis les entraînements concentrés", E.G90cond),
  c("risco", "Parce que ça n'a aucun sens que tu continues", E.Risco),
  c("recap", "Alors voilà", E.Recap),
  c("viraChave", "Et laisse-moi te dire une chose", E.ViraChave),
  c("decisao", "Maintenant, la décision t'appartient", E.Decisao),
  c("pronto", "Tout est prêt pour toi", E.Pronto),
];
// PONTOS DE AVATAR (Marcos 24/11: no máx 5 s cada, menos de 1 min no total, escolhidos pelo impacto; lipsync gerado 1 vez).
// [nome, frase que abre, frase que fecha (fim da última palavra)] no texto do roteiro. Áudio separado: ~/latam-friends/voz/lipsync.mjs
export const AVATAR: [string, string, string][] = [
  ["hook", "Il existe une astuce toute simple", "l'anglais avec Friends"],
  ["eua", "tu sais où ? Aux États-Unis.", "Aux États-Unis."],
  ["manuela", "Enchantée. Je m'appelle", "complètement accro à l'anglais."],
  ["concentrado", "Moi, j'appelle ça l'entraînement", "j'appelle ça l'entraînement concentré."],
  ["reirse", "quand les élèves font ça,", "se mettent littéralement à rire"],
  ["compromiso", "Mais depuis le premier jour chez", "notre engagement a été différent."],
  ["valor", "Et maintenant, laisse-moi te dire quelque chose que peu", "le courage de proposer."],
  ["decision", "Maintenant, la décision t'appartient.", "la décision t'appartient."],
  ["adios", "C'est tout.", "À bientôt !"],
];
