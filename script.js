// Controle simples do tamanho do texto, sem precisar instalar bibliotecas.
const raiz = document.documentElement;
const aviso = document.getElementById('aviso');
let escala = 1;
function atualizarTexto(novaEscala) {
  escala = Math.min(1.4, Math.max(0.9, Math.round(novaEscala * 10) / 10));
  raiz.style.setProperty('--escala', escala);
  aviso.textContent = `Tamanho do texto: ${Math.round(escala * 100)} por cento`;
}
document.getElementById('aumentar').addEventListener('click', () => atualizarTexto(escala + 0.1));
document.getElementById('diminuir').addEventListener('click', () => atualizarTexto(escala - 0.1));
document.getElementById('restaurar').addEventListener('click', () => atualizarTexto(1));
