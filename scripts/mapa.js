// Mapa ilustrativo (pages/mapa.html): mostra os chamados guardados no navegador, por campus e status.
// Depende do dados.js (prediosPorCampus e nomesLegiveis). Tudo é montado com createElement e textContent (Aula 13).
// fora das aulas: DOMContentLoaded roda o código só depois que a página carrega (nas aulas o script fica no fim do body)
document.addEventListener('DOMContentLoaded', function () {

    const areaPredios = document.querySelector('#mapa-predios');
    const popover = document.querySelector('#popover-predio');
    const popoverTitulo = document.querySelector('#popover-titulo');
    const popoverLista = document.querySelector('#popover-lista');
    const tituloLista = document.querySelector('#lista-titulo');
    const listaChamados = document.querySelector('#lista-chamados');

    // [1] Estado da tela: o que está escolhido agora
    let campusAtual = 'campus-i';
    let filtroAtual = 'ativos';
    let predioAtivo = '';

    // [2] Cada filtro reúne os status que ele mostra; classesStatus dá a cor do selo
    const gruposStatus = {
        ativos: { 'Aberto': true, 'Em análise': true, 'Em manutenção': true },
        analise: { 'Em análise': true },
        manutencao: { 'Em manutenção': true },
        resolvidos: { 'Resolvido': true }
    };
    const classesStatus = { 'Aberto': 'aberto', 'Em análise': 'analise', 'Em manutenção': 'manutencao', 'Resolvido': 'resolvido' };

    // [3] Lê os chamados salvos e devolve só os do campus e do filtro escolhidos
    function lerChamados() {
        let ocorrencias = [];

        // try/catch evita erro quando o navegador bloqueia o armazenamento
        // fora das aulas: try/catch (aceito: o localStorage pode estar bloqueado)
        try {
            ocorrencias = JSON.parse(localStorage.getItem('ocorrencias')) || [];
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

    // toLocaleDateString formata a data como dia/mês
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

    // [4] Um prédio do mapa: botão com o nome e, se tiver chamados, a bolinha com o número
    function criarPredio(predio, total) {
        const botao = document.createElement('button');
        botao.setAttribute('type', 'button');
        botao.className = 'predio predio-' + predio.valor;
        botao.setAttribute('aria-pressed', predio.valor === predioAtivo ? 'true' : 'false');
        botao.setAttribute('aria-label', predio.nome + ', ' + textoChamados(total));
        if (predio.valor === predioAtivo) {
            botao.classList.add('ativo');
        }

        if (total > 0) {
            const marcador = document.createElement('span');
            marcador.className = 'marcador';
            marcador.textContent = total;
            botao.appendChild(marcador);
        }

        const nome = document.createElement('span');
        nome.className = 'predio-nome';
        nome.textContent = predio.nome;
        botao.appendChild(nome);

        botao.addEventListener('click', function () {
            selecionar(predio.valor);
        });
        return botao;
    }

    // [5] Um item da lista lateral: clicar nele destaca o prédio no mapa
    function criarItemLista(ocorrencia) {
        const item = document.createElement('li');
        item.className = 'item-mapa';
        if (ocorrencia.predio === predioAtivo) {
            item.classList.add('ativo');
        }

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
            selecionar(ocorrencia.predio);
        });

        item.appendChild(botao);
        return item;
    }

    // [6] Janela com os chamados do prédio escolhido
    function criarItemPopover(ocorrencia) {
        const item = document.createElement('li');

        const texto = document.createElement('span');
        const categoria = document.createElement('strong');
        categoria.textContent = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
        const protocolo = document.createElement('small');
        protocolo.textContent = ocorrencia.protocolo;
        texto.appendChild(categoria);
        texto.appendChild(protocolo);

        item.appendChild(texto);
        item.appendChild(criarSelo(ocorrencia.status));
        return item;
    }

    // [7] Redesenha mapa, lista e janela a partir dos dados e do estado
    function atualizar() {
        const chamados = lerChamados();
        const contagem = {};
        chamados.forEach(function (ocorrencia) {
            contagem[ocorrencia.predio] = (contagem[ocorrencia.predio] || 0) + 1;
        });

        areaPredios.innerHTML = '';
        prediosPorCampus[campusAtual].forEach(function (predio) {
            if (predio.mapa) {
                areaPredios.appendChild(criarPredio(predio, contagem[predio.valor] || 0));
            }
        });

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

        popoverLista.innerHTML = '';
        if (predioAtivo === '') {
            popover.classList.add('oculto');
        } else {
            popover.classList.remove('oculto');
            popoverTitulo.textContent = nomesLegiveis[predioAtivo] + ' · ' + textoChamados(contagem[predioAtivo] || 0);
            chamados.forEach(function (ocorrencia) {
                if (ocorrencia.predio === predioAtivo) {
                    popoverLista.appendChild(criarItemPopover(ocorrencia));
                }
            });
        }
    }

    // Clicar no mesmo prédio de novo fecha a janela
    function selecionar(valor) {
        predioAtivo = predioAtivo === valor ? '' : valor;
        atualizar();
    }

    // [8] Abas de campus: marcam a aba escolhida (classList e aria-pressed) e limpam o prédio
    const abas = { 'campus-i': document.querySelector('#aba-campus-i'), 'campus-ii': document.querySelector('#aba-campus-ii') };

    function ligarAba(campus) {
        abas[campus].addEventListener('click', function () {
            campusAtual = campus;
            predioAtivo = '';
            abas['campus-i'].classList.toggle('ativo', campus === 'campus-i');
            abas['campus-i'].setAttribute('aria-pressed', campus === 'campus-i' ? 'true' : 'false');
            abas['campus-ii'].classList.toggle('ativo', campus === 'campus-ii');
            abas['campus-ii'].setAttribute('aria-pressed', campus === 'campus-ii' ? 'true' : 'false');
            atualizar();
        });
    }
    ligarAba('campus-i');
    ligarAba('campus-ii');

    // [9] Filtros de status: um botão por grupo, só um fica ativo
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
        });
    }
    ligarFiltro('ativos');
    ligarFiltro('analise');
    ligarFiltro('manutencao');
    ligarFiltro('resolvidos');

    document.querySelector('#popover-fechar').addEventListener('click', function () {
        selecionar(predioAtivo);
    });

    atualizar();
});
