document.addEventListener('DOMContentLoaded', function () {

    // Menu para dispositivos móveis
    const botaoMenu = document.querySelector('.menu-botao');
    const menu = document.querySelector('#menu');

    if (botaoMenu && menu) {
        botaoMenu.addEventListener('click', function () {

            const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';

            botaoMenu.setAttribute('aria-expanded', String(!aberto));
            menu.classList.toggle('menu-aberto', !aberto);

        });
    }

});
