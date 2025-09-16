// store.ts
// Modulo per gestire le attività (con tipi TypeScript)

export interface Attivita {
  id: string;
  testo: string;
  fatto: boolean;
  creatoIl: number;
}

// Stato (Map invece di Array, come nel progetto originale)
const attivita: Map<string, Attivita> = new Map();

function aggiungi(testo: string): string | null {
  const valore = (testo ?? "").trim();
  if (!valore) return null;
  const id = String(Date.now());
  attivita.set(id, { id, testo: valore, fatto: false, creatoIl: Date.now() });
  return id;
}

function alterna(id: string): void {
  const a = attivita.get(id);
  if (a) attivita.set(id, { ...a, fatto: !a.fatto });
}

function rimuovi(id: string): void {
  attivita.delete(id);
}

function svuota(): void {
  attivita.clear();
}

function tutteFatte(): void {
  for (const [id, a] of attivita) attivita.set(id, { ...a, fatto: true });
}

function rimuoviFatte(): void {
  for (const [id, a] of attivita) if (a.fatto) attivita.delete(id);
}

export {
  attivita,
  aggiungi,
  alterna,
  rimuovi,
  svuota,
  tutteFatte,
  rimuoviFatte
};
