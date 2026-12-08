# SOS PUC-Campinas

Aplicação web para registrar, acompanhar e consultar problemas de infraestrutura e serviços nos campus da PUC-Campinas.

**Status:** versão final concluída em dezembro de 2026.

- **Site publicado:** https://le0nard0abb4d3-svg.github.io/SOS-PUC-Campinas/
- **Vídeo de demonstração:** https://drive.google.com/file/d/1KDdVuiBVcN1mrSZVPlAtq1JMWr3FlSK6/view
- **Protótipo no Figma:** https://www.figma.com/design/AaQVupQJKUrSJAZQpKPavu/Puc-Campinas
- **Documentação do projeto:** https://drive.google.com/drive/folders/1kl3b9azbfG36Gg0KoZ7yet2n-9bv6mTe

![Página inicial](docs/prints/01-inicio.png)

## O problema

Lâmpadas queimadas, vazamentos, equipamentos danificados, falhas de climatização, mobiliário quebrado e problemas de internet costumam ser comunicados de maneira informal: uma conversa no corredor, um recado ao professor ou um e-mail sem padrão. A mesma falha é relatada várias vezes ou nunca, o local exato se perde e quem avisou não sabe se o problema foi resolvido.

O SOS PUC-Campinas centraliza essas solicitações. O usuário registra o problema em poucos passos, recebe um número de protocolo e acompanha o chamado até a resolução.

**Público-alvo:** alunos, professores e funcionários dos Campus I e II, além da equipe de manutenção, que passa a receber pedidos completos e organizados.

**Objetivo de Desenvolvimento Sustentável:** ODS 4 (Educação de Qualidade), meta 4.a: instalações de ensino adequadas e seguras.

## Funcionalidades

- **Registrar ocorrência** em 3 etapas (onde aconteceu, qual é o problema, foto e envio), com validação dos campos e protocolo no formato `SOS-AAAA-NNNN`. A lista de prédios muda conforme o campus escolhido.
- **Meus chamados:** lista dos chamados com filtro por status e busca.
- **Acompanhar chamado:** busca pelo protocolo e linha do tempo do andamento.
- **Detalhe do chamado:** descrição, local, categoria, data, foto e andamento (`pages/chamado.html?protocolo=...`).
- **Mapa dos campus:** Campus I e II com os chamados marcados em cada prédio, filtro de status e lista lateral.
- **Entrar e criar conta:** login simulado no navegador. Meus chamados e o detalhe do chamado exigem login; registrar, acompanhar e o mapa ficam abertos.
- **Layout responsivo:** celular, tablet (a partir de 600 px) e desktop (a partir de 960 px).

Cada chamado passa pelos status:

```
ABERTO → EM ANÁLISE → EM MANUTENÇÃO → RESOLVIDO
```

## Telas

| Início | Registrar ocorrência |
|---|---|
| ![Início](docs/prints/01-inicio.png) | ![Registrar ocorrência](docs/prints/03-registro-etapa1.png) |
| **Confirmação** | **Meus chamados** |
| ![Confirmação](docs/prints/04-confirmacao.png) | ![Meus chamados](docs/prints/05-meus-chamados.png) |
| **Detalhe do chamado** | **Entrar** |
| ![Detalhe do chamado](docs/prints/10-detalhe.png) | ![Entrar](docs/prints/11-entrar.png) |
| **Acompanhar chamado** | **Mapa dos campus** |
| ![Acompanhar chamado](docs/prints/06-acompanhar.png) | ![Mapa dos campus](docs/prints/07-mapa.png) |

Celular (390 px) e tablet (768 px):

![Início no celular](docs/prints/08-inicio-celular.png) ![Registro no celular](docs/prints/09-registro-celular.png) ![Meus chamados no tablet](docs/prints/12-meus-chamados-tablet.png)

## Como usar

