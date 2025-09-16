// app.ts
import {
  attivita,
  aggiungi,
  alterna,
  rimuovi,
  svuota,
  tutteFatte,
  rimuoviFatte,
  Attivita
} from "./store.js";

type Filtro = "tutte" | "fatte" | "daFare";
type Ordinamento = "data" | "stato";

let filtro: Filtro = "tutte";
let ricerca: string = "";
let ordinamento: Ordinamento = "data";

// --- Render ---
function render(): void {
  const lista = document.getElementById("taskList") as HTMLElement;
  lista.innerHTML = "";

  let elementi: [string, Attivita][] = [];
  for (const [id, a] of attivita) {
    if (filtro === "fatte" && !a.fatto) continue;
    if (filtro === "daFare" && a.fatto) continue;
    if (ricerca && !a.testo.toLowerCase().includes(ricerca.toLowerCase())) continue;
    elementi.push([id, a]);
  }

  if (ordinamento === "data") {
    elementi.sort((a, b) => b[1].creatoIl - a[1].creatoIl);
  } else if (ordinamento === "stato") {
    elementi.sort((a, b) => Number(a[1].fatto) - Number(b[1].fatto) || b[1].creatoIl - a[1].creatoIl);
  }

  if (elementi.length === 0) {
    lista.innerHTML = `<div class="text-center text-muted py-4">
      <i class="bi bi-inbox fs-2 d-block mb-2"></i>
      Nessuna attività
    </div>`;
  } else {
    for (const [id, a] of elementi) {
      const riga = document.createElement("div");
      riga.className = "d-flex justify-content-between align-items-center border rounded-4 p-2 mb-2 bg-white";
      riga.innerHTML = `
        <div class="form-check d-flex align-items-center">
          <input class="form-check-input me-2" type="checkbox" ${a.fatto ? "checked" : ""} id="chk_${id}">
          <label class="form-check-label ${a.fatto ? "text-decoration-line-through text-secondary" : ""}" for="chk_${id}">
            ${a.testo}
          </label>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-light text-dark">${new Date(a.creatoIl).toLocaleString()}</span>
          <button class="btn btn-sm btn-outline-danger"><i class="bi bi-x-lg"></i></button>
        </div>`;

      const checkbox = riga.querySelector("input") as HTMLInputElement;
      checkbox.addEventListener("change", () => {
        alterna(id);
        render();
      });

      const btn = riga.querySelector("button") as HTMLButtonElement;
      btn.addEventListener("click", () => {
        rimuovi(id);
        render();
      });

      lista.appendChild(riga);
    }
  }

  // contatori
  let totale = 0, fatte = 0;
  for (const a of attivita.values()) {
    totale++;
    if (a.fatto) fatte++;
  }
  (document.getElementById("counters") as HTMLElement).textContent = `${fatte} completate su ${totale}`;
}

// --- Eventi ---
(document.getElementById("taskForm") as HTMLFormElement).addEventListener("submit", e => {
  e.preventDefault();
  const inp = document.getElementById("taskInput") as HTMLInputElement;
  aggiungi(inp.value);
  inp.value = "";
  render();
});

document.querySelectorAll("[data-filtro]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filtro]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtro = btn.getAttribute("data-filtro") as Filtro;
    render();
  });
});

(document.getElementById("searchInput") as HTMLInputElement).addEventListener("input", e => {
  ricerca = (e.target as HTMLInputElement).value;
  render();
});

(document.getElementById("sortSelect") as HTMLSelectElement).addEventListener("change", e => {
  ordinamento = (e.target as HTMLSelectElement).value as Ordinamento;
  render();
});

(document.getElementById("markAllBtn") as HTMLButtonElement).addEventListener("click", () => { tutteFatte(); render(); });
(document.getElementById("removeDoneBtn") as HTMLButtonElement).addEventListener("click", () => { rimuoviFatte(); render(); });
(document.getElementById("clearAllBtn") as HTMLButtonElement).addEventListener("click", () => { svuota(); render(); });

// --- Promises e fetch ---
function caricaDaAPI(): Promise<void> {
  return fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
    .then(r => r.json())
    .then((dati: any[]) => {
      dati.forEach(todo => {
        const id = "api_" + todo.id;
        attivita.set(id, {
          id,
          testo: todo.title,
          fatto: todo.completed,
          creatoIl: Date.now()
        });
      });
      render();
    })
    .catch(err => console.error("Errore nel fetch:", err));
}

function aggiungiFakePost(): void {
  const nuovo = { title: "Attività finta dal server", completed: false };
  fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    body: JSON.stringify(nuovo),
    headers: { "Content-Type": "application/json" }
  })
    .then(r => r.json())
    .then((todo: any) => {
      const id = "post_" + todo.id;
      attivita.set(id, {
        id,
        testo: todo.title,
        fatto: todo.completed,
        creatoIl: Date.now()
      });
      render();
    })
    .catch(err => console.error("Errore POST:", err));
}

(document.getElementById("loadApiBtn") as HTMLButtonElement).addEventListener("click", caricaDaAPI);
(document.getElementById("fakePostBtn") as HTMLButtonElement).addEventListener("click", aggiungiFakePost);

// Primo render
render();
