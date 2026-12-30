// Bloc 3 : verbes de mouvement à préfixe (при-, у-, в-, вы-, под-, от-, до-,
// пере-, про-, об-, за-, с-, вз-) et paire въезжа́ть / выезжа́ть.
// Fichier de DONNÉES. Source de vérité, éditable à la main.
// Construit à partir des cours d'octobre et de novembre 2026. Les phrases
// sont réécrites : aucune n'est reprise du support, qui n'est pas dans ce dépôt.

const BLOC3 = {
 "meta": {
  "theme": "prefixe",
  "titre": "Verbes de mouvement à préfixe",
  "cours": "cours d’octobre et de novembre 2026"
 },
 "items": [
  {
   "id": "fx3_pfx_idti",
   "type": "flexion",
   "lemme": "идти́ с приста́вкой",
   "fr": "À pied : идти́ avec un préfixe",
   "precision": "infinitif perfectif",
   "serie": true,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": null,
   "paire": null,
   "irregularite": null,
   "cellules": [
    {
     "cle": "pri",
     "libelle": "arriver, venir",
     "forme": "прийти́"
    },
    {
     "cle": "pod",
     "libelle": "s’approcher de",
     "forme": "подойти́"
    },
    {
     "cle": "do",
     "libelle": "aller jusqu’à, atteindre",
     "forme": "дойти́"
    },
    {
     "cle": "u",
     "libelle": "partir, s’en aller",
     "forme": "уйти́"
    },
    {
     "cle": "ot",
     "libelle": "s’écarter un peu de",
     "forme": "отойти́"
    },
    {
     "cle": "v",
     "libelle": "entrer",
     "forme": "войти́"
    },
    {
     "cle": "vy",
     "libelle": "sortir",
     "forme": "вы́йти"
    },
    {
     "cle": "pere",
     "libelle": "traverser, passer de l’autre côté",
     "forme": "перейти́"
    },
    {
     "cle": "pro",
     "libelle": "passer par, devant ; parcourir",
     "forme": "пройти́"
    },
    {
     "cle": "ob",
     "libelle": "contourner, faire le tour de",
     "forme": "обойти́"
    },
    {
     "cle": "za",
     "libelle": "passer en chemin ; passer derrière",
     "forme": "зайти́"
    },
    {
     "cle": "s",
     "libelle": "descendre de",
     "forme": "сойти́"
    },
    {
     "cle": "vz",
     "libelle": "monter sur",
     "forme": "взойти́"
    }
   ],
   "sousCategories": [
    "pfx_approche",
    "pfx_eloignement",
    "pfx_dedans",
    "pfx_traversee",
    "pfx_autour",
    "pfx_vertical"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_pfx_ehat",
   "type": "flexion",
   "lemme": "е́хать с приста́вкой",
   "fr": "En véhicule : е́хать avec un préfixe",
   "precision": "infinitif perfectif",
   "serie": true,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": null,
   "paire": null,
   "irregularite": null,
   "cellules": [
    {
     "cle": "pri",
     "libelle": "arriver, venir",
     "forme": "прие́хать"
    },
    {
     "cle": "pod",
     "libelle": "s’approcher de",
     "forme": "подъе́хать"
    },
    {
     "cle": "do",
     "libelle": "aller jusqu’à, atteindre",
     "forme": "дое́хать"
    },
    {
     "cle": "u",
     "libelle": "partir, s’en aller",
     "forme": "уе́хать"
    },
    {
     "cle": "ot",
     "libelle": "s’écarter un peu de",
     "forme": "отъе́хать"
    },
    {
     "cle": "v",
     "libelle": "entrer",
     "forme": "въе́хать"
    },
    {
     "cle": "vy",
     "libelle": "sortir",
     "forme": "вы́ехать"
    },
    {
     "cle": "pere",
     "libelle": "traverser ; déménager",
     "forme": "перее́хать"
    },
    {
     "cle": "pro",
     "libelle": "passer par, devant ; parcourir",
     "forme": "прое́хать"
    },
    {
     "cle": "ob",
     "libelle": "contourner, faire le tour de",
     "forme": "объе́хать"
    },
    {
     "cle": "za",
     "libelle": "passer en chemin ; passer derrière",
     "forme": "зае́хать"
    },
    {
     "cle": "s",
     "libelle": "descendre de",
     "forme": "съе́хать"
    }
   ],
   "sousCategories": [
    "pfx_approche",
    "pfx_eloignement",
    "pfx_dedans",
    "pfx_traversee",
    "pfx_autour",
    "pfx_vertical"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_pfx_letet",
   "type": "flexion",
   "lemme": "лете́ть с приста́вкой",
   "fr": "En volant : лете́ть avec un préfixe",
   "precision": "infinitif perfectif",
   "serie": true,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": null,
   "paire": null,
   "irregularite": null,
   "cellules": [
    {
     "cle": "pri",
     "libelle": "arriver, venir",
     "forme": "прилете́ть"
    },
    {
     "cle": "pod",
     "libelle": "s’approcher de",
     "forme": "подлете́ть"
    },
    {
     "cle": "do",
     "libelle": "aller jusqu’à, atteindre",
     "forme": "долете́ть"
    },
    {
     "cle": "u",
     "libelle": "partir, s’en aller",
     "forme": "улете́ть"
    },
    {
     "cle": "ot",
     "libelle": "s’écarter un peu de",
     "forme": "отлете́ть"
    },
    {
     "cle": "v",
     "libelle": "entrer",
     "forme": "влете́ть"
    },
    {
     "cle": "vy",
     "libelle": "sortir ; partir en avion",
     "forme": "вы́лететь"
    },
    {
     "cle": "pere",
     "libelle": "traverser, passer de l’autre côté",
     "forme": "перелете́ть"
    },
    {
     "cle": "pro",
     "libelle": "passer par, devant ; parcourir",
     "forme": "пролете́ть"
    },
    {
     "cle": "ob",
     "libelle": "contourner, faire le tour de",
     "forme": "облете́ть"
    },
    {
     "cle": "s",
     "libelle": "descendre de, en volant",
     "forme": "слете́ть"
    },
    {
     "cle": "vz",
     "libelle": "s’envoler, décoller",
     "forme": "взлете́ть"
    }
   ],
   "sousCategories": [
    "pfx_approche",
    "pfx_eloignement",
    "pfx_dedans",
    "pfx_traversee",
    "pfx_autour",
    "pfx_vertical"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_pfx_plyt",
   "type": "flexion",
   "lemme": "плыть с приста́вкой",
   "fr": "À la nage ou en bateau : плыть avec un préfixe",
   "precision": "infinitif perfectif",
   "serie": true,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": null,
   "paire": null,
   "irregularite": null,
   "cellules": [
    {
     "cle": "pri",
     "libelle": "arriver, venir",
     "forme": "приплы́ть"
    },
    {
     "cle": "pod",
     "libelle": "s’approcher de",
     "forme": "подплы́ть"
    },
    {
     "cle": "do",
     "libelle": "aller jusqu’à, atteindre",
     "forme": "доплы́ть"
    },
    {
     "cle": "u",
     "libelle": "partir, s’en aller",
     "forme": "уплы́ть"
    },
    {
     "cle": "ot",
     "libelle": "s’écarter un peu de",
     "forme": "отплы́ть"
    },
    {
     "cle": "v",
     "libelle": "entrer",
     "forme": "вплыть"
    },
    {
     "cle": "vy",
     "libelle": "sortir",
     "forme": "вы́плыть"
    },
    {
     "cle": "pere",
     "libelle": "traverser, passer de l’autre côté",
     "forme": "переплы́ть"
    },
    {
     "cle": "pro",
     "libelle": "passer par, devant ; parcourir",
     "forme": "проплы́ть"
    },
    {
     "cle": "ob",
     "libelle": "contourner, faire le tour de",
     "forme": "обплы́ть"
    },
    {
     "cle": "vz",
     "libelle": "remonter à la surface",
     "forme": "всплыть"
    }
   ],
   "sousCategories": [
    "pfx_approche",
    "pfx_eloignement",
    "pfx_dedans",
    "pfx_traversee",
    "pfx_autour",
    "pfx_vertical"
   ],
   "bloc": 3,
   "note": "Devant п, вз- s’écrit вс- : всплыть. Оплы́ть existe à côté de обплы́ть ; les deux sont acceptés.",
   "aValider": false,
   "sourceProf": true,
   "variantes": {
    "ob": [
     "оплы́ть"
    ]
   }
  },
  {
   "id": "fx3_pfx_bezhat",
   "type": "flexion",
   "lemme": "бежа́ть с приста́вкой",
   "fr": "En courant : бежа́ть avec un préfixe",
   "precision": "infinitif perfectif",
   "serie": true,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": null,
   "paire": null,
   "irregularite": null,
   "cellules": [
    {
     "cle": "pri",
     "libelle": "arriver, venir",
     "forme": "прибежа́ть"
    },
    {
     "cle": "pod",
     "libelle": "s’approcher de",
     "forme": "подбежа́ть"
    },
    {
     "cle": "do",
     "libelle": "aller jusqu’à, atteindre",
     "forme": "добежа́ть"
    },
    {
     "cle": "u",
     "libelle": "partir, s’en aller",
     "forme": "убежа́ть"
    },
    {
     "cle": "ot",
     "libelle": "s’écarter un peu de",
     "forme": "отбежа́ть"
    },
    {
     "cle": "v",
     "libelle": "entrer",
     "forme": "вбежа́ть"
    },
    {
     "cle": "vy",
     "libelle": "sortir",
     "forme": "вы́бежать"
    },
    {
     "cle": "pere",
     "libelle": "traverser, passer de l’autre côté",
     "forme": "перебежа́ть"
    },
    {
     "cle": "pro",
     "libelle": "passer par, devant ; parcourir",
     "forme": "пробежа́ть"
    },
    {
     "cle": "ob",
     "libelle": "contourner, faire le tour de",
     "forme": "оббежа́ть"
    },
    {
     "cle": "za",
     "libelle": "passer en chemin ; passer derrière",
     "forme": "забежа́ть"
    },
    {
     "cle": "s",
     "libelle": "descendre de",
     "forme": "сбежа́ть"
    },
    {
     "cle": "vz",
     "libelle": "monter sur",
     "forme": "взбежа́ть"
    }
   ],
   "sousCategories": [
    "pfx_approche",
    "pfx_eloignement",
    "pfx_dedans",
    "pfx_traversee",
    "pfx_autour",
    "pfx_vertical"
   ],
   "bloc": 3,
   "note": "Обежа́ть existe à côté de оббежа́ть ; les deux sont acceptés.",
   "aValider": false,
   "sourceProf": true,
   "variantes": {
    "ob": [
     "обежа́ть"
    ]
   }
  },
  {
   "id": "fx3_vhodit",
   "type": "flexion",
   "lemme": "входи́ть",
   "fr": "entrer (à pied)",
   "precision": "imperfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "imperfectif",
   "paire": "войти́",
   "irregularite": null,
   "cellules": [
    {
     "cle": "perfectif",
     "libelle": "perfectif",
     "forme": "войти́"
    },
    {
     "cle": "ja",
     "libelle": "я",
     "forme": "вхожу́"
    },
    {
     "cle": "ty",
     "libelle": "ты",
     "forme": "вхо́дишь"
    },
    {
     "cle": "on",
     "libelle": "он / она́",
     "forme": "вхо́дит"
    },
    {
     "cle": "my",
     "libelle": "мы",
     "forme": "вхо́дим"
    },
    {
     "cle": "vy",
     "libelle": "вы",
     "forme": "вхо́дите"
    },
    {
     "cle": "oni",
     "libelle": "они́",
     "forme": "вхо́дят"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "входи́л"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "входи́ла"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "входи́ло"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "входи́ли"
    }
   ],
   "sousCategories": [
    "pfx_paire",
    "pfx_conj_sg",
    "pfx_conj_pl"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vojti",
   "type": "flexion",
   "lemme": "войти́",
   "fr": "entrer (à pied)",
   "precision": "perfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "perfectif",
   "paire": "входи́ть",
   "irregularite": null,
   "cellules": [
    {
     "cle": "ja",
     "libelle": "я — futur",
     "forme": "войду́"
    },
    {
     "cle": "ty",
     "libelle": "ты — futur",
     "forme": "войдёшь"
    },
    {
     "cle": "on",
     "libelle": "он / она́ — futur",
     "forme": "войдёт"
    },
    {
     "cle": "my",
     "libelle": "мы — futur",
     "forme": "войдём"
    },
    {
     "cle": "vy",
     "libelle": "вы — futur",
     "forme": "войдёте"
    },
    {
     "cle": "oni",
     "libelle": "они́ — futur",
     "forme": "войду́т"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "вошёл"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "вошла́"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "вошло́"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "вошли́"
    }
   ],
   "sousCategories": [
    "pfx_conj_sg",
    "pfx_passe"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vyhodit",
   "type": "flexion",
   "lemme": "выходи́ть",
   "fr": "sortir (à pied)",
   "precision": "imperfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "imperfectif",
   "paire": "вы́йти",
   "irregularite": null,
   "cellules": [
    {
     "cle": "perfectif",
     "libelle": "perfectif",
     "forme": "вы́йти"
    },
    {
     "cle": "ja",
     "libelle": "я",
     "forme": "выхожу́"
    },
    {
     "cle": "ty",
     "libelle": "ты",
     "forme": "выхо́дишь"
    },
    {
     "cle": "on",
     "libelle": "он / она́",
     "forme": "выхо́дит"
    },
    {
     "cle": "my",
     "libelle": "мы",
     "forme": "выхо́дим"
    },
    {
     "cle": "vy",
     "libelle": "вы",
     "forme": "выхо́дите"
    },
    {
     "cle": "oni",
     "libelle": "они́",
     "forme": "выхо́дят"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "выходи́л"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "выходи́ла"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "выходи́ло"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "выходи́ли"
    }
   ],
   "sousCategories": [
    "pfx_paire",
    "pfx_conj_sg"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vyjti",
   "type": "flexion",
   "lemme": "вы́йти",
   "fr": "sortir (à pied)",
   "precision": "perfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "perfectif",
   "paire": "выходи́ть",
   "irregularite": null,
   "cellules": [
    {
     "cle": "ja",
     "libelle": "я — futur",
     "forme": "вы́йду"
    },
    {
     "cle": "ty",
     "libelle": "ты — futur",
     "forme": "вы́йдешь"
    },
    {
     "cle": "on",
     "libelle": "он / она́ — futur",
     "forme": "вы́йдет"
    },
    {
     "cle": "my",
     "libelle": "мы — futur",
     "forme": "вы́йдем"
    },
    {
     "cle": "vy",
     "libelle": "вы — futur",
     "forme": "вы́йдете"
    },
    {
     "cle": "oni",
     "libelle": "они́ — futur",
     "forme": "вы́йдут"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "вы́шел"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "вы́шла"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "вы́шло"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "вы́шли"
    }
   ],
   "sousCategories": [
    "pfx_conj_pl",
    "pfx_passe"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vezzhat",
   "type": "flexion",
   "lemme": "въезжа́ть",
   "fr": "entrer (en véhicule)",
   "precision": "imperfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "imperfectif",
   "paire": "въе́хать",
   "irregularite": null,
   "cellules": [
    {
     "cle": "perfectif",
     "libelle": "perfectif",
     "forme": "въе́хать"
    },
    {
     "cle": "ja",
     "libelle": "я",
     "forme": "въезжа́ю"
    },
    {
     "cle": "ty",
     "libelle": "ты",
     "forme": "въезжа́ешь"
    },
    {
     "cle": "on",
     "libelle": "он / она́",
     "forme": "въезжа́ет"
    },
    {
     "cle": "my",
     "libelle": "мы",
     "forme": "въезжа́ем"
    },
    {
     "cle": "vy",
     "libelle": "вы",
     "forme": "въезжа́ете"
    },
    {
     "cle": "oni",
     "libelle": "они́",
     "forme": "въезжа́ют"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "въезжа́л"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "въезжа́ла"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "въезжа́ло"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "въезжа́ли"
    },
    {
     "cle": "imp_ty",
     "libelle": "impératif, ты",
     "forme": "въезжа́й"
    },
    {
     "cle": "imp_vy",
     "libelle": "impératif, вы",
     "forme": "въезжа́йте"
    }
   ],
   "sousCategories": [
    "pfx_paire",
    "pfx_conj_sg",
    "pfx_conj_pl",
    "pfx_passe",
    "pfx_imperatif"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vehat",
   "type": "flexion",
   "lemme": "въе́хать",
   "fr": "entrer (en véhicule)",
   "precision": "perfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "perfectif",
   "paire": "въезжа́ть",
   "irregularite": null,
   "cellules": [
    {
     "cle": "ja",
     "libelle": "я — futur",
     "forme": "въе́ду"
    },
    {
     "cle": "ty",
     "libelle": "ты — futur",
     "forme": "въе́дешь"
    },
    {
     "cle": "on",
     "libelle": "он / она́ — futur",
     "forme": "въе́дет"
    },
    {
     "cle": "my",
     "libelle": "мы — futur",
     "forme": "въе́дем"
    },
    {
     "cle": "vy",
     "libelle": "вы — futur",
     "forme": "въе́дете"
    },
    {
     "cle": "oni",
     "libelle": "они́ — futur",
     "forme": "въе́дут"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "въе́хал"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "въе́хала"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "въе́хало"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "въе́хали"
    }
   ],
   "sousCategories": [
    "pfx_conj_sg",
    "pfx_conj_pl",
    "pfx_passe"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vyezzhat",
   "type": "flexion",
   "lemme": "выезжа́ть",
   "fr": "sortir, partir (en véhicule)",
   "precision": "imperfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "imperfectif",
   "paire": "вы́ехать",
   "irregularite": null,
   "cellules": [
    {
     "cle": "perfectif",
     "libelle": "perfectif",
     "forme": "вы́ехать"
    },
    {
     "cle": "ja",
     "libelle": "я",
     "forme": "выезжа́ю"
    },
    {
     "cle": "ty",
     "libelle": "ты",
     "forme": "выезжа́ешь"
    },
    {
     "cle": "on",
     "libelle": "он / она́",
     "forme": "выезжа́ет"
    },
    {
     "cle": "my",
     "libelle": "мы",
     "forme": "выезжа́ем"
    },
    {
     "cle": "vy",
     "libelle": "вы",
     "forme": "выезжа́ете"
    },
    {
     "cle": "oni",
     "libelle": "они́",
     "forme": "выезжа́ют"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "выезжа́л"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "выезжа́ла"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "выезжа́ло"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "выезжа́ли"
    },
    {
     "cle": "imp_ty",
     "libelle": "impératif, ты",
     "forme": "выезжа́й"
    },
    {
     "cle": "imp_vy",
     "libelle": "impératif, вы",
     "forme": "выезжа́йте"
    }
   ],
   "sousCategories": [
    "pfx_paire",
    "pfx_conj_sg",
    "pfx_conj_pl",
    "pfx_passe",
    "pfx_imperatif"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  },
  {
   "id": "fx3_vyehat",
   "type": "flexion",
   "lemme": "вы́ехать",
   "fr": "sortir, partir (en véhicule)",
   "precision": "perfectif",
   "serie": false,
   "sansReconnaissance": true,
   "frVariantes": [],
   "groupe": "prefixe",
   "categorie": "mouvement",
   "aspect": "perfectif",
   "paire": "выезжа́ть",
   "irregularite": null,
   "cellules": [
    {
     "cle": "ja",
     "libelle": "я — futur",
     "forme": "вы́еду"
    },
    {
     "cle": "ty",
     "libelle": "ты — futur",
     "forme": "вы́едешь"
    },
    {
     "cle": "on",
     "libelle": "он / она́ — futur",
     "forme": "вы́едет"
    },
    {
     "cle": "my",
     "libelle": "мы — futur",
     "forme": "вы́едем"
    },
    {
     "cle": "vy",
     "libelle": "вы — futur",
     "forme": "вы́едете"
    },
    {
     "cle": "oni",
     "libelle": "они́ — futur",
     "forme": "вы́едут"
    },
    {
     "cle": "passe_m",
     "libelle": "passé, он",
     "forme": "вы́ехал"
    },
    {
     "cle": "passe_f",
     "libelle": "passé, она́",
     "forme": "вы́ехала"
    },
    {
     "cle": "passe_n",
     "libelle": "passé, оно́",
     "forme": "вы́ехало"
    },
    {
     "cle": "passe_pl",
     "libelle": "passé, они́",
     "forme": "вы́ехали"
    }
   ],
   "sousCategories": [
    "pfx_conj_sg",
    "pfx_conj_pl",
    "pfx_passe"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "variantes": {}
  }
 ],
 "phrases": [
  {
   "id": "phr3_pu1",
   "type": "phrase",
   "avant": "Вчера́ ве́чером к нам в го́сти ",
   "reponse": "пришли́",
   "apres": " друзья́.",
   "accepte": [],
   "indice": "прийти́ / уйти́",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Hier soir, des amis sont venus nous voir.",
   "choix": [
    "пришли́",
    "ушли́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pri"
  },
  {
   "id": "phr3_pu2",
   "type": "phrase",
   "avant": "Фильм зако́нчился, и зри́тели ",
   "reponse": "ушли́",
   "apres": " из за́ла.",
   "accepte": [],
   "indice": "прийти́ / уйти́",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le film s’est terminé et les spectateurs ont quitté la salle.",
   "choix": [
    "пришли́",
    "ушли́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "u"
  },
  {
   "id": "phr3_pu3",
   "type": "phrase",
   "avant": "Дире́ктора уже́ нет: он ",
   "reponse": "уе́хал",
   "apres": " домо́й.",
   "accepte": [],
   "indice": "прие́хать / уе́хать",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le directeur n’est plus là : il est rentré chez lui.",
   "choix": [
    "прие́хал",
    "уе́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "u"
  },
  {
   "id": "phr3_pu4",
   "type": "phrase",
   "avant": "Мои́ роди́тели вчера́ ",
   "reponse": "прие́хали",
   "apres": " из Мадри́да и бу́дут у нас неде́лю.",
   "accepte": [],
   "indice": "прие́хать / уе́хать",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Mes parents sont arrivés hier de Madrid et resteront une semaine chez nous.",
   "choix": [
    "прие́хали",
    "уе́хали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "pri"
  },
  {
   "id": "phr3_pu5",
   "type": "phrase",
   "avant": "Наш самолёт уже́ ",
   "reponse": "прилете́л",
   "apres": ": мы в Москве́!",
   "accepte": [],
   "indice": "прилете́ть / улете́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Notre avion est déjà arrivé : nous sommes à Moscou !",
   "choix": [
    "прилете́л",
    "улете́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "pri"
  },
  {
   "id": "phr3_pu6",
   "type": "phrase",
   "avant": "Уже́ хо́лодно: пти́цы ",
   "reponse": "улете́ли",
   "apres": " на юг.",
   "accepte": [],
   "indice": "прилете́ть / улете́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Il fait déjà froid : les oiseaux sont partis vers le sud.",
   "choix": [
    "прилете́ли",
    "улете́ли"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "u"
  },
  {
   "id": "phr3_pu7",
   "type": "phrase",
   "avant": "Де́ти услы́шали го́лос ма́мы и сра́зу ",
   "reponse": "прибежа́ли",
   "apres": " к ней.",
   "accepte": [],
   "indice": "прибежа́ть / убежа́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Les enfants ont entendu la voix de leur mère et ont tout de suite accouru vers elle.",
   "choix": [
    "прибежа́ли",
    "убежа́ли"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "pri"
  },
  {
   "id": "phr3_pu8",
   "type": "phrase",
   "avant": "Кот испуга́лся шу́ма и ",
   "reponse": "убежа́л",
   "apres": " под дива́н.",
   "accepte": [],
   "indice": "прибежа́ть / убежа́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le chat a eu peur du bruit et s’est sauvé sous le canapé.",
   "choix": [
    "прибежа́л",
    "убежа́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "u"
  },
  {
   "id": "phr3_pu9",
   "type": "phrase",
   "avant": "Кора́бль ",
   "reponse": "приплы́л",
   "apres": " в порт ра́но у́тром, и тури́сты пошли́ в го́род.",
   "accepte": [],
   "indice": "приплы́ть / уплы́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le bateau est arrivé au port tôt le matin et les touristes sont allés en ville.",
   "choix": [
    "приплы́л",
    "уплы́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "pri"
  },
  {
   "id": "phr3_pu10",
   "type": "phrase",
   "avant": "Ло́дки на ме́сте нет: рыбаки́ уже́ ",
   "reponse": "уплы́ли",
   "apres": " в мо́ре.",
   "accepte": [],
   "indice": "приплы́ть / уплы́ть",
   "question": "Arrivée ou départ ? при- ou у-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "La barque n’est plus là : les pêcheurs sont déjà partis en mer.",
   "choix": [
    "приплы́ли",
    "уплы́ли"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "u"
  },
  {
   "id": "phr3_vv1",
   "type": "phrase",
   "avant": "Учи́тель ",
   "reponse": "вошёл",
   "apres": " в класс и поздоро́вался.",
   "accepte": [],
   "indice": "войти́ / вы́йти",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le professeur est entré dans la classe et a dit bonjour.",
   "choix": [
    "вошёл",
    "вы́шел"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "v"
  },
  {
   "id": "phr3_vv2",
   "type": "phrase",
   "avant": "Он ",
   "reponse": "вы́шел",
   "apres": " из до́ма в во́семь часо́в.",
   "accepte": [],
   "indice": "войти́ / вы́йти",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Il est sorti de chez lui à huit heures.",
   "choix": [
    "вошёл",
    "вы́шел"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "vy"
  },
  {
   "id": "phr3_vv3",
   "type": "phrase",
   "avant": "Такси́ ",
   "reponse": "въе́хало",
   "apres": " во двор и останови́лось у подъе́зда.",
   "accepte": [],
   "indice": "въе́хать / вы́ехать",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le taxi est entré dans la cour et s’est arrêté devant l’entrée.",
   "choix": [
    "въе́хало",
    "вы́ехало"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "v"
  },
  {
   "id": "phr3_vv4",
   "type": "phrase",
   "avant": "Авто́бус ",
   "reponse": "вы́ехал",
   "apres": " из го́рода и пое́хал на юг.",
   "accepte": [],
   "indice": "въе́хать / вы́ехать",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le bus est sorti de la ville et a pris la direction du sud.",
   "choix": [
    "въе́хал",
    "вы́ехал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "vy"
  },
  {
   "id": "phr3_vv5",
   "type": "phrase",
   "avant": "Окно́ бы́ло откры́то, и в ко́мнату ",
   "reponse": "влете́ла",
   "apres": " пти́ца.",
   "accepte": [],
   "indice": "влете́ть / вы́лететь",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "La fenêtre était ouverte et un oiseau est entré dans la pièce.",
   "choix": [
    "влете́ла",
    "вы́летела"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "v"
  },
  {
   "id": "phr3_vv6",
   "type": "phrase",
   "avant": "Наш самолёт ",
   "reponse": "вы́летел",
   "apres": " из Мадри́да в де́сять утра́.",
   "accepte": [],
   "indice": "влете́ть / вы́лететь",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Notre avion a décollé de Madrid à dix heures du matin.",
   "choix": [
    "влете́л",
    "вы́летел"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "vy"
  },
  {
   "id": "phr3_vv7",
   "type": "phrase",
   "avant": "По́сле уро́ков де́ти ",
   "reponse": "вы́бежали",
   "apres": " из шко́лы на у́лицу.",
   "accepte": [],
   "indice": "вбежа́ть / вы́бежать",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Après les cours, les enfants sont sortis de l’école en courant.",
   "choix": [
    "вбежа́ли",
    "вы́бежали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "vy"
  },
  {
   "id": "phr3_vv8",
   "type": "phrase",
   "avant": "Начался́ дождь, и мы ",
   "reponse": "вбежа́ли",
   "apres": " в магази́н.",
   "accepte": [],
   "indice": "вбежа́ть / вы́бежать",
   "question": "Vers l’intérieur ou vers l’extérieur ? в- ou вы-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Il s’est mis à pleuvoir et nous sommes entrés en courant dans le magasin.",
   "choix": [
    "вбежа́ли",
    "вы́бежали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "v"
  },
  {
   "id": "phr3_pod1",
   "type": "phrase",
   "avant": "Официа́нт ",
   "reponse": "подошёл",
   "apres": " к на́шему столу́.",
   "accepte": [],
   "indice": "подойти́ / отойти́ / дойти́",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le serveur s’est approché de notre table.",
   "choix": [
    "подошёл",
    "отошёл",
    "дошёл"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pod"
  },
  {
   "id": "phr3_pod2",
   "type": "phrase",
   "avant": "Пожа́луйста, ",
   "reponse": "отойди́те",
   "apres": " от кра́я платфо́рмы!",
   "accepte": [],
   "indice": "подойти́ / отойти́ / дойти́",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до- (impératif, вы)",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "S’il vous plaît, écartez-vous du bord du quai !",
   "choix": [
    "подойди́те",
    "отойди́те",
    "дойди́те"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "ot"
  },
  {
   "id": "phr3_pod3",
   "type": "phrase",
   "avant": "Мы шли два часа́ и наконе́ц ",
   "reponse": "дошли́",
   "apres": " до дере́вни.",
   "accepte": [],
   "indice": "подойти́ / отойти́ / дойти́",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Nous avons marché deux heures et sommes enfin arrivés au village.",
   "choix": [
    "подошли́",
    "отошли́",
    "дошли́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "do"
  },
  {
   "id": "phr3_pod4",
   "type": "phrase",
   "avant": "Такси́ ",
   "reponse": "подъе́хало",
   "apres": " к гости́нице, и мы вы́шли.",
   "accepte": [],
   "indice": "подъе́хать / отъе́хать / дое́хать",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le taxi s’est arrêté devant l’hôtel et nous sommes descendus.",
   "choix": [
    "подъе́хало",
    "отъе́хало",
    "дое́хало"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "pod"
  },
  {
   "id": "phr3_pod5",
   "type": "phrase",
   "avant": "Авто́бус ",
   "reponse": "отъе́хал",
   "apres": " от остано́вки, и я не успе́л сесть.",
   "accepte": [],
   "indice": "подъе́хать / отъе́хать / дое́хать",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le bus a quitté l’arrêt et je n’ai pas eu le temps de monter.",
   "choix": [
    "подъе́хал",
    "отъе́хал",
    "дое́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "ot"
  },
  {
   "id": "phr3_pod6",
   "type": "phrase",
   "avant": "На метро́ мы ",
   "reponse": "дое́хали",
   "apres": " до це́нтра за два́дцать мину́т.",
   "accepte": [],
   "indice": "подъе́хать / отъе́хать / дое́хать",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "En métro, nous avons atteint le centre en vingt minutes.",
   "choix": [
    "подъе́хали",
    "отъе́хали",
    "дое́хали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "do"
  },
  {
   "id": "phr3_pod7",
   "type": "phrase",
   "avant": "Ле́бедь ",
   "reponse": "подплы́л",
   "apres": " к нам, и де́ти да́ли ему́ хле́ба.",
   "accepte": [],
   "indice": "подплы́ть / отплы́ть / доплы́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le cygne a nagé jusqu’à nous et les enfants lui ont donné du pain.",
   "choix": [
    "подплы́л",
    "отплы́л",
    "доплы́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "pod"
  },
  {
   "id": "phr3_pod8",
   "type": "phrase",
   "avant": "Паро́м ",
   "reponse": "отплы́л",
   "apres": " от при́стани в по́лдень.",
   "accepte": [],
   "indice": "подплы́ть / отплы́ть / доплы́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le ferry a quitté l’embarcadère à midi.",
   "choix": [
    "подплы́л",
    "отплы́л",
    "доплы́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "ot"
  },
  {
   "id": "phr3_pod9",
   "type": "phrase",
   "avant": "Спортсме́н уста́л, но ",
   "reponse": "добежа́л",
   "apres": " до фи́ниша.",
   "accepte": [],
   "indice": "подбежа́ть / отбежа́ть / добежа́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le sportif était fatigué, mais il a couru jusqu’à l’arrivée.",
   "choix": [
    "подбежа́л",
    "отбежа́л",
    "добежа́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "do"
  },
  {
   "id": "phr3_pod10",
   "type": "phrase",
   "avant": "Ма́льчик ",
   "reponse": "подбежа́л",
   "apres": " к ма́ме и взял её за ру́ку.",
   "accepte": [],
   "indice": "подбежа́ть / отбежа́ть / добежа́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le garçon a couru vers sa mère et lui a pris la main.",
   "choix": [
    "подбежа́л",
    "отбежа́л",
    "добежа́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "pod"
  },
  {
   "id": "phr3_pod11",
   "type": "phrase",
   "avant": "Ко́шка ",
   "reponse": "отбежа́ла",
   "apres": " от соба́ки на не́сколько ме́тров и останови́лась.",
   "accepte": [],
   "indice": "подбежа́ть / отбежа́ть / добежа́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le chat s’est écarté du chien de quelques mètres et s’est arrêté.",
   "choix": [
    "подбежа́ла",
    "отбежа́ла",
    "добежа́ла"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "ot"
  },
  {
   "id": "phr3_pod12",
   "type": "phrase",
   "avant": "Пти́ца ",
   "reponse": "долете́ла",
   "apres": " до ле́са и се́ла на де́рево.",
   "accepte": [],
   "indice": "подлете́ть / отлете́ть / долете́ть",
   "question": "S’approcher, s’écarter ou atteindre ? под-, от- ou до-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "L’oiseau a volé jusqu’à la forêt et s’est posé sur un arbre.",
   "choix": [
    "подлете́ла",
    "отлете́ла",
    "долете́ла"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "do"
  },
  {
   "id": "phr3_per1",
   "type": "phrase",
   "avant": "Здесь мо́жно ",
   "reponse": "перейти́",
   "apres": " у́лицу по подзе́мному перехо́ду.",
   "accepte": [],
   "indice": "перейти́ / пройти́ / обойти́",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Ici, on peut traverser la rue par le passage souterrain.",
   "choix": [
    "перейти́",
    "пройти́",
    "обойти́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pere"
  },
  {
   "id": "phr3_per2",
   "type": "phrase",
   "avant": "Мы ",
   "reponse": "прошли́",
   "apres": " ми́мо апте́ки и не заме́тили её.",
   "accepte": [],
   "indice": "перейти́ / пройти́ / обойти́",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Nous sommes passés devant la pharmacie sans la remarquer.",
   "choix": [
    "перешли́",
    "прошли́",
    "обошли́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pro"
  },
  {
   "id": "phr3_per3",
   "type": "phrase",
   "avant": "На доро́ге была́ больша́я лу́жа, и Ива́н ",
   "reponse": "обошёл",
   "apres": " её стороно́й.",
   "accepte": [],
   "indice": "перейти́ / пройти́ / обойти́",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Il y avait une grande flaque sur la route et Ivan l’a contournée.",
   "choix": [
    "перешёл",
    "прошёл",
    "обошёл"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "ob"
  },
  {
   "id": "phr3_per4",
   "type": "phrase",
   "avant": "Мы ",
   "reponse": "прое́хали",
   "apres": " че́рез весь го́род за час.",
   "accepte": [],
   "indice": "перее́хать / прое́хать / объе́хать",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Nous avons traversé toute la ville en une heure.",
   "choix": [
    "перее́хали",
    "прое́хали",
    "объе́хали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "pro"
  },
  {
   "id": "phr3_per5",
   "type": "phrase",
   "avant": "В про́шлом году́ мы ",
   "reponse": "перее́хали",
   "apres": " в но́вую кварти́ру.",
   "accepte": [],
   "indice": "перее́хать / прое́хать / объе́хать",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "L’année dernière, nous avons emménagé dans un nouvel appartement.",
   "choix": [
    "перее́хали",
    "прое́хали",
    "объе́хали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "pere"
  },
  {
   "id": "phr3_per6",
   "type": "phrase",
   "avant": "В це́нтре была́ про́бка, и води́тель ",
   "reponse": "объе́хал",
   "apres": " её по друго́й у́лице.",
   "accepte": [],
   "indice": "перее́хать / прое́хать / объе́хать",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Il y avait un bouchon dans le centre et le chauffeur l’a contourné par une autre rue.",
   "choix": [
    "перее́хал",
    "прое́хал",
    "объе́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "ob"
  },
  {
   "id": "phr3_per7",
   "type": "phrase",
   "avant": "Самолёт ",
   "reponse": "пролете́л",
   "apres": " над го́родом и исче́з за облака́ми.",
   "accepte": [],
   "indice": "перелете́ть / пролете́ть / облете́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "L’avion est passé au-dessus de la ville et a disparu derrière les nuages.",
   "choix": [
    "перелете́л",
    "пролете́л",
    "облете́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "pro"
  },
  {
   "id": "phr3_per8",
   "type": "phrase",
   "avant": "Э́тот самолёт мо́жет ",
   "reponse": "перелете́ть",
   "apres": " океа́н без поса́дки.",
   "accepte": [],
   "indice": "перелете́ть / пролете́ть / облете́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Cet avion peut traverser l’océan sans escale.",
   "choix": [
    "перелете́ть",
    "пролете́ть",
    "облете́ть"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "pere"
  },
  {
   "id": "phr3_per9",
   "type": "phrase",
   "avant": "Гага́рин ",
   "reponse": "облете́л",
   "apres": " Зе́млю за сто во́семь мину́т.",
   "accepte": [],
   "indice": "перелете́ть / пролете́ть / облете́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Gagarine a fait le tour de la Terre en cent huit minutes.",
   "choix": [
    "перелете́л",
    "пролете́л",
    "облете́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "ob"
  },
  {
   "id": "phr3_per10",
   "type": "phrase",
   "avant": "Река́ широ́кая, но он смог её ",
   "reponse": "переплы́ть",
   "apres": ".",
   "accepte": [],
   "indice": "переплы́ть / проплы́ть / обплы́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le fleuve est large, mais il a réussi à le traverser à la nage.",
   "choix": [
    "переплы́ть",
    "проплы́ть",
    "обплы́ть"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "pere"
  },
  {
   "id": "phr3_per11",
   "type": "phrase",
   "avant": "Спортсме́нка ",
   "reponse": "проплыла́",
   "apres": " сто ме́тров за мину́ту.",
   "accepte": [],
   "indice": "переплы́ть / проплы́ть / обплы́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "La sportive a nagé cent mètres en une minute.",
   "choix": [
    "переплыла́",
    "проплыла́",
    "обплыла́"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "pro"
  },
  {
   "id": "phr3_per12",
   "type": "phrase",
   "avant": "Ма́льчик бы́стро ",
   "reponse": "перебежа́л",
   "apres": " на другу́ю сто́рону у́лицы.",
   "accepte": [],
   "indice": "перебежа́ть / пробежа́ть / оббежа́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Le garçon a vite traversé la rue en courant.",
   "choix": [
    "перебежа́л",
    "пробежа́л",
    "оббежа́л"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "pere"
  },
  {
   "id": "phr3_per13",
   "type": "phrase",
   "avant": "У́тром она́ ",
   "reponse": "пробежа́ла",
   "apres": " пять киломе́тров в па́рке.",
   "accepte": [],
   "indice": "перебежа́ть / пробежа́ть / оббежа́ть",
   "question": "Traverser, passer ou contourner ? пере-, про- ou об-",
   "cas": "prefixe",
   "sousCategorie": "pfx_choix",
   "fr": "Ce matin, elle a couru cinq kilomètres dans le parc.",
   "choix": [
    "перебежа́ла",
    "пробежа́ла",
    "оббежа́ла"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "pro"
  },
  {
   "id": "phr3_lib1",
   "type": "phrase",
   "avant": "По доро́ге домо́й Мари́на ",
   "reponse": "зашла́",
   "apres": " в апте́ку.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : passer brièvement, en chemin",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "En rentrant chez elle, Marina est passée à la pharmacie.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "za"
  },
  {
   "id": "phr3_lib2",
   "type": "phrase",
   "avant": "Ве́чером к нам на пять мину́т ",
   "reponse": "зашёл",
   "apres": " сосе́д.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : passer brièvement, en chemin",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le soir, le voisin est passé nous voir cinq minutes.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "za"
  },
  {
   "id": "phr3_lib3",
   "type": "phrase",
   "avant": "Со́лнце ",
   "reponse": "зашло́",
   "apres": " за го́ру, и ста́ло темно́.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : passer derrière",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le soleil est passé derrière la montagne et il a fait sombre.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "za"
  },
  {
   "id": "phr3_lib4",
   "type": "phrase",
   "avant": "Маши́на ",
   "reponse": "зае́хала",
   "apres": " за у́гол, и мы её бо́льше не ви́дели.",
   "accepte": [],
   "indice": "е́хать",
   "question": "Verbe de base + préfixe : passer derrière",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "La voiture a tourné au coin et nous ne l’avons plus vue.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "za"
  },
  {
   "id": "phr3_lib5",
   "type": "phrase",
   "avant": "Мы ",
   "reponse": "зае́хали",
   "apres": " к ба́бушке на час и пое́хали да́льше.",
   "accepte": [],
   "indice": "е́хать",
   "question": "Verbe de base + préfixe : passer brièvement, en chemin",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Nous sommes passés une heure chez grand-mère, puis nous avons continué la route.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "za"
  },
  {
   "id": "phr3_lib6",
   "type": "phrase",
   "avant": "Альпини́сты ",
   "reponse": "взошли́",
   "apres": " на го́ру за шесть часо́в.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : monter",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Les alpinistes ont gravi la montagne en six heures.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "vz"
  },
  {
   "id": "phr3_lib7",
   "type": "phrase",
   "avant": "Самолёт ",
   "reponse": "взлете́л",
   "apres": " и взял курс на Петербу́рг.",
   "accepte": [],
   "indice": "лете́ть",
   "question": "Verbe de base + préfixe : monter, décoller",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "L’avion a décollé et a mis le cap sur Pétersbourg.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "vz"
  },
  {
   "id": "phr3_lib8",
   "type": "phrase",
   "avant": "Он бы́стро ",
   "reponse": "взбежа́л",
   "apres": " по ле́стнице на тре́тий эта́ж.",
   "accepte": [],
   "indice": "бежа́ть",
   "question": "Verbe de base + préfixe : monter",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Il a vite monté l’escalier en courant jusqu’au deuxième étage.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "vz"
  },
  {
   "id": "phr3_lib9",
   "type": "phrase",
   "avant": "Дельфи́н ",
   "reponse": "всплыл",
   "apres": " на пове́рхность и сно́ва исче́з.",
   "accepte": [],
   "indice": "плыть",
   "question": "Verbe de base + préfixe : remonter à la surface",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le dauphin est remonté à la surface et a de nouveau disparu.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_plyt",
   "cellule": "vz"
  },
  {
   "id": "phr3_lib10",
   "type": "phrase",
   "avant": "Пассажи́ры ",
   "reponse": "сошли́",
   "apres": " с корабля́ на бе́рег.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : descendre",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Les passagers sont descendus du bateau sur le rivage.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "s"
  },
  {
   "id": "phr3_lib11",
   "type": "phrase",
   "avant": "Лы́жник ",
   "reponse": "съе́хал",
   "apres": " с горы́ за две мину́ты.",
   "accepte": [],
   "indice": "е́хать",
   "question": "Verbe de base + préfixe : descendre",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le skieur a descendu la montagne en deux minutes.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "s"
  },
  {
   "id": "phr3_lib12",
   "type": "phrase",
   "avant": "Пти́ца ",
   "reponse": "слете́ла",
   "apres": " с кры́ши на зе́млю.",
   "accepte": [],
   "indice": "лете́ть",
   "question": "Verbe de base + préfixe : descendre",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "L’oiseau est descendu du toit jusqu’au sol.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_letet",
   "cellule": "s"
  },
  {
   "id": "phr3_lib13",
   "type": "phrase",
   "avant": "Де́ти ",
   "reponse": "сбежа́ли",
   "apres": " с горы́ к реке́.",
   "accepte": [],
   "indice": "бежа́ть",
   "question": "Verbe de base + préfixe : descendre",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Les enfants ont dévalé la colline jusqu’à la rivière.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_bezhat",
   "cellule": "s"
  },
  {
   "id": "phr3_lib14",
   "type": "phrase",
   "avant": "От гости́ницы мы пешко́м ",
   "reponse": "дошли́",
   "apres": " до Кра́сной пло́щади за де́сять мину́т.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : aller jusqu’à",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "De l’hôtel, nous avons rejoint la place Rouge à pied en dix minutes.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "do"
  },
  {
   "id": "phr3_lib15",
   "type": "phrase",
   "avant": "Когда́ мы ",
   "reponse": "вошли́",
   "apres": " в зал, конце́рт уже́ начался́.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : entrer",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Quand nous sommes entrés dans la salle, le concert avait déjà commencé.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "v"
  },
  {
   "id": "phr3_lib16",
   "type": "phrase",
   "avant": "Спекта́кль зако́нчился, и мы ",
   "reponse": "вы́шли",
   "apres": " из теа́тра.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : sortir",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le spectacle s’est terminé et nous sommes sortis du théâtre.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "vy"
  },
  {
   "id": "phr3_lib17",
   "type": "phrase",
   "avant": "Он ",
   "reponse": "подошёл",
   "apres": " к окну́ и откры́л его́.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : s’approcher",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Il s’est approché de la fenêtre et l’a ouverte.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pod"
  },
  {
   "id": "phr3_lib18",
   "type": "phrase",
   "avant": "Она́ ",
   "reponse": "отошла́",
   "apres": " от окна́ и се́ла за стол.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : s’écarter",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Elle s’est écartée de la fenêtre et s’est assise à la table.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "ot"
  },
  {
   "id": "phr3_lib19",
   "type": "phrase",
   "avant": "Гид сказа́л, что на́до ",
   "reponse": "перейти́",
   "apres": " мост и поверну́ть напра́во.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : traverser",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le guide a dit qu’il fallait traverser le pont et tourner à droite.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pere"
  },
  {
   "id": "phr3_lib20",
   "type": "phrase",
   "avant": "Музе́й был закры́т, и мы ",
   "reponse": "прошли́",
   "apres": " ми́мо.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : passer devant",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Le musée était fermé et nous sommes passés devant sans nous arrêter.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "pro"
  },
  {
   "id": "phr3_lib21",
   "type": "phrase",
   "avant": "Мы ",
   "reponse": "обошли́",
   "apres": " вокру́г о́зера за два часа́.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : faire le tour",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Nous avons fait le tour du lac en deux heures.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "ob"
  },
  {
   "id": "phr3_lib22",
   "type": "phrase",
   "avant": "Колле́га уже́ ",
   "reponse": "ушёл",
   "apres": " домо́й, позвони́те за́втра.",
   "accepte": [],
   "indice": "идти́",
   "question": "Verbe de base + préfixe : partir",
   "cas": "prefixe",
   "sousCategorie": "pfx_libre",
   "fr": "Mon collègue est déjà rentré chez lui, rappelez demain.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_idti",
   "cellule": "u"
  },
  {
   "id": "phr3_pv1",
   "type": "phrase",
   "avant": "Врач ",
   "reponse": "вошёл",
   "apres": " в кабине́т и сел за стол.",
   "accepte": [],
   "indice": "войти́ / въе́хать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Le médecin est entré dans le cabinet et s’est assis à son bureau.",
   "choix": [
    "вошёл",
    "въе́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vojti"
  },
  {
   "id": "phr3_pv2",
   "type": "phrase",
   "avant": "Грузови́к ",
   "reponse": "въе́хал",
   "apres": " во двор магази́на.",
   "accepte": [],
   "indice": "войти́ / въе́хать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Le camion est entré dans la cour du magasin.",
   "choix": [
    "вошёл",
    "въе́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vehat"
  },
  {
   "id": "phr3_pv3",
   "type": "phrase",
   "avant": "Мы ",
   "reponse": "вы́шли",
   "apres": " из метро́ и пошли́ к теа́тру.",
   "accepte": [],
   "indice": "вы́йти / вы́ехать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Nous sommes sortis du métro et sommes allés vers le théâtre.",
   "choix": [
    "вы́шли",
    "вы́ехали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyjti"
  },
  {
   "id": "phr3_pv4",
   "type": "phrase",
   "avant": "В суббо́ту у́тром мы ",
   "reponse": "вы́ехали",
   "apres": " из Москвы́ на маши́не.",
   "accepte": [],
   "indice": "вы́йти / вы́ехать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Samedi matin, nous avons quitté Moscou en voiture.",
   "choix": [
    "вы́шли",
    "вы́ехали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_pv5",
   "type": "phrase",
   "avant": "Пассажи́ры ",
   "reponse": "вы́шли",
   "apres": " из авто́буса на остано́вке.",
   "accepte": [],
   "indice": "вы́йти / вы́ехать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Les passagers sont descendus du bus à l’arrêt.",
   "choix": [
    "вы́шли",
    "вы́ехали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyjti"
  },
  {
   "id": "phr3_pv6",
   "type": "phrase",
   "avant": "Велосипеди́ст ",
   "reponse": "въе́хал",
   "apres": " в парк.",
   "accepte": [],
   "indice": "войти́ / въе́хать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Le cycliste est entré dans le parc.",
   "choix": [
    "вошёл",
    "въе́хал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vehat"
  },
  {
   "id": "phr3_pv7",
   "type": "phrase",
   "avant": "Ко́шка ",
   "reponse": "вошла́",
   "apres": " в ку́хню и се́ла у холоди́льника.",
   "accepte": [],
   "indice": "войти́ / въе́хать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "Le chat est entré dans la cuisine et s’est assis près du réfrigérateur.",
   "choix": [
    "вошла́",
    "въе́хала"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vojti"
  },
  {
   "id": "phr3_pv8",
   "type": "phrase",
   "avant": "Маши́на ско́рой по́мощи ",
   "reponse": "вы́ехала",
   "apres": " из гаража́.",
   "accepte": [],
   "indice": "вы́йти / вы́ехать",
   "question": "À pied ou en véhicule ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_pied_vehicule",
   "fr": "L’ambulance est sortie du garage.",
   "choix": [
    "вы́шла",
    "вы́ехала"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_asp1",
   "type": "phrase",
   "avant": "Обы́чно я ",
   "reponse": "выезжа́ю",
   "apres": " из до́ма в во́семь.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Habitude ou fait unique ? Quel temps ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "D’habitude, je pars de chez moi à huit heures.",
   "choix": [
    "выезжа́ю",
    "вы́еду"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyezzhat"
  },
  {
   "id": "phr3_asp2",
   "type": "phrase",
   "avant": "Как то́лько мы ",
   "reponse": "вы́едем",
   "apres": " из го́рода, я тебе́ позвоню́.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Habitude ou fait unique ? Quel temps ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Dès que nous serons sortis de la ville, je t’appellerai.",
   "choix": [
    "выезжа́ем",
    "вы́едем"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_asp3",
   "type": "phrase",
   "avant": "Он уже́ ",
   "reponse": "вы́ехал",
   "apres": " из о́фиса и ско́ро бу́дет до́ма.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Processus ou résultat ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Il est déjà parti du bureau et sera bientôt à la maison.",
   "choix": [
    "выезжа́л",
    "вы́ехал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_asp4",
   "type": "phrase",
   "avant": "Ра́ньше он ка́ждый день ",
   "reponse": "выезжа́л",
   "apres": " на рабо́ту в семь утра́.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Habitude ou fait unique ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Avant, il partait au travail tous les jours à sept heures du matin.",
   "choix": [
    "выезжа́л",
    "вы́ехал"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyezzhat"
  },
  {
   "id": "phr3_asp5",
   "type": "phrase",
   "avant": "Мы как раз ",
   "reponse": "въезжа́ли",
   "apres": " в го́род, когда́ ты позвони́л.",
   "accepte": [],
   "indice": "въезжа́ть / въе́хать",
   "question": "Processus ou résultat ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Nous étions justement en train d’entrer dans la ville quand tu as appelé.",
   "choix": [
    "въезжа́ли",
    "въе́хали"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vezzhat"
  },
  {
   "id": "phr3_asp6",
   "type": "phrase",
   "avant": "Она́ ",
   "reponse": "въе́хала",
   "apres": " на парко́вку, вы́шла из маши́ны и пошла́ в о́фис.",
   "accepte": [],
   "indice": "въезжа́ть / въе́хать",
   "question": "Processus ou résultat ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Elle est entrée sur le parking, est sortie de la voiture et est allée au bureau.",
   "choix": [
    "въезжа́ла",
    "въе́хала"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vehat"
  },
  {
   "id": "phr3_asp7",
   "type": "phrase",
   "avant": "Приве́т! Мы уже́ ",
   "reponse": "въезжа́ем",
   "apres": " в го́род, бу́дем че́рез де́сять мину́т.",
   "accepte": [],
   "indice": "въезжа́ть / въе́хать",
   "question": "Présent ou futur ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Salut ! Nous entrons déjà dans la ville, nous serons là dans dix minutes.",
   "choix": [
    "въезжа́ем",
    "въе́дем"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vezzhat"
  },
  {
   "id": "phr3_asp8",
   "type": "phrase",
   "avant": "Моя́ ба́бушка никогда́ не ",
   "reponse": "выезжа́ла",
   "apres": " из родно́й дере́вни.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Après никогда́ не : quel aspect ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Ma grand-mère n’est jamais sortie de son village natal.",
   "choix": [
    "выезжа́ла",
    "вы́ехала"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyezzhat"
  },
  {
   "id": "phr3_asp9",
   "type": "phrase",
   "avant": "Напиши́ мне, когда́ бу́дешь ",
   "reponse": "выезжа́ть",
   "apres": " из до́ма.",
   "accepte": [],
   "indice": "выезжа́ть / вы́ехать",
   "question": "Après бу́дешь : quel infinitif ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Écris-moi quand tu partiras de chez toi.",
   "choix": [
    "выезжа́ть",
    "вы́ехать"
   ],
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyezzhat"
  },
  {
   "id": "phr3_asp10",
   "type": "phrase",
   "avant": "Здесь у́зкие воро́та: ",
   "reponse": "въезжа́йте",
   "apres": " во двор ме́дленно!",
   "accepte": [],
   "indice": "въезжа́ть",
   "question": "Impératif, вы",
   "cas": "prefixe",
   "sousCategorie": "pfx_aspect",
   "fr": "Le portail est étroit : entrez lentement dans la cour !",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vezzhat"
  },
  {
   "id": "phr3_vu1",
   "type": "phrase",
   "avant": "А́нны нет в Москве́: она́ ",
   "reponse": "уе́хала",
   "apres": " в о́тпуск до понеде́льника.",
   "accepte": [],
   "indice": "вы́ехать / уе́хать",
   "question": "Quitter un point, ou ne plus être là ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_vy_u",
   "fr": "Anna n’est pas à Moscou : elle est partie en congé jusqu’à lundi.",
   "choix": [
    "вы́ехала",
    "уе́хала"
   ],
   "bloc": 3,
   "note": "Вы́ехать : le moment où l’on quitte un point. Уе́хать : la personne est partie, elle n’est plus là.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "u"
  },
  {
   "id": "phr3_vu2",
   "type": "phrase",
   "avant": "Курье́р уже́ ",
   "reponse": "вы́ехал",
   "apres": " к вам, он бу́дет че́рез полчаса́.",
   "accepte": [],
   "indice": "вы́ехать / уе́хать",
   "question": "Quitter un point, ou ne plus être là ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_vy_u",
   "fr": "Le coursier est déjà en route vers vous, il sera là dans une demi-heure.",
   "choix": [
    "вы́ехал",
    "уе́хал"
   ],
   "bloc": 3,
   "note": "Вы́ехать : le moment où l’on quitte un point. Уе́хать : la personne est partie, elle n’est plus là.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_vu3",
   "type": "phrase",
   "avant": "Его́ уже́ нет на рабо́те, он ",
   "reponse": "уе́хал",
   "apres": " домо́й.",
   "accepte": [],
   "indice": "вы́ехать / уе́хать",
   "question": "Quitter un point, ou ne plus être là ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_vy_u",
   "fr": "Il n’est plus au travail, il est rentré chez lui.",
   "choix": [
    "вы́ехал",
    "уе́хал"
   ],
   "bloc": 3,
   "note": "Вы́ехать : le moment où l’on quitte un point. Уе́хать : la personne est partie, elle n’est plus là.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_pfx_ehat",
   "cellule": "u"
  },
  {
   "id": "phr3_vu4",
   "type": "phrase",
   "avant": "Я то́лько что ",
   "reponse": "вы́ехал",
   "apres": " из гаража́, бу́ду че́рез час.",
   "accepte": [
    "вы́ехала"
   ],
   "indice": "вы́ехать / уе́хать",
   "question": "Quitter un point, ou ne plus être là ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_vy_u",
   "fr": "Je viens de sortir du garage, je serai là dans une heure.",
   "choix": [
    "вы́ехал",
    "уе́хал"
   ],
   "bloc": 3,
   "note": "Вы́ехать : le moment où l’on quitte un point. Уе́хать : la personne est partie, elle n’est plus là.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vyehat"
  },
  {
   "id": "phr3_pr1",
   "type": "phrase",
   "avant": "Он вошёл ",
   "reponse": "в ко́мнату",
   "apres": " и закры́л дверь.",
   "accepte": [],
   "indice": "ко́мната",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Il est entré dans la pièce et a fermé la porte.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 3,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr2",
   "type": "phrase",
   "avant": "Она́ вы́шла ",
   "reponse": "из до́ма",
   "apres": " и пошла́ на рабо́ту.",
   "accepte": [
    "из до́му"
   ],
   "indice": "дом",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Elle est sortie de chez elle et est allée au travail.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 1,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr3",
   "type": "phrase",
   "avant": "Грузови́к въе́хал ",
   "reponse": "во двор",
   "apres": ".",
   "accepte": [],
   "indice": "двор",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Le camion est entré dans la cour.",
   "choix": null,
   "bloc": 3,
   "note": "Devant deux consonnes dont la première est в ou ф, в devient во : во двор, во Фра́нцию.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_pr4",
   "type": "phrase",
   "avant": "Мы вы́ехали ",
   "reponse": "из го́рода",
   "apres": " в шесть утра́.",
   "accepte": [],
   "indice": "го́род",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Nous sommes sortis de la ville à six heures du matin.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 1,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr5",
   "type": "phrase",
   "avant": "Маши́на вы́ехала ",
   "reponse": "с парко́вки",
   "apres": " и поверну́ла напра́во.",
   "accepte": [],
   "indice": "парко́вка",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "La voiture est sortie du parking et a tourné à droite.",
   "choix": null,
   "bloc": 3,
   "note": "На парко́вку, donc с парко́вки : с répond à на, из répond à в.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_pr6",
   "type": "phrase",
   "avant": "Официа́нт подошёл ",
   "reponse": "к столу́",
   "apres": ".",
   "accepte": [],
   "indice": "стол",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Le serveur s’est approché de la table.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 2,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr7",
   "type": "phrase",
   "avant": "Отойди́те, пожа́луйста, ",
   "reponse": "от две́ри",
   "apres": "!",
   "accepte": [],
   "indice": "дверь",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Écartez-vous de la porte, s’il vous plaît !",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_pr8",
   "type": "phrase",
   "avant": "Мы дое́хали ",
   "reponse": "до аэропо́рта",
   "apres": " за со́рок мину́т.",
   "accepte": [],
   "indice": "аэропо́рт",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Nous avons atteint l’aéroport en quarante minutes.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_pr9",
   "type": "phrase",
   "avant": "Тури́сты перешли́ ",
   "reponse": "че́рез ре́ку",
   "apres": " по мосту́.",
   "accepte": [
    "ре́ку"
   ],
   "indice": "река́",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Les touristes ont traversé la rivière par le pont.",
   "choix": null,
   "bloc": 3,
   "note": "Перейти́ ре́ку, sans préposition, est tout aussi correct.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 3,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr10",
   "type": "phrase",
   "avant": "Мы прошли́ ",
   "reponse": "ми́мо музе́я",
   "apres": " и не заме́тили его́.",
   "accepte": [],
   "indice": "музе́й",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Nous sommes passés devant le musée sans le remarquer.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 1,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr11",
   "type": "phrase",
   "avant": "Самолёт пролете́л ",
   "reponse": "над го́родом",
   "apres": ".",
   "accepte": [],
   "indice": "го́род",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "L’avion est passé au-dessus de la ville.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 4,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr12",
   "type": "phrase",
   "avant": "Мы обошли́ ",
   "reponse": "вокру́г о́зера",
   "apres": " за два часа́.",
   "accepte": [
    "о́зеро"
   ],
   "indice": "о́зеро",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Nous avons fait le tour du lac en deux heures.",
   "choix": null,
   "bloc": 3,
   "note": "Обойти́ о́зеро, sans préposition, est tout aussi correct.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 1,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr13",
   "type": "phrase",
   "avant": "По доро́ге домо́й Ива́н зашёл ",
   "reponse": "к дру́гу",
   "apres": ".",
   "accepte": [],
   "indice": "друг",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "En rentrant chez lui, Ivan est passé chez un ami.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "vise": {
    "idx": 2,
    "nombre": "sg"
   }
  },
  {
   "id": "phr3_pr14",
   "type": "phrase",
   "avant": "Де́ти сбежа́ли ",
   "reponse": "с горы́",
   "apres": " к реке́.",
   "accepte": [],
   "indice": "гора́",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Les enfants ont dévalé la colline jusqu’à la rivière.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_pr15",
   "type": "phrase",
   "avant": "Альпини́сты взошли́ ",
   "reponse": "на го́ру",
   "apres": ".",
   "accepte": [],
   "indice": "гора́",
   "question": "Quelle préposition, quel cas ?",
   "cas": "prefixe",
   "sousCategorie": "pfx_preposition",
   "fr": "Les alpinistes ont gravi la montagne.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_ex1",
   "type": "phrase",
   "avant": "",
   "reponse": "Счастли́вого пути́",
   "apres": "!",
   "accepte": [],
   "indice": "счастли́вый путь",
   "question": "Ce que l’on dit à quelqu’un qui part",
   "cas": "prefixe",
   "sousCategorie": "pfx_expression",
   "fr": "Bon voyage !",
   "choix": null,
   "bloc": 3,
   "note": "Génitif : жела́ю est sous-entendu.",
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  },
  {
   "id": "phr3_ex2",
   "type": "phrase",
   "avant": "Води́тель не заме́тил поворо́т и ",
   "reponse": "въе́хал",
   "apres": " в де́рево.",
   "accepte": [],
   "indice": "въе́хать",
   "question": "Percuter : entrer dans",
   "cas": "prefixe",
   "sousCategorie": "pfx_expression",
   "fr": "Le conducteur n’a pas vu le virage et a percuté un arbre.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vehat"
  },
  {
   "id": "phr3_ex3",
   "type": "phrase",
   "avant": "Повтори́, пожа́луйста: я не ",
   "reponse": "въе́хал",
   "apres": ".",
   "accepte": [
    "въе́хала"
   ],
   "indice": "въе́хать",
   "question": "Familier : ne pas comprendre",
   "cas": "prefixe",
   "sousCategorie": "pfx_expression",
   "fr": "Répète, s’il te plaît : je n’ai pas pigé.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true,
   "porteur": "fx3_vehat"
  },
  {
   "id": "phr3_ex4",
   "type": "phrase",
   "avant": "Когда́ он стои́т в про́бке, он ча́сто выхо́дит ",
   "reponse": "из себя́",
   "apres": ".",
   "accepte": [],
   "indice": "себя́",
   "question": "S’énerver : sortir de…",
   "cas": "prefixe",
   "sousCategorie": "pfx_expression",
   "fr": "Quand il est dans un bouchon, il s’énerve souvent.",
   "choix": null,
   "bloc": 3,
   "note": null,
   "aValider": false,
   "sourceProf": true,
   "phraseReecrite": true
  }
 ],
 "sous": [
  {
   "id": "pfx_approche",
   "cas": "prefixe",
   "libelle": "Approche : при-, под-, до-",
   "cellule": null,
   "cles": [
    "pri",
    "pod",
    "do"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_eloignement",
   "cas": "prefixe",
   "libelle": "Éloignement : у-, от-",
   "cellule": null,
   "cles": [
    "u",
    "ot"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_dedans",
   "cas": "prefixe",
   "libelle": "Dedans, dehors : в-, вы-",
   "cellule": null,
   "cles": [
    "v",
    "vy"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_traversee",
   "cas": "prefixe",
   "libelle": "Traversée : пере-, про-",
   "cellule": null,
   "cles": [
    "pere",
    "pro"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_autour",
   "cas": "prefixe",
   "libelle": "Autour, en passant : об-, за-",
   "cellule": null,
   "cles": [
    "ob",
    "za"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_vertical",
   "cas": "prefixe",
   "libelle": "Vertical : с-, вз-",
   "cellule": null,
   "cles": [
    "s",
    "vz"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_conj_sg",
   "cas": "prefixe",
   "libelle": "Verbe à préfixe : je, tu, il",
   "cellule": null,
   "cles": [
    "ja",
    "ty",
    "on"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_conj_pl",
   "cas": "prefixe",
   "libelle": "Verbe à préfixe : nous, vous, ils",
   "cellule": null,
   "cles": [
    "my",
    "vy",
    "oni"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_passe",
   "cas": "prefixe",
   "libelle": "Verbe à préfixe : passé",
   "cellule": null,
   "cles": [
    "passe_m",
    "passe_f",
    "passe_n",
    "passe_pl"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_formes"
  },
  {
   "id": "pfx_imperatif",
   "cas": "prefixe",
   "libelle": "Verbe à préfixe : impératif",
   "cellule": null,
   "cles": [
    "imp_ty",
    "imp_vy"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_paire",
   "cas": "prefixe",
   "libelle": "Verbe à préfixe : partenaire perfectif",
   "cellule": null,
   "cles": [
    "perfectif"
   ],
   "nombre": "sg",
   "genre": "flexion",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_choix",
   "cas": "prefixe",
   "libelle": "Choisir le préfixe",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_libre",
   "cas": "prefixe",
   "libelle": "Trouver le verbe à préfixe",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_sens"
  },
  {
   "id": "pfx_pied_vehicule",
   "cas": "prefixe",
   "libelle": "À pied ou en véhicule : в-, вы-",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_aspect",
   "cas": "prefixe",
   "libelle": "въезжа́ть / въе́хать, выезжа́ть / вы́ехать en contexte",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_vy_u",
   "cas": "prefixe",
   "libelle": "вы́ехать ou уе́хать",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_v_vy"
  },
  {
   "id": "pfx_preposition",
   "cas": "prefixe",
   "libelle": "Préposition et cas après le préfixe",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_prepositions"
  },
  {
   "id": "pfx_expression",
   "cas": "prefixe",
   "libelle": "Expressions avec un verbe à préfixe",
   "cellule": null,
   "cles": [],
   "nombre": "sg",
   "genre": "phrase",
   "regle": "gram_pfx_expressions"
  }
 ],
 "points": [
  {
   "id": "gram_pfx_sens",
   "titre": "Les préfixes des verbes de mouvement",
   "cas": "prefixe",
   "bloc": 3,
   "regle": "Le préfixe dit la direction du mouvement, le verbe de base dit la manière : идти́ à pied, е́хать en véhicule, лете́ть en volant, плыть à la nage ou en bateau, бежа́ть en courant. Six familles : approche (при-, под-, до-), éloignement (у-, от-), dedans et dehors (в-, вы-), traversée (пере-, про-), autour (об-), vertical (с- vers le bas, вз- ou вс- vers le haut). За- a deux sens : une visite brève en chemin, ou un mouvement derrière un objet. Avec un préfixe, le verbe unidirectionnel devient perfectif.",
   "tableau": [
    [
     "Préfixe",
     "Sens",
     "Exemple"
    ],
    [
     "при-",
     "arrivée au but",
     "прийти́ на рабо́ту"
    ],
    [
     "у-",
     "départ, on n’est plus là",
     "уйти́ с рабо́ты"
    ],
    [
     "в- (во-, въ-)",
     "vers l’intérieur",
     "войти́ в класс"
    ],
    [
     "вы-",
     "vers l’extérieur",
     "вы́йти из магази́на"
    ],
    [
     "под- (подо-, подъ-)",
     "approche, tout près",
     "подойти́ к две́ри"
    ],
    [
     "от- (ото-, отъ-)",
     "on s’écarte un peu",
     "отойти́ от две́ри"
    ],
    [
     "до-",
     "jusqu’à une limite",
     "дойти́ до угла́"
    ],
    [
     "пере-",
     "d’un côté à l’autre",
     "перейти́ доро́гу"
    ],
    [
     "про-",
     "à travers, devant, une distance",
     "пройти́ ми́мо ба́нка"
    ],
    [
     "об- (обо-, объ-)",
     "autour, contournement",
     "обойти́ лу́жу"
    ],
    [
     "за-",
     "visite brève ; derrière",
     "зайти́ к сосе́ду, зайти́ за у́гол"
    ],
    [
     "с- (со-, съ-)",
     "de haut en bas",
     "сойти́ с по́езда"
    ],
    [
     "вз- (взо-, вс-)",
     "de bas en haut",
     "взойти́ на холм"
    ]
   ],
   "exemples": [
    "Мы дошли́ до теа́тра и вошли́ в зал.",
    "Он вы́шел из метро́ и перешёл доро́гу."
   ]
  },
  {
   "id": "gram_pfx_prepositions",
   "titre": "Quelle préposition après quel préfixe",
   "cas": "prefixe",
   "bloc": 3,
   "regle": "Le préfixe appelle presque toujours la même préposition, et la préposition commande le cas. Vers un lieu : в ou на avec l’accusatif. Vers une personne ou un objet : к avec le datif. Point de départ : из, с ou от avec le génitif. Пере-, про- et об- se construisent aussi sans préposition, avec l’accusatif direct.",
   "tableau": [
    [
     "Préfixe",
     "Construction",
     "Exemple"
    ],
    [
     "при-",
     "в, на + acc. ; к + dat.",
     "прие́хать в Москву́, прийти́ к врачу́"
    ],
    [
     "у-",
     "из, с, от + gén.",
     "уе́хать из Пари́жа"
    ],
    [
     "в-",
     "в + acc.",
     "въе́хать в го́род, во двор"
    ],
    [
     "вы-",
     "из, с + gén.",
     "вы́ехать из го́рода, с парко́вки"
    ],
    [
     "под-",
     "к + dat.",
     "подъе́хать к вокза́лу"
    ],
    [
     "от-",
     "от + gén.",
     "отъе́хать от вокза́ла"
    ],
    [
     "до-",
     "до + gén.",
     "дое́хать до це́нтра"
    ],
    [
     "пере-",
     "acc. ; че́рез + acc.",
     "перейти́ мост, че́рез мост"
    ],
    [
     "про-",
     "acc. ; ми́мо + gén. ; че́рез + acc.",
     "пройти́ ми́мо шко́лы"
    ],
    [
     "об-",
     "acc. ; вокру́г + gén.",
     "обойти́ парк, вокру́г па́рка"
    ],
    [
     "за-",
     "к + dat. ; в + acc. ; за + acc.",
     "зайти́ к сосе́ду, в апте́ку, за у́гол"
    ],
    [
     "с-",
     "с + gén.",
     "съе́хать с моста́"
    ],
    [
     "вз-",
     "на + acc.",
     "взойти́ на холм"
    ]
   ],
   "exemples": [
    "Маши́на вы́ехала с парко́вки и въе́хала во двор.",
    "Мы прошли́ ми́мо ба́нка и дошли́ до реки́."
   ]
  },
  {
   "id": "gram_pfx_v_vy",
   "titre": "в- et вы- : à pied ou en véhicule",
   "cas": "prefixe",
   "bloc": 3,
   "regle": "À pied : входи́ть – войти́, выходи́ть – вы́йти. En véhicule : въезжа́ть – въе́хать, выезжа́ть – вы́ехать. Trois pièges. L’imperfectif en véhicule se forme sur -езжа́ть, jamais sur -е́здить. Devant е, le préfixe prend un signe dur : въе́хать, mais войти́. Au perfectif, вы- attire toujours l’accent : вы́ехать, вы́еду, вы́йти, вы́шел ; à l’imperfectif il le perd : выезжа́ть, выходи́ть. Le perfectif n’a pas de présent : въе́ду et вы́еду sont des futurs. Вы́ехать dit le moment où l’on quitte un point ; уе́хать dit que la personne est partie et n’est plus là.",
   "tableau": [
    [
     "",
     "à pied",
     "en véhicule",
     "préposition"
    ],
    [
     "vers l’intérieur",
     "входи́ть – войти́",
     "въезжа́ть – въе́хать",
     "в гара́ж, во двор, на парко́вку"
    ],
    [
     "vers l’extérieur",
     "выходи́ть – вы́йти",
     "выезжа́ть – вы́ехать",
     "из гаража́, с парко́вки"
    ]
   ],
   "exemples": [
    "Мы вы́ехали из Москвы́ в шесть утра́.",
    "А́нны нет: она́ уе́хала в о́тпуск.",
    "Че́рез мину́ту мы въе́дем в тунне́ль."
   ]
  },
  {
   "id": "gram_pfx_formes",
   "titre": "Orthographe et passé des verbes à préfixe",
   "cas": "prefixe",
   "bloc": 3,
   "regle": "Avec идти́, le radical devient -йти et un préfixe terminé par une consonne prend un о : войти́, подойти́, отойти́, обойти́, сойти́, взойти́ ; прийти́ s’écrit sans й double. Avec е́хать, un préfixe terminé par une consonne prend un signe dur : въе́хать, подъе́хать, отъе́хать, объе́хать, съе́хать. Le passé des verbes en -йти est irrégulier : -шёл, -шла́, -шло́, -шли́. Les autres sont réguliers : прие́хал, прилете́л, приплы́л, прибежа́л.",
   "tableau": [
    [
     "Infinitif",
     "он",
     "она́",
     "они́"
    ],
    [
     "войти́",
     "вошёл",
     "вошла́",
     "вошли́"
    ],
    [
     "вы́йти",
     "вы́шел",
     "вы́шла",
     "вы́шли"
    ],
    [
     "подойти́",
     "подошёл",
     "подошла́",
     "подошли́"
    ],
    [
     "въе́хать",
     "въе́хал",
     "въе́хала",
     "въе́хали"
    ],
    [
     "приплы́ть",
     "приплы́л",
     "приплыла́",
     "приплы́ли"
    ]
   ],
   "exemples": [
    "Он вошёл в зал, а она́ вы́шла.",
    "Такси́ подъе́хало к вокза́лу."
   ]
  },
  {
   "id": "gram_pfx_expressions",
   "titre": "Expressions",
   "cas": "prefixe",
   "bloc": 3,
   "regle": "Счастли́вого пути́ ! se dit à quelqu’un qui part en voyage ; le génitif s’explique par un жела́ю sous-entendu. Въе́хать в де́рево : percuter un arbre. Я не въе́хал, familier, entre amis : je n’ai pas compris. Выходи́ть из себя́ : s’énerver, sortir de ses gonds.",
   "tableau": [],
   "exemples": [
    "Счастли́вого пути́!",
    "Повтори́, пожа́луйста: я не въе́хал.",
    "В про́бке он ча́сто выхо́дит из себя́."
   ]
  }
 ]
};

if (typeof window !== 'undefined') window.BLOC3 = BLOC3;
