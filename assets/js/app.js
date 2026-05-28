const normalizar = (texto) => (texto || '')
  .toString()
  .trim()
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[.,;:¡!¿?]/g, '')
  .replace(/\s+/g, ' ');

function revisarEjercicio(id, mostrar = true) {
  const caja = document.getElementById(id);
  const campos = [...caja.querySelectorAll('[data-answer], [data-min]')];
  let puntos = 0;
  let total = campos.length;

  campos.forEach(campo => {
    campo.classList.remove('bien', 'mal');
    let correcto = false;
    if (campo.dataset.answer) {
      correcto = normalizar(campo.value) === normalizar(campo.dataset.answer);
    } else if (campo.dataset.min) {
      correcto = normalizar(campo.value).length >= Number(campo.dataset.min);
    }
    if (correcto) puntos++;
    campo.style.borderColor = correcto ? '#73c89d' : '#e88aa8';
    campo.style.background = correcto ? '#f2fff7' : '#fff6f8';
  });

  const feedback = caja.querySelector('.feedback');
  if (mostrar && feedback) {
    feedback.className = 'feedback ' + (puntos === total ? 'ok' : puntos > 0 ? 'mid' : 'bad');
    if (id === 'ex10') {
      feedback.textContent = puntos === total
        ? 'Muy bien. La frase tiene suficiente desarrollo. Ahora revisa acentos y claridad.'
        : 'Escribe una frase un poco más completa usando una expresión de la consigna.';
    } else if (puntos === total) {
      feedback.textContent = `Excelente: ${puntos}/${total}.`;
    } else if (puntos > 0) {
      feedback.textContent = `Bien, pero revisa algunas respuestas: ${puntos}/${total}.`;
    } else {
      feedback.textContent = `Todavía no. Inténtalo otra vez: ${puntos}/${total}.`;
    }
  }
  return {puntos, total};
}

document.querySelectorAll('[data-check]').forEach(btn => {
  btn.addEventListener('click', () => revisarEjercicio(btn.dataset.check));
});

document.getElementById('checkAll').addEventListener('click', () => {
  let puntos = 0;
  let total = 0;
  document.querySelectorAll('.exercise').forEach(ex => {
    const r = revisarEjercicio(ex.id, true);
    puntos += r.puntos;
    total += r.total;
  });
  const porcentaje = Math.round((puntos / total) * 100);
  document.getElementById('score').textContent = `Resultado total: ${puntos}/${total} · ${porcentaje}%`;
});

document.getElementById('resetAll').addEventListener('click', () => {
  document.querySelectorAll('input, select, textarea').forEach(campo => {
    campo.value = '';
    campo.removeAttribute('style');
  });
  document.querySelectorAll('.feedback').forEach(f => {
    f.className = 'feedback';
    f.textContent = '';
  });
  document.getElementById('score').textContent = '';
});
