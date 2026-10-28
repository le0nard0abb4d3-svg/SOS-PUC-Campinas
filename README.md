# SOS PUC-Campinas

Aplicação web (front-end) para registrar, acompanhar e consultar problemas de infraestrutura e serviços nos campus da PUC-Campinas.

## Descrição

Lâmpadas queimadas, vazamentos, equipamentos danificados, falhas de climatização, mobiliário quebrado e problemas de internet hoje são comunicados de maneira informal, o que dificulta o acompanhamento. O **SOS PUC-Campinas** centraliza essas solicitações: o usuário registra o problema, recebe um protocolo e acompanha o andamento do chamado.

Público-alvo: alunos, professores e funcionários dos campus. Setor da sociedade: Terceiro Setor / comunidade acadêmica.

## Tecnologias Utilizadas

- HTML5 (semântico), CSS3 (Flexbox, Grid, variáveis CSS, mobile-first) e JavaScript puro
- `sessionStorage` para guardar os chamados durante a visita: os chamados registrados aparecem em todas as telas e no mapa enquanto a aba está aberta, e voltam aos exemplos quando ela é fechada (`localStorage` só para o login)
- Sem back-end e sem banco de dados: o escopo desta disciplina é 100% front-end
- Visual Studio Code, Git e GitHub

## Estrutura do Projeto

```
index.html          Página inicial
pages/              Telas: entrar.html, chamado.html (detalhe), ocorrencia.html, meus-chamados.html, acompanhar.html, mapa.html
styles/             variables.css (cores, fontes, espaçamento) e main.css (estilos)
scripts/            dados.js (prédios e chamados de exemplo), script.js (menu, formulário, chamados e filtros), mapa.js (mapa dos campus)
assets/imagens/     Brasão e imagens
docs/prototipo/     Prints do protótipo do Figma
docs/prints/        Prints da aplicação (desktop, tablet e celular)
```

Para executar, abra `index.html` no navegador (ou use a extensão Live Server do VS Code).

Login simulado: qualquer RA com 8 números entra como "Ana"; com e-mail, o nome exibido é o primeiro nome do e-mail (ex.: `leonardo.abbade@puc-campinas.edu.br` vira "Leonardo"). A senha é obrigatória. Também é possível criar uma conta na tela Entrar. O nome no cabeçalho abre um menu com Sair. Registrar ocorrência, Acompanhar e Mapa continuam abertos sem login.

## Protótipo

Figma: https://www.figma.com/design/AaQVupQJKUrSJAZQpKPavu/Puc-Campinas

![Telas do protótipo para desktop](docs/prototipo/figma-desktop.png)

## Prints da aplicação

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

## Status dos chamados

ABERTO → EM ANÁLISE → EM MANUTENÇÃO → RESOLVIDO

## Funcionalidades do MVP

- [x] Registrar chamado em 3 etapas (campus e local, problema, foto e envio) com validação e protocolo `SOS-AAAA-NNNN`
- [x] Meus chamados: lista com filtro por status e busca
- [x] Acompanhar chamado por protocolo (busca e linha do tempo)
- [x] Detalhe do chamado (`chamado.html?protocolo=...`): descrição, local, categoria, data e andamento
- [ ] Envio de foto (parcial: o arquivo é validado, mas não aparece em prévia)
- [x] Login e cadastro simulados (token fixo no `localStorage`; Meus chamados exige login)
- [x] Layout responsivo: celular, tablet (a partir de 600 px) e desktop (a partir de 960 px)
- [x] Mapa dos campus I e II com os chamados marcados em cada prédio, filtro de status e lista lateral
- [ ] Alteração de status pela equipe de manutenção

## Referências

Material da disciplina Desenvolvimento de Sistemas Web, fornecido pelo professor:

- Aula 02: Ciclo de vida de projetos e metodologias de desenvolvimento
- Aula 03: Implementação: protótipo
- Aula 04: Estruturação do repositório de projeto (Git/GitHub)
- Aulas 05 a 08: HTML, SEO, semântica, listas, tabelas e formulários
- Aulas 09 e 10: introdução ao CSS e layout CSS
- Aulas 11 a 13: JavaScript, DOM e eventos
- Aula 14: JavaScript Storage

## Integrantes

- Leonardo Henrique Lobo Abbade
- Pedro Henrique Seiji Tamaoki
- Felipe Ruzene Luciano

## Status do Projeto

Em desenvolvimento — 3ª entrega (front-end funcional).


## Mapa geográfico gratuito — entrega 3

A página `pages/mapa.html` usa Leaflet 1.9.4 e imagens do OpenStreetMap França para mostrar os chamados de cada prédio dos campus I e II. Não exige chave, conta Google Cloud, cartão ou faturamento. O carregamento da biblioteca e das imagens requer internet.

- As abas dos campus centralizam o mapa e atualizam a lista de chamados existente.
- Cada prédio com chamados ganha um marcador com o número de chamados; clicar nele abre a lista daquele prédio.
- As posições dos prédios vêm do OpenStreetMap. A Biblioteca I não está no OpenStreetMap e fica em posição aproximada, ao norte dos prédios H11 e H13.
- Chamados de prédios sem posição conhecida (por exemplo, os blocos do Campus II) aparecem no marcador "Outros locais", no centro do campus.
- Clicar em um chamado da lista leva o mapa até o prédio dele. Há zoom, arraste e um botão para centralizar novamente.
- Se a biblioteca ou as imagens falharem, há mensagem de orientação e a lista de chamados continua utilizável.

As imagens do OpenStreetMap França funcionam tanto pelo Live Server quanto abrindo o arquivo direto da pasta; o servidor do próprio OpenStreetMap bloqueia páginas abertas como arquivo (file://), por isso não é usado. As atribuições do OpenStreetMap permanecem visíveis. O serviço gratuito tem capacidade limitada e não oferece garantia de disponibilidade; não foram adicionados downloads em massa ou recursos offline.

O código usa funções, objetos, condicionais, `querySelector`, `createElement`, `textContent`, `appendChild` e `addEventListener`, como nas aulas 11–13. Os métodos `L.map`, `L.tileLayer`, `L.marker`, `L.divIcon`, `L.featureGroup`, `setView`, `fitBounds`, `bindPopup` e `.on` pertencem à biblioteca externa e ficam em `scripts/mapa.js`. O layout responsivo usa CSS conforme a aula 10.

Para conferir: alternar as abas, usar zoom e arraste, clicar nos marcadores, centralizar novamente, aplicar filtros e selecionar um prédio. Conferir também a página no celular e sem conexão. A integração anterior do Google foi removida.
