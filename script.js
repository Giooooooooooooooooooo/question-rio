const perguntas = document.querySelectorAll('.pergunta');
const btnProxima = document.getElementById('proxima');
const btnAnterior = document.getElementById('anterior');
const btnFinalizar = document.getElementById('finalizar');
const revisao = document.getElementById('revisao');
const respostasResumo = document.getElementById('respostasResumo');
let indice = 0;

// Exibe a pergunta atual
function mostrarPergunta(index) {
  perguntas.forEach((p, i) => {
    p.classList.remove('ativa');
    if (i === index) p.classList.add('ativa');
  });
}

// Botão "Próxima"
btnProxima.addEventListener('click', () => {
  if (indice < perguntas.length - 1) {
    indice++;
    mostrarPergunta(indice);
  } else {
    alert("Você chegou ao fim! Clique em 'Finalizar e Revisar' para ver suas respostas.");
  }
});

// Botão "Anterior"
btnAnterior.addEventListener('click', () => {
  if (indice > 0) {
    indice--;
    mostrarPergunta(indice);
  }
});

// Botão "Finalizar e Revisar"
btnFinalizar.addEventListener('click', () => {
  let html = "";
  perguntas.forEach((p, i) => {
    const resposta = p.querySelector('textarea').value || "Não respondida";
    html += `
      <div class="resposta-bloco">
        <h3>Questão ${i + 1}</h3>
        <p>${resposta.replace(/\n/g, "<br>")}</p>
      </div>
    `;
  });
  respostasResumo.innerHTML = html;
  document.getElementById('perguntas').style.display = 'none';
  revisao.style.display = 'block';
  window.scrollTo(0, 0);
});

// Mostra a primeira pergunta
mostrarPergunta(indice);
