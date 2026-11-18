// fora das aulas: DOMContentLoaded roda o código só depois que a página carrega (nas aulas o script fica no fim do body)
document.addEventListener('DOMContentLoaded', function () {

    // [0] Chamados de exemplo (dados.js): só grava se o navegador ainda não tem chamados
    semearOcorrencias();

    // [0b] Login simulado (Aula 15): o token fixo no localStorage diz se há alguém logado.
    // try/catch evita erro quando o navegador bloqueia o armazenamento.
    // fora das aulas: try/catch (e throw) captura o erro do localStorage bloqueado ou com dados inválidos
    let logado = false;
    let nomeUsuario = '';
    try {
        logado = localStorage.getItem('token') === 'sos-token-simulado';
        nomeUsuario = localStorage.getItem('usuarioLogado') || '';
    } catch (erro) {
        logado = false;
    }

    // Área restrita (meus-chamados e chamado): sem token, volta para a tela Entrar.
    if (document.body.classList.contains('area-restrita') && !logado) {
        window.location.href = 'entrar.html';
        return;
    }

    // Cabeçalho: as classes logado/convidado mostram um dos dois botões; o nome entra com textContent.
    document.body.classList.toggle('logado', logado);
    document.body.classList.toggle('convidado', !logado);
    if (logado && nomeUsuario !== '') {
        // fora das aulas: querySelectorAll pega todos os elementos do seletor (as aulas usam só querySelector)
        document.querySelectorAll('.usuario-nome').forEach(function (elemento) {
            elemento.textContent = nomeUsuario;
        });
        document.querySelectorAll('.usuario-inicial').forEach(function (elemento) {
            elemento.textContent = nomeUsuario.charAt(0).toUpperCase();
        });
    }

    // Sair apaga o token e volta para o início (o link da marca já tem o caminho certo da página).
    document.querySelectorAll('.sair').forEach(function (botao) {
        botao.addEventListener('click', function () {
            try {
                localStorage.removeItem('token');
                localStorage.removeItem('usuarioLogado');
            } catch (erro) {
                console.log('Não foi possível encerrar a sessão.');
            }
            // fora das aulas: getAttribute lê o valor de um atributo (as aulas usam setAttribute)
            window.location.href = document.querySelector('.marca').getAttribute('href');
        });
    });

    // Menu do perfil: clicar no nome abre ou fecha a lista com "Sair"; clique fora ou Esc fecha.
    const botaoPerfil = document.querySelector('.perfil-botao');
    if (botaoPerfil) {
        const menuPerfil = document.querySelector('#perfil-menu');

        function abrirPerfil(aberto) {
            botaoPerfil.setAttribute('aria-expanded', String(aberto));
            menuPerfil.classList.toggle('oculto', !aberto);
        }

        botaoPerfil.addEventListener('click', function (evento) {
            evento.stopPropagation();
            abrirPerfil(menuPerfil.classList.contains('oculto'));
        });
        document.addEventListener('click', function (evento) {
            if (!evento.target.closest('.perfil')) {
                abrirPerfil(false);
            }
        });
        // fora das aulas: evento keydown e evento.key: a tecla Esc fecha o menu (as aulas usam click, input, change, focus, blur e submit)
        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape') {
                abrirPerfil(false);
            }
        });
    }

    // Menu para dispositivos móveis
    const botaoMenu = document.querySelector('.menu-botao');
    const menu = document.querySelector('#menu');

    if (botaoMenu && menu) {
        // Sem JavaScript o menu fica sempre visível; com ele, o CSS pode recolher o menu no celular.
        menu.classList.add('menu-recolhivel');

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
                // fora das aulas: focus() devolve o foco ao botão, para quem usa o teclado
                botaoMenu.focus();
            }
        });
    }

    const buscaProtocolo = document.querySelector('.busca-protocolo');

    // Busca pública: só executa na página Acompanhar chamado.
    if (buscaProtocolo) {
        const campoProtocolo = buscaProtocolo.querySelector('#protocolo');
        const resultado = document.querySelector('.resultado');
        const mensagemBusca = document.querySelector('#mensagem-busca');
        buscaProtocolo.noValidate = true;

        function mostrarMensagemBusca(texto) {
            resultado.classList.add('oculto');
            mensagemBusca.textContent = texto;
            mensagemBusca.classList.remove('oculto');
        }

        function exibirOcorrencia(ocorrencia) {
            // Usa texto para impedir que os dados salvos sejam interpretados como HTML.
            document.querySelector('#resultado-protocolo').textContent = ocorrencia.protocolo;
            document.querySelector('#resultado-categoria').textContent = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
            document.querySelector('#resultado-local').textContent = juntarPartes([
                nomesLegiveis[ocorrencia.campus] || ocorrencia.campus,
                nomesLegiveis[ocorrencia.predio] || ocorrencia.predio
            ]);

            const selo = document.querySelector('#resultado-status');
            const classesStatus = {
                'Aberto': 'aberto', 'Em análise': 'analise', 'Em manutenção': 'manutencao',
                'Em andamento': 'manutencao', 'Resolvido': 'resolvido', 'Duplicado': 'duplicado'
            };
            selo.textContent = ocorrencia.status;
            selo.className = 'selo ' + (classesStatus[ocorrencia.status] || 'invalido');
            document.querySelector('#resultado-status-atual').textContent = ocorrencia.status;

            // fora das aulas: new Date, toLocaleString e Number.isNaN formatam a data do chamado em pt-BR e conferem se ela é válida
            const data = new Date(ocorrencia.data);
            const dataResultado = document.querySelector('#resultado-data');
            if (Number.isNaN(data.getTime())) {
                dataResultado.textContent = 'Data não informada';
                // fora das aulas: removeAttribute tira um atributo; nas aulas não há equivalente (aqui, o datetime sem data válida)
                dataResultado.removeAttribute('datetime');
            } else {
                dataResultado.textContent = data.toLocaleString('pt-BR', {
                    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                });
                dataResultado.dateTime = data.toISOString();
            }
            mensagemBusca.classList.add('oculto');
            resultado.classList.remove('oculto');
        }

        function buscarProtocolo() {
            const protocolo = campoProtocolo.value.trim().toUpperCase();
            campoProtocolo.value = protocolo;
            campoProtocolo.removeAttribute('aria-invalid');

            if (protocolo === '') {
                mostrarMensagemBusca('Informe o número do protocolo.');
                campoProtocolo.setAttribute('aria-invalid', 'true');
                campoProtocolo.focus();
                return;
            }

            let ocorrencias;
            try {
                const dados = sessionStorage.getItem('ocorrencias');
                ocorrencias = dados === null ? [] : JSON.parse(dados);
                if (!ocorrenciasValidas(ocorrencias)) {
                    throw new Error('Dados de ocorrências inválidos.');
                }
            } catch (erro) {
                mostrarMensagemBusca('Não foi possível consultar os chamados salvos neste navegador. Tente novamente.');
                return;
            }

            let encontrada;
            ocorrencias.forEach(function (ocorrencia) {
                if (!encontrada && ocorrencia.protocolo.trim().toUpperCase() === protocolo) {
                    encontrada = ocorrencia;
                }
            });
            if (encontrada) {
                exibirOcorrencia(encontrada);
            } else {
                mostrarMensagemBusca('Chamado não encontrado. Confira o número do protocolo.');
            }
        }

        buscaProtocolo.addEventListener('submit', function (evento) {
            evento.preventDefault();
            buscarProtocolo();
        });

        // Os links de Meus chamados já enviam o protocolo pela URL.
        // fora das aulas: URLSearchParams lê o ?protocolo= da URL, que liga Meus chamados ao Acompanhar
        const parametros = new URLSearchParams(window.location.search);
        if (parametros.has('protocolo')) {
            campoProtocolo.value = parametros.get('protocolo');
            buscarProtocolo();
        }
    }

    const paginaChamados = document.querySelector('.secao-chamados');

    // Este bloco só é executado na página Meus chamados.
    if (paginaChamados) {
        const lista = paginaChamados.querySelector('.lista-chamados');
        const tabela = paginaChamados.querySelector('tbody');
        // fora das aulas: cloneNode(true) copia o item de exemplo do HTML para usar como modelo
        const modeloCard = lista.querySelector('li').cloneNode(true);
        const modeloLinha = tabela.querySelector('tr').cloneNode(true);
        const filtros = paginaChamados.querySelectorAll('.filtro');
        const busca = paginaChamados.querySelector('[name="busca"]');
        const total = paginaChamados.querySelector('.total');
        const grupos = ['todos', 'abertos', 'andamento', 'resolvidos'];
        const mensagem = document.createElement('p');
        mensagem.className = 'pequeno texto-2';
        mensagem.setAttribute('role', 'status');
        lista.before(mensagem);
        let ocorrencias = [];
        let filtroAtual = 'todos';
        let erroLeitura = false;

        function normalizar(texto) {
            // Permite pesquisar "predio" mesmo quando o texto contém "prédio".
            // fora das aulas: normalize("NFD") separa a letra do acento, para a busca achar "predio" em "prédio"
            return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
        }

        function nomeLegivel(valor) {
            return nomesLegiveis[valor] || valor || '';
        }

        function grupoStatus(status) {
            const nome = normalizar(status);
            if (nome === 'aberto') return 'abertos';
            if (nome === 'resolvido') return 'resolvidos';
            if (nome === 'em andamento' || nome === 'em analise' || nome === 'em manutencao') return 'andamento';
            return 'outros';
        }

        function preencherChamado(ocorrencia) {
            const card = modeloCard.cloneNode(true);
            const linha = modeloLinha.cloneNode(true);
            linha.removeAttribute('id');
            const local = juntarPartes([nomeLegivel(ocorrencia.campus), nomeLegivel(ocorrencia.predio), ocorrencia.complemento]);
            const categoria = nomeLegivel(ocorrencia.categoria);
            const data = new Date(ocorrencia.data);
            const dataFormatada = Number.isNaN(data.getTime()) ? 'Data não informada' : data.toLocaleString('pt-BR', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });
            const classesStatus = {
                aberto: 'aberto', 'em andamento': 'manutencao', 'em manutencao': 'manutencao',
                'em analise': 'analise', resolvido: 'resolvido', duplicado: 'duplicado'
            };

            // textContent exibe os dados como texto, sem interpretar HTML digitado.
            card.querySelector('h3').textContent = categoria;
            // fora das aulas: :first-child e :last-child no seletor escolhem o primeiro e o último span
            card.querySelector('.meta span:first-child').textContent = local;
            card.querySelector('.meta span:last-child').textContent = dataFormatada;
            card.querySelector('.protocolo').textContent = ocorrencia.protocolo;
            const celulas = linha.querySelectorAll('td');
            celulas[0].textContent = ocorrencia.protocolo;
            celulas[1].querySelector('strong').textContent = ocorrencia.descricao;
            celulas[1].querySelector('small').textContent = local;
            celulas[2].textContent = categoria;
            celulas[4].textContent = dataFormatada;

            [card, linha].forEach(function (elemento) {
                const selo = elemento.querySelector('.selo');
                selo.textContent = ocorrencia.status;
                selo.className = 'selo ' + (classesStatus[normalizar(ocorrencia.status)] || 'invalido');
                const link = elemento.querySelector('.seta');
                link.setAttribute('href', 'chamado.html?protocolo=' + encodeURIComponent(ocorrencia.protocolo));
                link.setAttribute('aria-label', 'Ver chamado ' + ocorrencia.protocolo);
            });
            lista.appendChild(card);
            tabela.appendChild(linha);
        }

        function atualizarChamados() {
            const termo = normalizar(busca.value);
            const encontrados = [];
            ocorrencias.forEach(function (ocorrencia) {
                const texto = [ocorrencia.protocolo, nomeLegivel(ocorrencia.campus), nomeLegivel(ocorrencia.predio), ocorrencia.complemento].join(' ');
                if (normalizar(texto).includes(termo)) {
                    encontrados.push(ocorrencia);
                }
            });

            filtros.forEach(function (filtro, indice) {
                const grupo = grupos[indice];
                let quantidade = 0;
                encontrados.forEach(function (ocorrencia) {
                    if (grupo === 'todos' || grupoStatus(ocorrencia.status) === grupo) {
                        quantidade++;
                    }
                });
                filtro.querySelector('.num').textContent = quantidade;
                filtro.classList.toggle('ativo', grupo === filtroAtual);
                if (grupo === filtroAtual) filtro.setAttribute('aria-current', 'true');
                else filtro.removeAttribute('aria-current');
            });

            const exibidos = [];
            encontrados.forEach(function (ocorrencia) {
                if (filtroAtual === 'todos' || grupoStatus(ocorrencia.status) === filtroAtual) {
                    exibidos.push(ocorrencia);
                }
            });
            lista.innerHTML = ''; // limpa a lista antes de montar (sem texto do usuário)
            tabela.innerHTML = '';
            exibidos.forEach(preencherChamado);
            total.textContent = 'Mostrando ' + exibidos.length + ' de ' + ocorrencias.length + ' chamados.';
            mensagem.classList.toggle('oculto', exibidos.length > 0);
            if (erroLeitura) mensagem.textContent = 'Não foi possível carregar os chamados salvos neste navegador.';
            else if (ocorrencias.length === 0) mensagem.textContent = 'Nenhum chamado foi registrado.';
            else mensagem.textContent = 'Nenhum chamado encontrado para os filtros ou a pesquisa.';
        }

        function carregarChamados() {
            try {
                const dados = sessionStorage.getItem('ocorrencias');
                const salvos = dados === null ? [] : JSON.parse(dados);
                if (!ocorrenciasValidas(salvos)) {
                    throw new Error('Dados de ocorrências inválidos.');
                }
                ocorrencias = salvos;
                erroLeitura = false;
            } catch (erro) {
                ocorrencias = [];
                erroLeitura = true;
            }
            atualizarChamados();
        }

        filtros.forEach(function (filtro, indice) {
            filtro.addEventListener('click', function (evento) {
                evento.preventDefault();
                filtroAtual = grupos[indice];
                atualizarChamados();
            });
        });
        busca.addEventListener('input', atualizarChamados);
        paginaChamados.querySelector('.busca').addEventListener('submit', function (evento) {
            evento.preventDefault();
            atualizarChamados();
        });
        // Atualiza ao voltar à página pelo botão Voltar do navegador.
        // fora das aulas: evento pageshow atualiza a lista ao voltar para a página
        window.addEventListener('pageshow', carregarChamados);
        carregarChamados();
    }

    const formularioEntrar = document.querySelector('#form-entrar');

    // Este bloco só é executado na página Entrar.
    if (formularioEntrar) {
        const formularioCriar = document.querySelector('#form-criar');
        const mensagemEntrar = document.querySelector('#mensagem-entrar');
        const mensagemCriar = document.querySelector('#mensagem-criar');
        const tituloEntrar = document.querySelector('#titulo-entrar');
        formularioEntrar.noValidate = true;
        formularioCriar.noValidate = true;

        // Login simulado: qualquer RA de 8 números entra como "Ana"; e-mail usa o primeiro nome do e-mail.
        const formatoRA = /^\d{8}$/;
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // "leonardo.abbade@puc.br" vira "Leonardo": parte antes do @, até o primeiro . _ - ou +
        function nomeDoEmail(email) {
            const primeiro = email.split('@')[0].split(/[._+-]/)[0];
            return primeiro.charAt(0).toUpperCase() + primeiro.slice(1);
        }

        function lerUsuarios() {
            try {
                const lista = JSON.parse(localStorage.getItem('usuarios')) || [];
                return Array.isArray(lista) ? lista : [];
            } catch (erro) {
                return [];
            }
        }

        // RA ou e-mail: ignora espaços e maiúsculas.
        function limpar(texto) {
            return texto.trim().toLowerCase();
        }

        // [1] Alterna entre Entrar e Criar conta com a classe oculto (Aula 12, classList).
        function mostrarFormulario(criar) {
            formularioEntrar.classList.toggle('oculto', criar);
            formularioCriar.classList.toggle('oculto', !criar);
            mensagemEntrar.textContent = '';
            mensagemCriar.textContent = '';
            tituloEntrar.textContent = criar ? 'Criar conta' : 'Entrar';
        }

        document.querySelector('#abrir-criar').addEventListener('click', function () {
            mostrarFormulario(true);
        });
        document.querySelector('#abrir-entrar').addEventListener('click', function () {
            mostrarFormulario(false);
        });

        // [2] Criar conta: valida, evita login repetido e guarda o usuário na lista "usuarios".
        formularioCriar.addEventListener('submit', function (evento) {
            evento.preventDefault();
            const nome = formularioCriar.querySelector('#criar-nome').value.trim();
            const login = limpar(formularioCriar.querySelector('#criar-login').value);
            const senha = formularioCriar.querySelector('#criar-senha').value;

            if (nome === '' || login === '' || senha.length < 6) {
                mensagemCriar.textContent = 'Preencha nome, RA ou e-mail e uma senha com pelo menos 6 caracteres.';
                return;
            }

            const usuarios = lerUsuarios();
            let repetido = false;
            usuarios.forEach(function (usuario) {
                if (usuario.login === login) {
                    repetido = true;
                }
            });
            if (repetido) {
                mensagemCriar.textContent = 'Já existe uma conta com esse RA ou e-mail.';
                return;
            }

            usuarios.push({ nome: nome, login: login, senha: senha });
            try {
                localStorage.setItem('usuarios', JSON.stringify(usuarios));
            } catch (erro) {
                mensagemCriar.textContent = 'Não foi possível salvar a conta neste navegador.';
                return;
            }
            formularioCriar.reset();
            mostrarFormulario(false);
            mensagemEntrar.textContent = 'Conta criada! Entre com seu RA ou e-mail e a senha.';
        });

        // [3] Entrar: conta criada confere a senha; sem conta, aceita RA de 8 números ou e-mail válido.
        formularioEntrar.addEventListener('submit', function (evento) {
            evento.preventDefault();
            const login = limpar(formularioEntrar.querySelector('#entrar-login').value);
            const senha = formularioEntrar.querySelector('#entrar-senha').value;
            let nome = '';

            let conta;
            lerUsuarios().forEach(function (usuario) {
                if (!conta && usuario.login === login) {
                    conta = usuario;
                }
            });
            if (senha === '') {
                mensagemEntrar.textContent = 'Digite a senha.';
                return;
            }
            if (conta) {
                if (conta.senha !== senha) {
                    mensagemEntrar.textContent = 'Senha incorreta. Confira e tente de novo.';
                    return;
                }
                nome = conta.nome;
            } else if (formatoRA.test(login)) {
                nome = 'Ana';
            } else if (formatoEmail.test(login)) {
                nome = nomeDoEmail(login);
            } else {
                mensagemEntrar.textContent = 'Digite um RA com 8 números ou um e-mail válido.';
                return;
            }

            try {
                localStorage.setItem('token', 'sos-token-simulado');
                localStorage.setItem('usuarioLogado', nome);
            } catch (erro) {
                mensagemEntrar.textContent = 'Não foi possível entrar: o navegador bloqueou o armazenamento.';
                return;
            }
            window.location.href = 'meus-chamados.html';
        });
    }

    const paginaDetalhe = document.querySelector('#chamado-detalhe');

    // Este bloco só é executado na página de detalhe do chamado.
    if (paginaDetalhe) {
        const erroDetalhe = document.querySelector('#chamado-erro');
        const etapas = ['Aberto', 'Em análise', 'Em manutenção', 'Resolvido'];
        const classesStatus = {
            'Aberto': 'aberto', 'Em análise': 'analise', 'Em manutenção': 'manutencao',
            'Em andamento': 'manutencao', 'Resolvido': 'resolvido', 'Duplicado': 'duplicado'
        };

        function mostrarErroDetalhe(texto) {
            document.querySelector('#chamado-erro-texto').textContent = texto;
            paginaDetalhe.classList.add('oculto');
            erroDetalhe.classList.remove('oculto');
        }

        // [1] Procura o protocolo da URL (?protocolo=...) na lista "ocorrencias".
        function buscarOcorrencia(protocolo) {
            try {
                const lista = JSON.parse(sessionStorage.getItem('ocorrencias')) || [];
                let achada;
                lista.forEach(function (item) {
                    if (!achada && item && typeof item.protocolo === 'string' && item.protocolo.toUpperCase() === protocolo) {
                        achada = item;
                    }
                });
                return achada;
            } catch (erro) {
                return undefined;
            }
        }

        // [2] Andamento: do mais novo para o mais antigo, só com as etapas que o status já alcançou.
        // Os chamados não guardam histórico com datas, então só "Aberto" mostra a data de registro.
        function montarAndamento(ocorrencia, dataFormatada) {
            const indice = etapas.indexOf(ocorrencia.status);
            const passos = indice >= 0 ? etapas.slice(0, indice + 1) : ['Aberto', ocorrencia.status];
            const lista = document.querySelector('#chamado-andamento');
            lista.innerHTML = ''; // limpa a lista antes de montar (sem texto do usuário)

            passos.forEach(function (passo, posicao) {
                const i = passos.length - 1 - posicao; // do mais novo para o mais antigo
                const item = document.createElement('li');
                const titulo = document.createElement('strong');
                const detalhe = document.createElement('span');
                const atual = i === passos.length - 1 && ocorrencia.status !== 'Resolvido';
                item.className = atual ? 'atual' : 'feito';
                titulo.textContent = passos[i];
                detalhe.className = 'pequeno';
                if (i === 0) detalhe.textContent = 'Registrado em ' + dataFormatada;
                else if (atual) detalhe.textContent = 'Status atual';
                item.appendChild(titulo);
                item.appendChild(detalhe);
                lista.appendChild(item);
            });
        }

        const protocolo = (new URLSearchParams(window.location.search).get('protocolo') || '').trim().toUpperCase();
        const ocorrencia = protocolo === '' ? undefined : buscarOcorrencia(protocolo);

        if (!ocorrencia) {
            mostrarErroDetalhe('Chamado não encontrado. Confira o protocolo ou volte para a lista.');
        } else {
            // [3] Preenche a tela: tudo entra com textContent.
            const data = new Date(ocorrencia.data);
            const dataValida = !Number.isNaN(data.getTime());
            const dataFormatada = dataValida ? data.toLocaleString('pt-BR', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            }) : 'Data não informada';
            const categoria = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
            const selo = document.querySelector('#chamado-status');

            document.title = ocorrencia.protocolo + ' | SOS PUC-Campinas';
            document.querySelector('#chamado-migalha').textContent = ocorrencia.protocolo;
            document.querySelector('#chamado-titulo').textContent = categoria;
            selo.textContent = ocorrencia.status;
            selo.className = 'selo ' + (classesStatus[ocorrencia.status] || 'invalido');
            document.querySelector('#chamado-protocolo').textContent = ocorrencia.protocolo;
            document.querySelector('#chamado-aberto').textContent = dataValida ? data.toLocaleDateString('pt-BR', {
                day: '2-digit', month: 'short', year: 'numeric'
            }) : 'data não informada';
            document.querySelector('#chamado-descricao').textContent = ocorrencia.descricao;
            // Fotos: cada item é { nome, dados }; chamados antigos podem ter só o nome (texto) ou nem ter o campo.
            // fora das aulas: Array.isArray confere o tipo do que veio do armazenamento
            const fotosChamado = Array.isArray(ocorrencia.fotos) ? ocorrencia.fotos : [];
            const listaFotosChamado = document.querySelector('#chamado-fotos');
            listaFotosChamado.textContent = '';
            fotosChamado.forEach(function (foto, posicao) {
                const item = document.createElement('li');
                const legenda = document.createElement('span');
                const nomeFoto = typeof foto === 'string' ? foto : String(foto && foto.nome);

                // Só mostra a imagem quando existe o data URL guardado; senão, só o nome.
                if (foto && typeof foto.dados === 'string') {
                    const imagemFoto = document.createElement('img');
                    imagemFoto.src = foto.dados;
                    imagemFoto.alt = 'Foto ' + (posicao + 1) + ' do chamado';
                    item.appendChild(imagemFoto);
                }
                legenda.textContent = nomeFoto;
                item.appendChild(legenda);
                listaFotosChamado.appendChild(item);
            });
            document.querySelector('#chamado-sem-foto').classList.toggle('oculto', fotosChamado.length > 0);
            listaFotosChamado.classList.toggle('oculto', fotosChamado.length === 0);
            document.querySelector('#chamado-local').textContent = juntarPartes([
                nomesLegiveis[ocorrencia.campus] || ocorrencia.campus,
                nomesLegiveis[ocorrencia.predio] || ocorrencia.predio,
                ocorrencia.complemento
            ]);
            document.querySelector('#chamado-categoria').textContent = categoria;
            document.querySelector('#chamado-data').textContent = dataFormatada;
            montarAndamento(ocorrencia, dataFormatada);
            paginaDetalhe.classList.remove('oculto');
            erroDetalhe.classList.add('oculto');
        }
    }

    const formulario = document.querySelector('#formulario-ocorrencia');

    // Este arquivo também é usado em páginas que não têm o formulário.
    if (formulario) {
        const predio = formulario.querySelector('#predio');
        const complemento = formulario.querySelector('#complemento');
        const descricao = formulario.querySelector('#descricao');
        const contador = formulario.querySelector('.contador');
        const fotos = formulario.querySelector('#fotos');
        const caixaFotos = formulario.querySelector('#fotos-escolhidas');
        const listaFotos = formulario.querySelector('#lista-fotos');
        const paineis = formulario.querySelectorAll('.painel');
        // fora das aulas: atributos data-* (data-etapa) guardam o número da etapa no HTML; o JavaScript lê com dataset
        const indicadores = document.querySelectorAll('.etapas [data-etapa], .pontos [data-etapa], .barra-etapas [data-etapa]');
        const textosEtapa = document.querySelectorAll('.e1, .e2, .e3');
        let etapaAtual = 1;

        // As mensagens abaixo substituem a validação automática do navegador.
        // Assim podemos abrir a etapa do campo antes de colocar o foco nele.
        formulario.noValidate = true;

        // [1] Prédios do campus escolhido: mesmo padrão do "select dependente" da Aula 13.
        // Os dados vêm de prediosPorCampus (dados.js).
        function carregarPredios(campus) {
            predio.innerHTML = '';
            predio.disabled = !campus;

            const opcaoInicial = document.createElement('option');
            opcaoInicial.value = '';
            opcaoInicial.textContent = campus ? 'Selecione o prédio' : 'Selecione o campus primeiro';
            predio.appendChild(opcaoInicial);
            mostrarDuplicatas();

            if (!campus) {
                return;
            }

            prediosPorCampus[campus].forEach(function (item) {
                const opcao = document.createElement('option');
                opcao.value = item.valor;
                opcao.textContent = item.nome;
                predio.appendChild(opcao);
            });
        }

        // [2] Quando o campus muda (change), a lista de prédios é refeita.
        formulario.querySelectorAll('[name="campus"]').forEach(function (opcao) {
            opcao.addEventListener('change', function () {
                carregarPredios(opcao.value);
            });
        });

        // [3] Aviso de duplicata: lista os chamados ativos já abertos no prédio escolhido.
        // Cada item é montado com createElement e textContent, como na Aula 13.
        const aviso = formulario.querySelector('.aviso-duplicata');
        const tituloAviso = aviso.querySelector('.aviso-titulo');
        const listaAviso = aviso.querySelector('ul');
        const classesAtivos = { 'Aberto': 'aberto', 'Em análise': 'analise', 'Em manutenção': 'manutencao' };

        function criarItemAviso(ocorrencia) {
            const item = document.createElement('li');

            const texto = document.createElement('p');
            const categoria = document.createElement('strong');
            categoria.textContent = nomesLegiveis[ocorrencia.categoria] || ocorrencia.categoria;
            const protocolo = document.createElement('small');
            protocolo.className = 'rotulo';
            protocolo.textContent = ocorrencia.protocolo;
            texto.appendChild(categoria);
            texto.appendChild(protocolo);

            const selo = document.createElement('span');
            selo.className = 'selo ' + classesAtivos[ocorrencia.status];
            selo.textContent = ocorrencia.status;

            const link = document.createElement('a');
            link.className = 'pequeno forte';
            link.setAttribute('href', 'acompanhar.html?protocolo=' + encodeURIComponent(ocorrencia.protocolo));
            link.textContent = 'Acompanhar →';

            item.appendChild(texto);
            item.appendChild(selo);
            item.appendChild(link);
            return item;
        }

        function mostrarDuplicatas() {
            let ocorrencias = [];
            let ativos = 0;
            listaAviso.innerHTML = '';

            // try/catch evita erro quando o navegador bloqueia o armazenamento
            try {
                ocorrencias = JSON.parse(sessionStorage.getItem('ocorrencias')) || [];
            } catch (erro) {
                ocorrencias = [];
            }

            if (predio.value !== '' && Array.isArray(ocorrencias)) {
                ocorrencias.forEach(function (ocorrencia) {
                    if (ocorrencia && ocorrencia.predio === predio.value && classesAtivos[ocorrencia.status]) {
                        listaAviso.appendChild(criarItemAviso(ocorrencia));
                        ativos++;
                    }
                });
            }

            const nome = predio.options[predio.selectedIndex].textContent;
            tituloAviso.textContent = ativos === 1 ? 'Já existe 1 chamado ativo no ' + nome : 'Já existem ' + ativos + ' chamados ativos no ' + nome;
            aviso.classList.toggle('oculto', ativos === 0);
        }

        predio.addEventListener('change', mostrarDuplicatas);

        // Mostra só o painel da etapa e marca as etapas anteriores como feitas.
        function irParaEtapa(numero) {
            etapaAtual = numero;

            paineis.forEach(function (painel, indice) {
                painel.classList.toggle('ativo', indice + 1 === numero);
            });

            indicadores.forEach(function (item) {
                const etapa = Number(item.dataset.etapa);
                item.classList.toggle('ativa', etapa === numero);
                item.classList.toggle('feita', etapa < numero);
                if (etapa === numero) {
                    item.setAttribute('aria-current', 'step');
                } else {
                    item.removeAttribute('aria-current');
                }
            });

            // Textos "Etapa 2 de 3" do celular: as classes e1, e2 e e3 dizem a qual etapa pertencem.
            textosEtapa.forEach(function (texto) {
                texto.classList.toggle('ativo', texto.classList.contains('e' + numero));
            });
        }

        // [4] Erros na tela (Aula 13, Exemplo 3): a mensagem vai para o elemento de erro do campo
        // e o campo recebe aria-invalid, que o CSS usa para a borda vermelha.
        function limparErros() {
            formulario.querySelectorAll('.erro-campo').forEach(function (erro) {
                erro.textContent = '';
            });
            formulario.querySelectorAll('[aria-invalid]').forEach(function (campo) {
                campo.removeAttribute('aria-invalid');
            });
        }

        function mostrarErro(mensagem, campo, etapa) {
            limparErros();
            irParaEtapa(etapa);
            formulario.querySelector('#erro-' + campo.name).textContent = mensagem;
            campo.setAttribute('aria-invalid', 'true');
            campo.focus();
            return false;
        }

        // O erro some assim que a pessoa mexe em algum campo.
        formulario.addEventListener('input', limparErros);

        // [5] Opção marcada e opção com foco: o JavaScript liga as classes "marcada" e "com-foco"
        // no label (Aula 12, classList). O input é filho direto do label, então parentElement chega nele.
        function atualizarOpcoes() {
            formulario.querySelectorAll('.opcao input').forEach(function (input) {
                input.parentElement.classList.toggle('marcada', input.checked);
            });
        }

        formulario.addEventListener('change', atualizarOpcoes);
        formulario.querySelectorAll('.opcao input').forEach(function (input) {
            input.addEventListener('focus', function () {
                input.parentElement.classList.add('com-foco');
            });
            input.addEventListener('blur', function () {
                input.parentElement.classList.remove('com-foco');
            });
        });

        function atualizarContador() {
            descricao.value = descricao.value.slice(0, 500);
            contador.textContent = descricao.value.length + ' / 500';
        }

        function validarLocal() {
            if (!formulario.querySelector('input[name="campus"]:checked')) {
                return mostrarErro('Selecione um campus.', formulario.querySelector('[name="campus"]'), 1);
            }
            if (predio.value.trim() === '') {
                return mostrarErro('Informe o prédio ou a área.', predio, 1);
            }
            if (complemento.value.trim() === '') {
                return mostrarErro('Informe o complemento do local.', complemento, 1);
            }
            return true;
        }

        function validarProblema() {
            if (!formulario.querySelector('input[name="categoria"]:checked')) {
                return mostrarErro('Selecione uma categoria.', formulario.querySelector('[name="categoria"]'), 2);
            }
            if (descricao.value.trim() === '') {
                return mostrarErro('Descreva o problema.', descricao, 2);
            }
            if (descricao.value.length > 500) {
                return mostrarErro('A descrição deve ter no máximo 500 caracteres.', descricao, 2);
            }
            return true;
        }

        function validarFotos() {
            // As fotos são opcionais: uma seleção vazia também é válida.
            if (fotos.files.length > 3) {
                return mostrarErro('Selecione no máximo três fotos.', fotos, 3);
            }
            // fora das aulas: for...of percorre fotos.files, a lista de arquivos do input (ela não tem forEach)
            for (const foto of fotos.files) {
                const extensaoValida = /\.(jpe?g|png)$/i.test(foto.name);
                const tipoValido = foto.type === 'image/jpeg' || foto.type === 'image/png';

                // Alguns dispositivos não informam o tipo; nesse caso usamos a extensão.
                if (!extensaoValida || (foto.type !== '' && !tipoValido)) {
                    return mostrarErro('Use apenas fotos nos formatos JPG ou PNG.', fotos, 3);
                }
            }
            return true;
        }

        descricao.addEventListener('input', atualizarContador);
        atualizarContador();

        // Escreve o tamanho em KB ou MB com uma casa decimal.
        function formatarTamanho(bytes) {
            if (bytes >= 1024 * 1024) {
                return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
            }
            return (bytes / 1024).toFixed(1).replace('.', ',') + ' KB';
        }

        // Fotos já reduzidas (nome + data URL). Cada seleção nova ganha um número, para ignorar respostas de seleções antigas.
        let fotosProntas = [];
        let fotosPendentes = 0;
        let numeroSelecao = 0;

        function esvaziarListaFotos() {
            numeroSelecao++;
            fotosProntas = [];
            fotosPendentes = 0;
            listaFotos.textContent = '';
            caixaFotos.classList.add('oculto');
        }

        // fora das aulas: Image, canvas e URL.createObjectURL leem o arquivo e reduzem a foto (lado maior de 1000 px, JPEG 75%),
        // porque o sessionStorage guarda só uns 5 MB e uma foto de celular tem vários MB
        function reduzirFoto(foto, numero, miniatura) {
            const selecao = numeroSelecao;
            const url = URL.createObjectURL(foto);
            const imagem = new Image();

            imagem.onload = function () {
                URL.revokeObjectURL(url);
                if (selecao !== numeroSelecao) {
                    return;
                }
                const maior = Math.max(imagem.naturalWidth, imagem.naturalHeight);
                // Foto pequena não é ampliada.
                const escala = maior > 1000 ? 1000 / maior : 1;
                const tela = document.createElement('canvas');
                tela.width = Math.round(imagem.naturalWidth * escala);
                tela.height = Math.round(imagem.naturalHeight * escala);
                const contexto = tela.getContext('2d');
                // Fundo branco: o JPEG não tem transparência (PNG).
                contexto.fillStyle = '#ffffff';
                contexto.fillRect(0, 0, tela.width, tela.height);
                contexto.drawImage(imagem, 0, 0, tela.width, tela.height);
                const dados = tela.toDataURL('image/jpeg', 0.75);

                fotosProntas[numero - 1] = { nome: foto.name, dados: dados };
                fotosPendentes--;

                // Troca o ícone da câmera pela prévia.
                const previa = document.createElement('img');
                previa.src = dados;
                previa.alt = 'Prévia da foto ' + numero;
                miniatura.textContent = '';
                miniatura.appendChild(previa);
            };

            imagem.onerror = function () {
                URL.revokeObjectURL(url);
                if (selecao !== numeroSelecao) {
                    return;
                }
                fotos.value = '';
                esvaziarListaFotos();
                mostrarErro('O arquivo ' + foto.name + ' não é uma imagem válida.', fotos, 3);
            };

            imagem.src = url;
        }

        function montarListaFotos() {
            esvaziarListaFotos();
            const selecionadas = [];
            // fora das aulas: for...of percorre fotos.files, a lista de arquivos do input (ela não tem forEach)
            for (const foto of fotos.files) {
                selecionadas.push(foto);
            }

            selecionadas.forEach(function (foto, posicao) {
                const numero = posicao + 1;
                const item = document.createElement('li');
                const miniatura = document.createElement('span');
                const texto = document.createElement('div');
                const nome = document.createElement('strong');
                const detalhe = document.createElement('p');

                miniatura.className = 'miniatura';
                // O ícone é fixo no código e vale até a prévia ficar pronta; só o nome e o tamanho vêm do arquivo (textContent).
                miniatura.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
                nome.textContent = foto.name;
                detalhe.className = 'pequeno';
                detalhe.textContent = formatarTamanho(foto.size) + ' · foto ' + numero + ' de ' + selecionadas.length;

                texto.appendChild(nome);
                texto.appendChild(detalhe);
                item.appendChild(miniatura);
                item.appendChild(texto);
                listaFotos.appendChild(item);

                fotosPendentes++;
                reduzirFoto(foto, numero, miniatura);
            });
            caixaFotos.classList.toggle('oculto', selecionadas.length === 0);
        }

        fotos.addEventListener('change', function () {
            if (validarFotos()) {
                montarListaFotos();
            } else {
                // Descarta a seleção incorreta para permitir escolher novamente.
                fotos.value = '';
                esvaziarListaFotos();
            }
        });

        // Não dá para tirar um arquivo só da seleção: o botão apaga todas.
        formulario.querySelector('#remover-fotos').addEventListener('click', function () {
            fotos.value = '';
            esvaziarListaFotos();
            limparErros();
        });

        // Inclui os botões Próximo e Voltar, os pontos e a navegação lateral.
        document.querySelectorAll('button[data-etapa]').forEach(function (botao) {
            botao.addEventListener('click', function () {
                const proximaEtapa = Number(botao.dataset.etapa);

                // Voltar continua livre; avançar exige preencher as etapas anteriores.
                if (proximaEtapa > etapaAtual) {
                    if (!validarLocal() || (proximaEtapa === 3 && !validarProblema())) {
                        return;
                    }
                }
                irParaEtapa(proximaEtapa);
            });
        });

        irParaEtapa(1);

        function gerarProtocolo(ocorrencias) {
            let maiorNumero = 0;

            // Usa o maior número já salvo para continuar a sequência após recarregar.
            ocorrencias.forEach(function (ocorrencia) {
                const partes = /^SOS-2026-(\d{4,})$/.exec(ocorrencia.protocolo);
                if (partes) {
                    const numero = Number(partes[1]);
                    if (numero > maiorNumero) {
                        maiorNumero = numero;
                    }
                }
            });

            // fora das aulas: padStart completa com zeros à esquerda (7 vira 0007)
            return 'SOS-2026-' + String(maiorNumero + 1).padStart(4, '0');
        }

        // Janela de confirmação: o texto entra com textContent e a janela aparece ao remover a classe oculto.
        const confirmacao = document.querySelector('#confirmacao');

        function mostrarConfirmacao(ocorrencia) {
            const data = new Date(ocorrencia.data);

            document.querySelector('#confirmacao-protocolo').textContent = ocorrencia.protocolo;
            document.querySelector('#confirmacao-local').textContent = nomesLegiveis[ocorrencia.campus] + ' · ' + nomesLegiveis[ocorrencia.predio] + ' · ' + ocorrencia.complemento;
            document.querySelector('#confirmacao-categoria').textContent = nomesLegiveis[ocorrencia.categoria];
            document.querySelector('#confirmacao-data').textContent = data.toLocaleString('pt-BR', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });
            document.querySelector('#confirmacao-acompanhar').setAttribute('href', 'acompanhar.html?protocolo=' + encodeURIComponent(ocorrencia.protocolo));

            confirmacao.classList.remove('oculto');
            document.querySelector('#confirmacao-titulo').focus();
        }

        function fecharConfirmacao() {
            confirmacao.classList.add('oculto');
            formulario.querySelector('[name="campus"]').focus();
        }

        document.querySelector('#confirmacao-outra').addEventListener('click', fecharConfirmacao);
        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape' && !confirmacao.classList.contains('oculto')) {
                fecharConfirmacao();
            }
        });

        function salvarOcorrencia() {
            let protocolo;
            let novaOcorrencia;

            // Ler e gravar pode falhar se o armazenamento estiver bloqueado ou cheio.
            try {
                const dadosSalvos = sessionStorage.getItem('ocorrencias');
                const ocorrencias = dadosSalvos === null ? [] : JSON.parse(dadosSalvos);

                // Não substitui dados existentes caso estejam em um formato inesperado.
                if (!ocorrenciasValidas(ocorrencias)) {
                    throw new Error('Dados de ocorrências inválidos.');
                }

                protocolo = gerarProtocolo(ocorrencias);

                novaOcorrencia = {
                    protocolo: protocolo,
                    campus: formulario.querySelector('[name="campus"]:checked').value,
                    predio: predio.value,
                    complemento: complemento.value.trim(),
                    categoria: formulario.querySelector('[name="categoria"]:checked').value,
                    descricao: descricao.value.trim(),
                    data: new Date().toISOString(),
                    status: 'Aberto',
                    // Cada foto guarda o nome e a imagem reduzida (data URL); com back-end, o upload entraria no lugar.
                    fotos: fotosProntas
                };

                ocorrencias.push(novaOcorrencia);
                // JSON transforma a lista em texto para guardar no sessionStorage.
                sessionStorage.setItem('ocorrencias', JSON.stringify(ocorrencias));
            } catch (erro) {
                // fora das aulas: o nome QuotaExceededError diz que o sessionStorage encheu (as fotos ocupam espaço)
                if (erro.name === 'QuotaExceededError') {
                    window.alert('Não foi possível guardar as fotos: o espaço do navegador acabou. Remova algumas fotos e tente de novo.');
                } else {
                    window.alert('Não foi possível salvar a ocorrência neste navegador. Seus campos foram mantidos. Tente novamente.');
                }
                return;
            }

            limparFormulario();
            mostrarConfirmacao(novaOcorrencia);
        }

        function limparFormulario() {
            formulario.reset();
            esvaziarListaFotos();
            carregarPredios('');
            limparErros();
            atualizarOpcoes();
            atualizarContador();
            irParaEtapa(1);
            formulario.querySelector('[name="campus"]').focus();
        }

        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            if (validarLocal() && validarProblema() && validarFotos()) {
                // As fotos são reduzidas aos poucos: só registra quando todas terminarem.
                if (fotosPendentes > 0) {
                    mostrarErro('Aguarde as fotos terminarem de carregar.', fotos, 3);
                    return;
                }
                salvarOcorrencia();
            }
        });
    }

});
