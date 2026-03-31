let contador = 0;

const contadorEl = document.getElementById("contador");
const btnMais = document.getElementById("btnMais");
const btnMenos = document.getElementById("btnMenos");
const btnReset = document.getElementById("btnReset");

const inputTexto = document.getElementById("inputTexto");
const areaTexto = document.getElementById("areaTexto");
const contadorCaracteres = document.getElementById("contadorCaracteres");

const btnLista = document.getElementById("btnLista");
const areaListas = document.getElementById("areaListas");

// Atualiza contador
function atualizarContador() {
  contadorEl.textContent = contador;
}

// Incrementar
btnMais.addEventListener("click", () => {
  contador++;
  atualizarContador();
});

// Decrementar
btnMenos.addEventListener("click", () => {
  if (contador > 0) {
    contador--;
  } else {
    alert("O contador já está em zero!");
  }
  atualizarContador();
});

// Texto dinâmico com Enter
inputTexto.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    const texto = inputTexto.value.trim();
    if (texto !== "") {
      const p = document.createElement("p");
      p.textContent = texto;
      areaTexto.appendChild(p);
      inputTexto.value = "";
      contadorCaracteres.textContent = 0;
    }
  }
});

// Contador de caracteres (sem espaço)
inputTexto.addEventListener("input", () => {
  const texto = inputTexto.value.replace(/\s/g, "");
  contadorCaracteres.textContent = texto.length;
});

// Adicionar lista
btnLista.addEventListener("click", () => {
  const tipo = document.getElementById("tipoLista").value;
  const lista = document.createElement(tipo);

  for (let i = 1; i <= 3; i++) {
    const item = document.createElement("li");
    item.textContent = "Item " + i;
    lista.appendChild(item);
  }

  areaListas.appendChild(lista);
});

// Resetar tudo
btnReset.addEventListener("click", () => {
  if (confirm("Tem certeza que deseja resetar?")) {
    contador = 0;
    atualizarContador();
    areaTexto.innerHTML = "";
    areaListas.innerHTML = "";
    inputTexto.value = "";
    contadorCaracteres.textContent = 0;
  }
});

// Inicializar
atualizarContador();