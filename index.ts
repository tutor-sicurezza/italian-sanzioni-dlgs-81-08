/**
 * italian-sanzioni-dlgs-81-08
 * Dataset strutturato delle sanzioni penali e amministrative
 * del D.Lgs 9 aprile 2008 n. 81 (Testo Unico Sicurezza sul Lavoro).
 *
 * License: CC-BY-SA 4.0 (data) + MIT (code)
 * Source: https://github.com/tutor-sicurezza/italian-sanzioni-dlgs-81-08
 */

import sanzioniData from './data/sanzioni.json';

export type TipoSanzione = 'penale' | 'amministrativa';

export interface Sanzione {
  /** Identificativo stabile (es. "s-55-1a"). */
  id: string;
  /** Riferimento normativo completo (es. "art. 55 c. 1 lett. a)"). */
  articolo: string;
  /** Comma (parte normalizzata, es. "1a"). */
  comma: string;
  /** Soggetti destinatari della sanzione. */
  soggetto: string[];
  /** Descrizione della condotta sanzionata. */
  descrizione: string;
  /** Materia/area di riferimento. */
  materia: string;
  /** Natura della sanzione: penale o amministrativa. */
  tipo: TipoSanzione;
  /** Arresto minimo in mesi (0 se non previsto o reato solo pecuniario). */
  arrestoMinMesi: number;
  /** Arresto massimo in mesi. */
  arrestoMaxMesi: number;
  /** Ammenda/sanzione pecuniaria minima in euro. */
  ammendaMinEur: number;
  /** Ammenda/sanzione pecuniaria massima in euro. */
  ammendaMaxEur: number;
  /** Oblabile in fase di prescrizione ex D.Lgs 758/94 (procedura di estinzione). */
  oblabilita: boolean;
  /** Note operative, giurisprudenziali o di prassi. */
  note: string;
  /** Riferimento al provvedimento di rivalutazione applicato. */
  riferimentoRivalutazione: string;
}

export const SANZIONI: Sanzione[] = sanzioniData as Sanzione[];

/** Filtra le sanzioni per soggetto destinatario. */
export function sanzioniBySoggetto(soggetto: string): Sanzione[] {
  const needle = soggetto.toLowerCase();
  return SANZIONI.filter((s) =>
    s.soggetto.some((sg) => sg.toLowerCase().includes(needle))
  );
}

/** Filtra le sanzioni per materia. */
export function sanzioniByMateria(materia: string): Sanzione[] {
  return SANZIONI.filter((s) => s.materia === materia);
}

/** Filtra le sanzioni per tipo (penale/amministrativa). */
export function sanzioniByTipo(tipo: TipoSanzione): Sanzione[] {
  return SANZIONI.filter((s) => s.tipo === tipo);
}

/** Restituisce il range edittale aggregato. */
export function rangeEdittale(): {
  ammendaMinAssoluta: number;
  ammendaMaxAssoluta: number;
  arrestoMaxMesi: number;
} {
  return {
    ammendaMinAssoluta: Math.min(
      ...SANZIONI.filter((s) => s.ammendaMinEur > 0).map((s) => s.ammendaMinEur)
    ),
    ammendaMaxAssoluta: Math.max(...SANZIONI.map((s) => s.ammendaMaxEur)),
    arrestoMaxMesi: Math.max(...SANZIONI.map((s) => s.arrestoMaxMesi)),
  };
}

/** Statistiche di sintesi del dataset. */
export const STATS = {
  totale: SANZIONI.length,
  penali: SANZIONI.filter((s) => s.tipo === 'penale').length,
  amministrative: SANZIONI.filter((s) => s.tipo === 'amministrativa').length,
  oblabili: SANZIONI.filter((s) => s.oblabilita).length,
} as const;

export default SANZIONI;
