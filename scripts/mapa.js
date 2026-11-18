// Mapa dos campus (mapa.html): mostra os chamados salvos, por prédio e status. Usa nomesLegiveis do dados.js.
// fora das aulas: biblioteca Leaflet (L.map, L.tileLayer, L.marker, L.divIcon), carregada por script externo
// fora das aulas: DOMContentLoaded roda o código só depois de a página carregar
document.addEventListener('DOMContentLoaded', function () {

    const mensagem = document.querySelector('#mensagem-mapa');
    const centralizar = document.querySelector('#centralizar-mapa');
    const tituloLista = document.querySelector('#lista-titulo');
    const listaChamados = document.querySelector('#lista-chamados');

    // Estado: o que está escolhido agora
    let campusAtual = 'campus-i';
    let filtroAtual = 'ativos';

    // Cada filtro reúne os status que mostra; classesStatus define a cor do selo
    const gruposStatus = {
        ativos: { 'Aberto': true, 'Em análise': true, 'Em manutenção': true },
        analise: { 'Em análise': true },
        manutencao: { 'Em manutenção': true },
        resolvidos: { 'Resolvido': true }
    };
    const classesStatus = { 'Aberto': 'aberto', 'Em análise': 'analise', 'Em manutenção': 'manutencao', 'Resolvido': 'resolvido' };

    // Centro de cada campus e posição (latitude, longitude) dos prédios, do OpenStreetMap
    // A Biblioteca I não está no OpenStreetMap: posição aproximada, ao norte de H11 e H13
    // Prédios sem posição vão para "Outros locais" (no Campus I, junto ao Complexo CCHSA)
    const campus = {
        'campus-i': {
            centro: [-22.8336, -47.0495],
            outros: [-22.83300, -47.04545],
            predios: {
                'H00': [-22.83281, -47.05034], 'H01': [-22.83340, -47.04991], 'H02': [-22.83213, -47.05006],
                'H03': [-22.83345, -47.05022], 'H04': [-22.83214, -47.05040], 'H05': [-22.83348, -47.05050],
                'H06': [-22.83217, -47.05067], 'H07': [-22.83349, -47.05072], 'H08': [-22.83222, -47.05088],
                'H09': [-22.83342, -47.05113], 'H11': [-22.83363, -47.05168], 'H13': [-22.83387, -47.05185],
                'H12': [-22.83218, -47.05174], 'H14': [-22.83208, -47.05213], 'H15': [-22.83409, -47.05265],
                'CT-A': [-22.83320, -47.05275], 'CT-B': [-22.83265, -47.05276], 'CT-C': [-22.83232, -47.05283],
                'bloco-a-i': [-22.83273, -47.04587], 'bloco-b-i': [-22.83279, -47.04573], 'bloco-c-i': [-22.83272, -47.04517],
                'bloco-d-i': [-22.83354, -47.04509], 'bloco-e-i': [-22.83400, -47.04460], 'bloco-f-i': [-22.83431, -47.04428],
                'quadras': [-22.83447, -47.04448], 'biblioteca-i': [-22.83300, -47.05175], 'reitoria': [-22.83495, -47.05086],
                'auditorio': [-22.83314, -47.05311], 'administrativo-i': [-22.83397, -47.05052], 'administrativo-ii': [-22.83173, -47.05074],
                'nas': [-22.83580, -47.04957], 'agencias-bancarias': [-22.83360, -47.05298]
            }
        },
        'campus-ii': {
            centro: [-22.92100, -47.12040],
            outros: [-22.91986, -47.12072],
            predios: {
                'hospital': [-22.92121, -47.11990]
            }
        }
    };

    // Lê os chamados salvos e devolve os do campus e do filtro escolhidos
    function lerChamados() {
        let ocorrencias = [];

        // fora das aulas: try/catch (o armazenamento pode estar bloqueado)
        try {
            ocorrencias = JSON.parse(sessionStorage.getItem('ocorrencias')) || [];
        } catch (erro) {
            ocorrencias = [];
        }

        const escolhidos = [];
        ocorrencias.forEach(function (ocorrencia) {
            if (ocorrencia.campus === campusAtual && gruposStatus[filtroAtual][ocorrencia.status]) {
                escolhidos.push(ocorrencia);
            }
        });
        return escolhidos;
    }

    function textoChamados(quantidade) {
        return quantidade === 1 ? '1 chamado' : quantidade + ' chamados';
    }

    // fora das aulas: new Date, toLocaleDateString (data em pt-BR) e Number.isNaN (data inválida)
    function formatarDia(texto) {
        const data = new Date(texto);
        return Number.isNaN(data.getTime()) ? '' : data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    }

    function criarSelo(status) {
        const selo = document.createElement('span');
        selo.className = 'selo ' + (classesStatus[status] || 'invalido');
        selo.textContent = status;
        return selo;
    }

    // Prédio com posição no mapa usa o próprio nome; os demais vão para "Outros locais"
    function chaveDoPredio(predio) {
        return campus[campusAtual].predios[predio] ? predio : 'outros';
    }

    // Mapa com Leaflet; se a biblioteca não carregar, filtros e lista continuam funcionando
    let mapa = null;
    let camada = null;
    let marcadores = {};

    // fora das aulas: typeof confere se o Leaflet (L) carregou
    if (typeof L === 'undefined') {
        mensagem.textContent = 'Não foi possível carregar o mapa. Verifique sua conexão. Os chamados continuam disponíveis na lista.';
        centralizar.disabled = true;
        document.querySelector('#mapa-geografico').classList.add('oculto');
    } else {
        mapa = L.map('mapa-geografico', { scrollWheelZoom: false });
        // Imagens do OpenStreetMap França: gratuitas, sem chave e funcionam abrindo o arquivo direto (o servidor principal bloqueia file://)
        const imagens = L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, imagens <a href="https://www.openstreetmap.fr">OpenStreetMap France</a>'
        });
        imagens.on('tileerror', function () {
            mensagem.textContent = 'Algumas partes do mapa não carregaram. Verifique a conexão. Os chamados continuam na lista.';
        });
        imagens.addTo(mapa);
        camada = L.featureGroup().addTo(mapa);
    }

    // Marcador do prédio: bolinha com o número de chamados e o nome
    function criarIcone(nome, total) {
        const caixa = document.createElement('span');
        const numero = document.createElement('span');
        numero.className = 'marcador';
        numero.textContent = total;
        const rotulo = document.createElement('span');
        rotulo.className = 'rotulo-predio';
        rotulo.textContent = nome;
        caixa.appendChild(numero);
        caixa.appendChild(rotulo);
        return L.divIcon({ className: 'icone-predio', html: caixa, iconSize: null, iconAnchor: [16, 16] });
    }

    // Janela do marcador: nome do prédio e lista dos chamados
    function criarJanela(nome, chamadosPredio) {
        const janela = document.createElement('div');
        janela.className = 'janela-predio';
        const titulo = document.createElement('h2');
        titulo.textContent = nome + ' · ' + textoChamados(chamadosPredio.length);
        const lista = document.createElement('ul');

        chamadosPredio.forEach(function (ocorrencia) {
            const item = document.createElement('li');
            const texto = document.createElement('span');
            const categoria = document.createElement('strong');
            categoria.textContent = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
            const detalhe = document.createElement('small');
            detalhe.textContent = (nomesLegiveis[ocorrencia.predio] || ocorrencia.predio) + ' · ' + ocorrencia.protocolo;
            texto.appendChild(categoria);
            texto.appendChild(detalhe);
            item.appendChild(texto);
            item.appendChild(criarSelo(ocorrencia.status));
            lista.appendChild(item);
        });

        janela.appendChild(titulo);
        janela.appendChild(lista);
        return janela;
    }

    // Item da lista lateral: clicar abre o prédio no mapa
    function criarItemLista(ocorrencia) {
        const item = document.createElement('li');
        item.className = 'item-mapa';

        const botao = document.createElement('button');
        botao.setAttribute('type', 'button');
        botao.className = 'item-botao';

        const texto = document.createElement('span');
        const categoria = document.createElement('strong');
        categoria.textContent = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
        const local = document.createElement('small');
        local.textContent = (nomesLegiveis[ocorrencia.predio] || ocorrencia.predio) + ' · ' + formatarDia(ocorrencia.data);
        texto.appendChild(categoria);
        texto.appendChild(local);

        botao.appendChild(texto);
        botao.appendChild(criarSelo(ocorrencia.status));
        botao.addEventListener('click', function () {
            const marcador = marcadores[chaveDoPredio(ocorrencia.predio)];
            if (marcador) {
                mapa.setView(marcador.getLatLng(), 18);
                marcador.openPopup();
            }
        });

        item.appendChild(botao);
        return item;
    }

    // Redesenha marcadores e lista conforme os dados e o estado
    function atualizar() {
        const chamados = lerChamados();

        tituloLista.textContent = textoChamados(chamados.length) + ' em ' + nomesLegiveis[campusAtual];
        listaChamados.innerHTML = '';
        if (chamados.length === 0) {
            const vazio = document.createElement('li');
            vazio.className = 'vazio-mapa';
            vazio.textContent = 'Nenhum chamado neste filtro.';
            listaChamados.appendChild(vazio);
        }
        chamados.forEach(function (ocorrencia) {
            listaChamados.appendChild(criarItemLista(ocorrencia));
        });

        if (mapa === null) {
            return;
        }

        // Agrupa os chamados por prédio (ou "outros") e cria um marcador por grupo
        const grupos = {};
        const chaves = [];
        chamados.forEach(function (ocorrencia) {
            const chave = chaveDoPredio(ocorrencia.predio);
            if (!grupos[chave]) {
                grupos[chave] = [];
                chaves.push(chave);
            }
            grupos[chave].push(ocorrencia);
        });

        camada.clearLayers();
        marcadores = {};
        chaves.forEach(function (chave) {
            const nome = chave === 'outros' ? 'Outros locais' : nomesLegiveis[chave];
            const posicao = chave === 'outros' ? campus[campusAtual].outros : campus[campusAtual].predios[chave];
            marcadores[chave] = L.marker(posicao, { icon: criarIcone(nome, grupos[chave].length), title: nome + ', ' + textoChamados(grupos[chave].length) })
                .bindPopup(criarJanela(nome, grupos[chave]))
                .addTo(camada);
        });
    }

    // Enquadra os marcadores; sem chamados, mostra o centro do campus
    function centralizarCampus() {
        if (mapa !== null) {
            if (camada.getLayers().length > 0) {
                mapa.fitBounds(camada.getBounds(), { padding: [40, 40], maxZoom: 18 });
            } else {
                mapa.setView(campus[campusAtual].centro, 17);
            }
            mensagem.textContent = 'Cada marcador mostra quantos chamados o prédio tem. Clique nele para ver a lista. Use + e − para o zoom.';
        }
    }

    // Abas de campus: marcam a escolhida (classList e aria-pressed) e levam o mapa até o campus
    const abas = { 'campus-i': document.querySelector('#aba-campus-i'), 'campus-ii': document.querySelector('#aba-campus-ii') };

    function ligarAba(valor) {
        abas[valor].addEventListener('click', function () {
            campusAtual = valor;
            abas['campus-i'].classList.toggle('ativo', valor === 'campus-i');
            abas['campus-i'].setAttribute('aria-pressed', valor === 'campus-i' ? 'true' : 'false');
            abas['campus-ii'].classList.toggle('ativo', valor === 'campus-ii');
            abas['campus-ii'].setAttribute('aria-pressed', valor === 'campus-ii' ? 'true' : 'false');
            atualizar();
            centralizarCampus();
        });
    }
    ligarAba('campus-i');
    ligarAba('campus-ii');

    // Filtros de status: um botão por grupo, só um ativo
    const filtros = {
        ativos: document.querySelector('#filtro-ativos'),
        analise: document.querySelector('#filtro-analise'),
        manutencao: document.querySelector('#filtro-manutencao'),
        resolvidos: document.querySelector('#filtro-resolvidos')
    };

    function ligarFiltro(nome) {
        filtros[nome].addEventListener('click', function () {
            filtroAtual = nome;
            filtros.ativos.classList.toggle('ativo', nome === 'ativos');
            filtros.analise.classList.toggle('ativo', nome === 'analise');
            filtros.manutencao.classList.toggle('ativo', nome === 'manutencao');
            filtros.resolvidos.classList.toggle('ativo', nome === 'resolvidos');
            filtros.ativos.setAttribute('aria-pressed', nome === 'ativos' ? 'true' : 'false');
            filtros.analise.setAttribute('aria-pressed', nome === 'analise' ? 'true' : 'false');
            filtros.manutencao.setAttribute('aria-pressed', nome === 'manutencao' ? 'true' : 'false');
            filtros.resolvidos.setAttribute('aria-pressed', nome === 'resolvidos' ? 'true' : 'false');
            atualizar();
            centralizarCampus();
        });
    }
    ligarFiltro('ativos');
    ligarFiltro('analise');
    ligarFiltro('manutencao');
    ligarFiltro('resolvidos');

    centralizar.addEventListener('click', centralizarCampus);
    atualizar();
    centralizarCampus();
});
