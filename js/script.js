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

    const formulario = document.querySelector('#formulario-ocorrencia');

    // Este arquivo também é usado em páginas que não têm o formulário.
    if (formulario) {
        const predio = formulario.querySelector('#predio');
        const complemento = formulario.querySelector('#complemento');
        const descricao = formulario.querySelector('#descricao');
        const contador = formulario.querySelector('.contador');
        const fotos = formulario.querySelector('#fotos');

        // As mensagens abaixo substituem a validação automática do navegador.
        // Assim podemos abrir a etapa do campo antes de colocar o foco nele.
        formulario.noValidate = true;

        function mostrarErro(mensagem, campo, etapa) {
            document.querySelector('#passo-' + etapa).checked = true;
            window.alert(mensagem);
            campo.focus();
            return false;
        }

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

        fotos.addEventListener('change', function () {
            if (!validarFotos()) {
                // Descarta a seleção incorreta para permitir escolher novamente.
                fotos.value = '';
            }
        });

        // Inclui os botões Próximo, os pontos e a navegação lateral existentes.
        document.querySelectorAll('label[for="passo-2"], label[for="passo-3"]').forEach(function (botao) {
            botao.addEventListener('click', function (evento) {
                const etapaAtual = Number(document.querySelector('input[name="passo"]:checked').id.slice(-1));
                const proximaEtapa = Number(botao.htmlFor.slice(-1));

                // Voltar continua livre; avançar exige preencher as etapas anteriores.
                if (proximaEtapa > etapaAtual) {
                    if (!validarLocal() || (proximaEtapa === 3 && !validarProblema())) {
                        evento.preventDefault();
                    }
                }
            });
        });

        function gerarProtocolo(ocorrencias) {
            let maiorNumero = 0;

            // Usa o maior número já salvo para continuar a sequência após recarregar.
            for (const ocorrencia of ocorrencias) {
                const partes = /^SOS-2026-(\d{4,})$/.exec(ocorrencia.protocolo);
                if (partes) {
                    const numero = Number(partes[1]);
                    if (numero > maiorNumero) {
                        maiorNumero = numero;
                    }
                }
            }

            return 'SOS-2026-' + String(maiorNumero + 1).padStart(4, '0');
        }

        function salvarOcorrencia() {
            let protocolo;

            // Ler e gravar pode falhar se o armazenamento estiver bloqueado ou cheio.
            try {
                const dadosSalvos = localStorage.getItem('ocorrencias');
                const ocorrencias = dadosSalvos === null ? [] : JSON.parse(dadosSalvos);

                // Não substitui dados existentes caso estejam em um formato inesperado.
                if (!Array.isArray(ocorrencias) || ocorrencias.some(function (item) {
                    return !item || typeof item.protocolo !== 'string';
                })) {
                    throw new Error('Dados de ocorrências inválidos.');
                }

                protocolo = gerarProtocolo(ocorrencias);

                const novaOcorrencia = {
                    protocolo: protocolo,
                    campus: formulario.querySelector('[name="campus"]:checked').value,
                    predio: predio.value,
                    complemento: complemento.value.trim(),
                    categoria: formulario.querySelector('[name="categoria"]:checked').value,
                    descricao: descricao.value.trim(),
                    data: new Date().toISOString(),
                    status: 'Aberto'
                };

                ocorrencias.push(novaOcorrencia);
                // JSON transforma a lista em texto para guardar no localStorage.
                localStorage.setItem('ocorrencias', JSON.stringify(ocorrencias));
            } catch (erro) {
                window.alert('Não foi possível salvar a ocorrência neste navegador. Seus campos foram mantidos. Tente novamente.');
                return;
            }

            window.alert('Ocorrência registrada com sucesso! Protocolo: ' + protocolo);
            limparFormulario();
        }

        function limparFormulario() {
            formulario.reset();
            // reset() restaura os exemplos preenchidos no HTML; removemos esses valores.
            formulario.querySelectorAll('[name="campus"], [name="categoria"]').forEach(function (opcao) {
                opcao.checked = false;
            });
            predio.selectedIndex = -1;
            complemento.value = '';
            descricao.value = '';
            fotos.value = '';
            atualizarContador();
            document.querySelector('#passo-1').checked = true;
            formulario.querySelector('[name="campus"]').focus();
        }

        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            if (validarLocal() && validarProblema() && validarFotos()) {
                salvarOcorrencia();
            }
        });
    }

});
