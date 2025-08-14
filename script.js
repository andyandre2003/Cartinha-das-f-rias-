const form = document.getElementById('formCartinha');
const carta = document.getElementById('carta');
const textoCarta = document.getElementById('textoCarta');
const assinatura = document.getElementById('assinatura');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const relato = document.getElementById('relato').value.trim();

  if (!nome || !relato) {
    alert('Por favor, preencha seu nome e conte como foram suas férias.');
    return;
  }

  textoCarta.textContent = relato;
  assinatura.textContent = `Com carinho, ${nome}`;

  carta.classList.remove('oculta');

  form.reset();
});
