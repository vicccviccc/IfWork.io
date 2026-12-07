document.getElementById('form-recomendacao').addEventListener('submit', function(evento) {
            evento.preventDefault();
            document.getElementById('status-recomendacao').textContent =
                'Campos validados! Esta demonstração não envia seus dados.';
        });

// O visitante pode desativar as animações, sem mudar o conteúdo do site.
const controle = document.querySelector('.motion-toggle');
const preferencia = window.matchMedia('(prefers-reduced-motion: reduce)');
let pausado = false;
try { pausado = localStorage.getItem('ifwork-movimento') === 'pausado'; } catch (_) {}
function atualizarMovimento() {
    const reduzir = pausado || preferencia.matches;
    document.documentElement.classList.toggle('motion-off', reduzir);
    controle.setAttribute('aria-pressed', String(reduzir));
    controle.textContent = reduzir ? 'Animações pausadas' : 'Pausar animações';
    controle.disabled = preferencia.matches;
}
controle.hidden = false;
controle.addEventListener('click', () => {
    pausado = !pausado;
    try { localStorage.setItem('ifwork-movimento', pausado ? 'pausado' : 'ativo'); } catch (_) {}
    atualizarMovimento();
});
preferencia.addEventListener('change', atualizarMovimento);
atualizarMovimento();

// Os elementos entram em sequência ao aparecer na tela. Sem JS, continuam visíveis.
if ('IntersectionObserver' in window) {
    const entrada = new IntersectionObserver((registros) => {
        registros.forEach(registro => {
            if (!registro.isIntersecting) return;
            if (!document.documentElement.classList.contains('motion-off')) {
                registro.target.classList.add('revelado');
            }
            entrada.unobserve(registro.target);
        });
    }, {threshold:0.12});
    document.querySelectorAll('.section-title, .anime-card, .tabela-scroll, .arc-list li, #form-recomendacao').forEach((elemento) => entrada.observe(elemento));
}
