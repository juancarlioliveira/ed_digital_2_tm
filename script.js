// Lógica 1: Contador Independente de Interações nos Cards (Curtidas/Joinhas)
const botoesInteragir = document.querySelectorAll(".btn-interagir");

botoesInteragir.forEach(function (botao) {
    let ativo = false;
    botao.addEventListener("click", () => {
        let spanContador = botao.querySelector("span");
        if (ativo === false) {
            spanContador.textContent++;
            ativo = true;
            botao.style.borderColor = "var(--detalhe-dourado)";
        } else {
            spanContador.textContent--;
            ativo = false;
            botao.style.borderColor = "var(--texto-secundario)";
        }
    });
});

// Lógica 2: Alternância Dinâmica de Temas (Claro vs Escuro)
const alternadorTema = document.querySelector(".alternador-tema");

alternadorTema.addEventListener("click", () => {
    const corpoPagina = document.body;
    
    if (corpoPagina.classList.contains("tema-escuro")) {
        corpoPagina.classList.remove("tema-escuro");
    } else {
        corpoPagina.classList.add("tema-escuro");
    }
});
