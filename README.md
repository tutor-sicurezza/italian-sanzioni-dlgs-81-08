# italian-sanzioni-dlgs-81-08

[![License: CC BY-SA 4.0](https://img.shields.io/badge/Data-CC--BY--SA%204.0-blue.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Italy](https://img.shields.io/badge/country-Italy-008c45.svg)](https://it.wikipedia.org/wiki/Decreto_legislativo_9_aprile_2008,_n._81)
[![D.Lgs 81/08](https://img.shields.io/badge/normativa-D.Lgs%2081%2F08-red)](https://www.gazzettaufficiale.it/eli/id/2008/04/30/008G0104/sg)

Dataset strutturato e citabile di tutte le **sanzioni penali e amministrative** del Decreto legislativo 9 aprile 2008, n. 81 (Testo Unico Sicurezza sul Lavoro — TUS). Una riga per ogni sanzione con: articolo, comma, soggetto destinatario, descrizione della condotta, tipo (penale/amministrativa), range di arresto, range di ammenda con **rivalutazione 2026** ex art. 306 c. 4-bis, oblabilità ex D.Lgs 758/94.

> Il dataset copre il Titolo XII (artt. 55-60) e le sanzioni speciali cross-Titoli (attrezzature, cantieri, amianto, chimico, biologico, ATEX, ecc.), per un totale di **50+ fattispecie** mappate.

## English summary

Structured, citable dataset of all criminal and administrative sanctions in the Italian Workplace Safety Act (Legislative Decree 81/2008). One row per sanction with article, paragraph, addressee, conduct description, penalty type, arrest range, monetary range (revalued per art. 306 §4-bis), and eligibility for the special extinguishment procedure under Legislative Decree 758/1994. Data CC-BY-SA 4.0, code MIT.

## Statistiche dataset

| Indicatore | Valore |
|---|---|
| Numero di fattispecie | 50 |
| Sanzioni penali | 43 |
| Sanzioni amministrative | 7 |
| Soggetti coperti | datore di lavoro, dirigente, preposto, lavoratore, medico competente, coordinatore CSP/CSE, progettista, fabbricante, installatore |
| Ammenda massima | € 12.000 |
| Arresto massimo (TUS) | 24 mesi (omessa designazione RSPP) |
| Pena massima inclusa | reclusione fino a 7 anni (art. 589 c.p. via art. 300 TUS) |

## Schema

Ogni record JSON segue questo schema:

```ts
{
  id: string;                       // identificativo stabile
  articolo: string;                 // "art. 55 c. 1 lett. a)"
  comma: string;                    // "1a"
  soggetto: string[];               // ["datore di lavoro", "dirigente"]
  descrizione: string;              // condotta sanzionata
  materia: string;                  // valutazione_rischi | formazione | dpi | ...
  tipo: "penale" | "amministrativa";
  arrestoMinMesi: number;           // 0 se non previsto
  arrestoMaxMesi: number;
  ammendaMinEur: number;
  ammendaMaxEur: number;
  oblabilita: boolean;              // procedura D.Lgs 758/94
  note: string;
  riferimentoRivalutazione: string; // decreto direttoriale applicato
}
```

## Esempi d’uso

### JavaScript / TypeScript

```ts
import { SANZIONI, sanzioniBySoggetto, sanzioniByTipo } from './index';

// Tutte le sanzioni a carico del preposto
const preposto = sanzioniBySoggetto('preposto');

// Solo le sanzioni amministrative
const amministrative = sanzioniByTipo('amministrativa');

// Range edittale per "formazione"
const formazione = SANZIONI.filter((s) => s.materia === 'formazione');
console.log(formazione.map((s) => `${s.articolo}: €${s.ammendaMinEur}-${s.ammendaMaxEur}`));
```

### Python

```python
import json

with open('data/sanzioni.json', encoding='utf-8') as f:
    sanzioni = json.load(f)

# Sanzioni penali con arresto massimo >= 6 mesi
gravi = [s for s in sanzioni if s['tipo'] == 'penale' and s['arrestoMaxMesi'] >= 6]
for s in gravi:
    print(f"{s['articolo']}: {s['descrizione'][:80]}")
```

### curl

```bash
curl -s https://raw.githubusercontent.com/tutor-sicurezza/sicurezza/italian-sanzioni-dlgs-81-08/main/data/sanzioni.json \
  | jq '.[] | select(.materia=="cantieri") | {articolo, ammendaMaxEur}'
```

## Use case

Questo dataset alimenta il **calcolatore sanzioni** di 123Formazione (sito di consulenza sulla sicurezza sul lavoro): <https://123formazione.com/strumenti/calcolatore-sanzioni>. Il calcolatore consente di stimare l’esposizione economica complessiva di un’impresa in caso di accertamento ispettivo INL/ASL.

## Note legali

- Gli **importi** sono espressi in euro e tengono conto della rivalutazione periodica prevista dall’art. 306 c. 4-bis D.Lgs 81/08. L’ultimo decreto direttoriale del Ministero del Lavoro (D.D. 111/2023) ha disposto un incremento del 15,9% rispetto agli importi originari. Verificare sempre la Gazzetta Ufficiale per provvedimenti successivi.
- L’**oblabilità** indica solo l’astratta ammissibilità della procedura speciale di estinzione del reato ex artt. 20-24 D.Lgs 758/94 (prescrizione + pagamento di un quarto del massimo dell’ammenda). L’applicazione concreta dipende dalla persistenza della violazione e dall’assenza di pericolo grave.
- Il dataset ha finalità **informative e di ricerca**. Non costituisce consulenza legale. Per situazioni concrete consultare un professionista abilitato.

## Citation

Se utilizzi questo dataset in pubblicazioni accademiche, articoli giornalistici o report tecnici, cita come segue (vedi anche `CITATION.cff`):

> 123Formazione (2026). *italian-sanzioni-dlgs-81-08: dataset strutturato delle sanzioni del Testo Unico Sicurezza sul Lavoro (D.Lgs 81/2008)*. Versione 1.0.0. <https://github.com/tutor-sicurezza/italian-sanzioni-dlgs-81-08>

## License

- **Dati** (`data/*.json`): [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)
- **Codice** (`index.ts`, esempi): [MIT License](./LICENSE)

## Related repositories

Repository complementari del network `tutor-sicurezza`:

- [dlgs-81-08-testo-unico](https://github.com/tutor-sicurezza/dlgs-81-08-testo-unico) — testo integrale TUS in Markdown
- [dlgs-81-08-glossario](https://github.com/tutor-sicurezza/dlgs-81-08-glossario) — glossario terminologico
- [accordi-stato-regioni-sicurezza-lavoro](https://github.com/tutor-sicurezza/accordi-stato-regioni-sicurezza-lavoro) — Accordi Stato-Regioni formazione
- [scadenze-formazione-calculator](https://github.com/tutor-sicurezza/scadenze-formazione-calculator) — calcolatore scadenze formative
- [verifiche-periodiche-inail-attrezzature](https://github.com/tutor-sicurezza/verifiche-periodiche-inail-attrezzature) — verifiche INAIL Allegato VII
- [italian-ateco-database](https://github.com/tutor-sicurezza/italian-ateco-database) — codici ATECO
- [italian-province-regioni-dataset](https://github.com/tutor-sicurezza/italian-province-regioni-dataset) — province e regioni
- [comuni-italiani-istat](https://github.com/tutor-sicurezza/comuni-italiani-istat) — comuni ISTAT
- [haccp-italia-normativa-regionale](https://github.com/tutor-sicurezza/haccp-italia-normativa-regionale) — HACCP regionale
- [chrome-extension-italian-workplace-safety](https://github.com/tutor-sicurezza/chrome-extension-italian-workplace-safety) — estensione Chrome
- [mcp-italian-workplace-safety](https://github.com/tutor-sicurezza/mcp-italian-workplace-safety) — server MCP
- [123consulenza-open-data](https://github.com/tutor-sicurezza/123consulenza-open-data) — open data sicurezza
- [awesome-legaltech](https://github.com/tutor-sicurezza/awesome-legaltech) — risorse legal-tech
- [awesome-legal-data](https://github.com/tutor-sicurezza/awesome-legal-data) — dataset legali
