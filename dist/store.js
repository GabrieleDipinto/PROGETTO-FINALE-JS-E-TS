// store.ts
// Modulo per gestire le attività (con tipi TypeScript)
// Stato (Map invece di Array, come nel progetto originale)
const attivita = new Map();
function aggiungi(testo) {
    const valore = (testo !== null && testo !== void 0 ? testo : "").trim();
    if (!valore)
        return null;
    const id = String(Date.now());
    attivita.set(id, { id, testo: valore, fatto: false, creatoIl: Date.now() });
    return id;
}
function alterna(id) {
    const a = attivita.get(id);
    if (a)
        attivita.set(id, Object.assign(Object.assign({}, a), { fatto: !a.fatto }));
}
function rimuovi(id) {
    attivita.delete(id);
}
function svuota() {
    attivita.clear();
}
function tutteFatte() {
    for (const [id, a] of attivita)
        attivita.set(id, Object.assign(Object.assign({}, a), { fatto: true }));
}
function rimuoviFatte() {
    for (const [id, a] of attivita)
        if (a.fatto)
            attivita.delete(id);
}
export { attivita, aggiungi, alterna, rimuovi, svuota, tutteFatte, rimuoviFatte };