Acesse o [site publicado](https://le0nard0abb4d3-svg.github.io/SOS-PUC-Campinas/) ou baixe o repositório e abra o `index.html` no navegador. Também funciona com a extensão Live Server do VS Code. Não há instalação nem dependências.

**Login simulado:** qualquer RA com 8 números entra como "Ana". Com e-mail, o nome exibido é o primeiro nome do endereço (por exemplo, `leonardo.abbade@puc-campinas.edu.br` vira "Leonardo"). A senha é obrigatória. Também é possível criar uma conta na tela Entrar. O nome no cabeçalho abre um menu com a opção Sair.

## Como funciona

A aplicação roda inteira no navegador, em HTML, CSS e JavaScript puro. Não há back-end, API nem banco de dados.

- **Chamados:** ficam no `sessionStorage`. Ao abrir o site, o navegador recebe chamados de exemplo; os novos registros aparecem em todas as telas e no mapa enquanto a aba estiver aberta e somem quando ela é fechada.
- **Login:** fica no `localStorage`, com um token fixo que indica que há alguém logado, o nome exibido e as contas criadas na tela Entrar. Sair apaga o token.
- **Fotos:** são reduzidas antes de serem guardadas, porque o armazenamento do navegador tem limite de alguns megabytes.
- **Mapa:** usa a biblioteca [Leaflet](https://leafletjs.com/) 1.9.4 com imagens do OpenStreetMap França, que funcionam tanto pelo site quanto abrindo o arquivo direto da pasta. Não precisa de chave nem de conta. As posições dos prédios vêm do OpenStreetMap; a Biblioteca I fica em posição aproximada, e os chamados de prédios sem posição conhecida aparecem no marcador "Outros locais", no centro do campus. Se o mapa não carregar, a lista de chamados continua funcionando.

## Estrutura do projeto

```
index.html          Página inicial
pages/              entrar, ocorrencia, meus-chamados, acompanhar, chamado (detalhe) e mapa
styles/             variables.css (cores, fontes e espaçamentos) e main.css (estilos)
scripts/            dados.js (prédios e chamados de exemplo), script.js (menu, login,
                    formulário, chamados e filtros) e mapa.js (mapa dos campus)
assets/imagens/     Brasão e imagens
docs/prototipo/     Telas do protótipo no Figma
docs/prints/        Prints da aplicação em desktop, tablet e celular
docs/validacao/     Script do formulário de validação com usuários
```

## Tecnologias

- HTML5 semântico
- CSS3 com Flexbox, Grid, variáveis CSS e abordagem mobile-first
- JavaScript puro, com `sessionStorage` e `localStorage`
- Leaflet e OpenStreetMap no mapa
- Figma, Visual Studio Code, Git, GitHub, GitHub Pages e Jira

## Protótipo

O protótipo foi feito no Figma antes do código, nas versões desktop (1440 px) e celular (390 px). A identidade visual segue as cores institucionais da PUC-Campinas, com azul-escuro como cor principal e amarelo como destaque, e cada status de chamado tem cor própria. Cores, fontes e espaçamentos do Figma viraram variáveis em `styles/variables.css`.

![Telas do protótipo para desktop](docs/prototipo/figma-desktop.png)

## Testes e validação

- 32 testes funcionais, de validação de dados, de responsividade e de acessibilidade, nas 7 páginas e em 4 larguras de tela, no Chrome e no Edge: 31 aprovados e 1 parcial (leitor de tela real).
- Navegação completa por teclado e conferência da árvore de acessibilidade.
- Validação com usuários de fora do grupo por um formulário do Google, cujo script está em [`docs/validacao`](docs/validacao/README.md). As evidências estão na [documentação do projeto](https://drive.google.com/drive/folders/1kl3b9azbfG36Gg0KoZ7yet2n-9bv6mTe).

## Limitações e próximos passos

- O status dos chamados ainda não pode ser alterado pela interface. O próximo passo é um painel para a equipe de manutenção.
- Os chamados ficam só no navegador de quem os registrou; compartilhá-los entre usuários exigiria back-end e banco de dados.
- Os prédios do Campus II ainda não têm posição própria no mapa.
- O mapa depende de internet para carregar a biblioteca e as imagens.

## Equipe

- Leonardo Henrique Lobo Abbade
- Pedro Henrique Seiji Tamaoki
- Felipe Ruzene Luciano

Projeto desenvolvido em 2026 na disciplina PI: Desenvolvimento de Sistemas Web, do curso de Engenharia da Computação da PUC-Campinas, com o professor Fernando Luiz de Almeida Silveira.
