# SOS PUC-Campinas

Aplicação web (front-end) para registrar, acompanhar e consultar problemas de infraestrutura e serviços nos campus da PUC-Campinas.

## Descrição

Lâmpadas queimadas, vazamentos, equipamentos danificados, falhas de climatização, mobiliário quebrado e problemas de internet hoje são comunicados de maneira informal, o que dificulta o acompanhamento. O **SOS PUC-Campinas** centraliza essas solicitações: o usuário registra o problema, recebe um protocolo e acompanha o andamento do chamado.

Público-alvo: alunos, professores e funcionários dos campus. Setor da sociedade: Terceiro Setor / comunidade acadêmica.

## Tecnologias Utilizadas

- HTML5 (semântico), CSS3 (Flexbox, Grid, variáveis CSS, mobile-first) e JavaScript puro
- `localStorage` para guardar os chamados no navegador
- Sem back-end e sem banco de dados: o escopo desta disciplina é 100% front-end
- Visual Studio Code, Git e GitHub

## Estrutura do Projeto

```
index.html          Página inicial
pages/              Telas: ocorrencia.html, meus-chamados.html, acompanhar.html, mapa.html
styles/             variables.css (cores, fontes, espaçamento) e main.css (estilos)
scripts/            dados.js (prédios e chamados de exemplo), script.js (menu, formulário, chamados e filtros), mapa.js (mapa dos campus)
assets/imagens/     Brasão e imagens
docs/prototipo/     Prints do protótipo do Figma
```

Para executar, abra `index.html` no navegador (ou use a extensão Live Server do VS Code).

## Protótipo

Figma: https://www.figma.com/design/AaQVupQJKUrSJAZQpKPavu/Puc-Campinas

## Status dos chamados

ABERTO → EM ANÁLISE → EM MANUTENÇÃO → RESOLVIDO

## Funcionalidades do MVP

- [x] Registrar chamado em 3 etapas (campus e local, problema, foto e envio) com validação e protocolo `SOS-AAAA-NNNN`
- [x] Meus chamados: lista com filtro por status e busca
- [x] Acompanhar chamado por protocolo (busca e linha do tempo)
- [ ] Envio de foto (parcial: o arquivo é validado, mas não aparece em prévia)
- [ ] Login e cadastro simulados
- [x] Mapa ilustrativo dos campus I e II, com chamados por prédio, filtro de status e lista lateral (Campus II com layout provisório)
- [ ] Alteração de status pela equipe de manutenção

## Integrantes

- Leonardo Henrique Lobo Abbade
- Pedro Henrique Seiji Tamaoki
- Felipe Ruzene Luciano

## Status do Projeto

Em desenvolvimento — 3ª entrega (front-end funcional).
