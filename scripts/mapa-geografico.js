// Funções (Aula 11), DOM (Aula 12) e eventos (Aula 13).
// L.map, L.tileLayer e L.marker são os recursos específicos da biblioteca Leaflet.
// fora das aulas: a biblioteca Leaflet inteira (mapa interativo com OpenStreetMap), carregada por script externo em pages/mapa.html
// fora das aulas: DOMContentLoaded roda o código só depois que a página carrega (nas aulas o script fica no fim do body)
document.addEventListener('DOMContentLoaded', function () {
    const mensagem = document.querySelector('#mensagem-mapa');
    const centralizar = document.querySelector('#centralizar-mapa');
    let campusAtual = 'campus-i';
    const campus = {
        'campus-i': {
            centro: [-22.83297, -47.05206],
            endereco: 'Rua Professor Doutor Euryclides de Jesus Zerbini, 1516'
        },
        'campus-ii': {
            centro: [-22.92178, -47.12066],
            endereco: 'Avenida John Boyd Dunlop, s/n — Jardim Ipaussurama'
        }
    };

    // Se a biblioteca não carregar, os filtros e o esquema continuam disponíveis.
    // fora das aulas: typeof confere se a biblioteca Leaflet (variável L) carregou
    if (typeof L === 'undefined') {
        mensagem.textContent = 'Não foi possível carregar o mapa. Verifique sua conexão. O esquema de prédios e os chamados continuam disponíveis abaixo.';
        centralizar.disabled = true;
        document.querySelector('#mapa-geografico').classList.add('oculto');
        return;
    }

    const mapa = L.map('mapa-geografico', { scrollWheelZoom: false });
    // Imagens do OpenStreetMap França: gratuitas, sem chave e funcionam mesmo abrindo o arquivo direto
    // da pasta. O servidor principal (tile.openstreetmap.org) bloqueia páginas abertas como arquivo (file://).
    const imagens = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, imagens <a href="https://www.openstreetmap.fr">OpenStreetMap France</a>'
    });
    imagens.on('tileerror', function () {
        mensagem.textContent = 'Algumas partes do mapa não carregaram. Verifique a conexão ou consulte o esquema abaixo.';
    });
    imagens.addTo(mapa);

    // Os dois marcadores representam os campus, não prédios individuais.
    function adicionarMarcador(valor) {
        const conteudo = document.createElement('div');
        const titulo = document.createElement('strong');
        titulo.textContent = 'PUC-Campinas — ' + nomesLegiveis[valor];
        const endereco = document.createElement('p');
        endereco.textContent = campus[valor].endereco;
        conteudo.appendChild(titulo);
        conteudo.appendChild(endereco);
        L.marker(campus[valor].centro, {
            title: 'PUC-Campinas — ' + nomesLegiveis[valor],
            alt: 'Localização aproximada do ' + nomesLegiveis[valor]
        }).addTo(mapa).bindPopup(conteudo);
    }
    adicionarMarcador('campus-i');
    adicionarMarcador('campus-ii');

    function atualizarCampus() {
        mapa.setView(campus[campusAtual].centro, 16);
        mensagem.textContent = 'Localização aproximada do ' + nomesLegiveis[campusAtual] + '. Use os botões + e − para ajustar o zoom e arraste para explorar.';
    }

    function ligarCampus(id, valor) {
        document.querySelector(id).addEventListener('click', function () {
            campusAtual = valor;
            atualizarCampus();
        });
    }
    ligarCampus('#aba-campus-i', 'campus-i');
    ligarCampus('#aba-campus-ii', 'campus-ii');
    centralizar.addEventListener('click', atualizarCampus);
    atualizarCampus();
});
