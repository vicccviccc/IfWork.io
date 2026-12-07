document.getElementById('form-recomendacao').addEventListener('submit', function(evento) {
            evento.preventDefault();
            const status = document.getElementById('status-recomendacao');
            status.textContent = 'Campos validados! Esta demonstração não envia seus dados.';
            status.classList.remove('recomendacao-ok');
            // Reinicia o efeito mesmo se o formulário for testado novamente.
            void status.offsetWidth;
            status.classList.add('recomendacao-ok');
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
    controle.textContent = preferencia.matches ? 'Movimento reduzido' : reduzir ? 'Retomar animações' : 'Pausar animações';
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

// Indicador de progresso e seção atual do menu.
const barra = document.querySelector('.scroll-hud span');
const linksMenu = [...document.querySelectorAll('nav a[href^="#"]')];
const secoes = linksMenu.map(link => document.querySelector(link.getAttribute('href')));
let quadro = 0;
function atualizarHUD() {
    quadro = 0;
    const altura = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = 'scaleX(' + (altura > 0 ? Math.min(1,Math.max(0,scrollY / altura)) : 0) + ')';
    const limite = document.querySelector('nav').getBoundingClientRect().height + 90;
    let atual = null;
    secoes.forEach(secao => { if (secao.getBoundingClientRect().top <= limite) atual = secao.id; });
    linksMenu.forEach(link => {
        if (link.getAttribute('href') === '#' + atual) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
    });
}
function pedirHUD() { if (!quadro) quadro = requestAnimationFrame(atualizarHUD); }
addEventListener('scroll', pedirHUD, {passive:true});
addEventListener('resize', pedirHUD, {passive:true});
addEventListener('load', pedirHUD);
pedirHUD();
