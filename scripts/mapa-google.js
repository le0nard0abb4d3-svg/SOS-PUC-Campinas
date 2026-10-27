// Integração com Google Maps: funções (Aula 11), DOM (Aula 12), eventos (Aula 13).
// O elemento gmp-map-3d e seu evento gmp-error pertencem à API do Google.
document.addEventListener('DOMContentLoaded', function () {
    const area = document.querySelector('#mapa-google');
    const mensagem = document.querySelector('#mensagem-mapa-3d');
    const abrir = document.querySelector('#abrir-mapa-3d');
    const fechar = document.querySelector('#fechar-mapa-3d');
    let campusAtual = 'campus-i';
    let mapa = null;
    let carregando = false;
    let apiPronta = false;

    function esconderMapa() {
        area.hidden = true;
        fechar.hidden = true;
        abrir.setAttribute('aria-expanded', 'false');
    }

    function mostrarErro() {
        esconderMapa();
        mensagem.textContent = 'Não foi possível carregar o mapa 3D. Use o mapa ilustrativo abaixo ou tente novamente. Verifique a conexão e a configuração da API.';
    }

    function atualizarCampus() {
        if (mapa !== null) {
            mapa.setAttribute('center', centrosDosCampus[campusAtual]);
            mapa.setAttribute('range', '1400');
            mapa.setAttribute('tilt', '60');
            mapa.setAttribute('heading', '0');
            mapa.setAttribute('aria-label', 'Mapa 3D do ' + nomesLegiveis[campusAtual]);
        }
    }

    function mostrarMapa() {
        if (mapa === null) {
            // createElement e setAttribute: o mesmo princípio dos exemplos de DOM.
            mapa = document.createElement('gmp-map-3d');
            mapa.setAttribute('mode', 'hybrid');
            mapa.addEventListener('gmp-error', mostrarErro);
            area.appendChild(mapa);
        }
        atualizarCampus();
        area.hidden = false;
        fechar.hidden = false;
        abrir.setAttribute('aria-expanded', 'true');
        mensagem.textContent = 'Visualização do ' + nomesLegiveis[campusAtual] + '. Use os controles do mapa para explorar. Os detalhes 3D dependem da cobertura do Google.';
    }

    // O Google chama esta função quando termina de carregar a biblioteca maps3d.
    window.iniciarMapaDosCampus = function () {
        carregando = false;
        apiPronta = true;
        abrir.disabled = false;
        mostrarMapa();
    };

    // A API chama esta função se a chave ou autorização forem recusadas.
    window.gm_authFailure = function () {
        carregando = false;
        apiPronta = false;
        abrir.disabled = false;
        mostrarErro();
    };

    abrir.addEventListener('click', function () {
        if (chaveGoogleMaps.trim() === '') {
            mensagem.textContent = 'O mapa 3D ainda não está configurado. Você pode consultar os prédios e chamados no mapa ilustrativo abaixo.';
            return;
        }
        if (apiPronta) {
            mostrarMapa();
            return;
        }
        if (carregando) {
            return;
        }
        carregando = true;
        abrir.disabled = true;
        mensagem.textContent = 'Carregando a visualização 3D...';
        const script = document.createElement('script');
        script.src = 'https://maps.googleapis.com/maps/api/js?loading=async&libraries=maps3d&callback=iniciarMapaDosCampus&key=' + encodeURIComponent(chaveGoogleMaps.trim());
        script.async = true;
        script.addEventListener('error', function () {
            carregando = false;
            abrir.disabled = false;
            script.remove();
            mostrarErro();
        });
        document.head.appendChild(script);
    });

    fechar.addEventListener('click', function () {
        esconderMapa();
        mensagem.textContent = 'Visualização 3D fechada. Consulte os chamados no mapa ilustrativo abaixo.';
        abrir.focus();
    });

    function ligarCampus(id, campus) {
        document.querySelector(id).addEventListener('click', function () {
            campusAtual = campus;
            atualizarCampus();
            if (!area.hidden) {
                mensagem.textContent = 'Visualização do ' + nomesLegiveis[campusAtual] + '. Os chamados estão no mapa ilustrativo abaixo.';
            }
        });
    }
    ligarCampus('#aba-campus-i', 'campus-i');
    ligarCampus('#aba-campus-ii', 'campus-ii');
});
