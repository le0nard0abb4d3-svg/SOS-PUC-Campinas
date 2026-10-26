document.addEventListener('DOMContentLoaded', function () {

    // Menu para dispositivos móveis
    const botaoMenu = document.querySelector('.menu-botao');
    const menu = document.querySelector('#menu');

    if (botaoMenu && menu) {
        function atualizarMenu(aberto) {
            botaoMenu.setAttribute('aria-expanded', String(aberto));
            botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
            menu.classList.toggle('menu-aberto', aberto);
        }

        atualizarMenu(false);
        botaoMenu.addEventListener('click', function () {

            const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';

            atualizarMenu(!aberto);

        });

        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
                atualizarMenu(false);
                botaoMenu.focus();
            }
        });
    }

});
