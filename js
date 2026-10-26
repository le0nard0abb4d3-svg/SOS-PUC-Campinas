// JavaScript inicial 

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


    // Contador de caracteres da descrição
    const descricao = document.querySelector('#descricao');
    const contador = document.querySelector('.contador');

    if (descricao && contador) {

        function atualizarContador() {
            contador.textContent = descricao.value.length + ' / 500';
        }

        descricao.addEventListener('input', atualizarContador);

        atualizarContador();
    }


    // Validação das fotos
    const fotos = document.querySelector('#fotos');

    if (fotos) {

        fotos.addEventListener('change', function () {

            const arquivos = Array.from(fotos.files);

            const formatoInvalido = arquivos.some(function (arquivo) {
                return !['image/jpeg', 'image/png'].includes(arquivo.type);
            });

            if (arquivos.length > 3 || formatoInvalido) {

                alert('Selecione no máximo 3 fotos, em JPG ou PNG.');

                fotos.value = '';
            }

        });
    }

});
