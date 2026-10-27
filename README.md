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

- leo abbade
- PedroTamas

## Status do Projeto

Em desenvolvimento — 3ª entrega (front-end funcional).


## Google Maps 3D — entrega 3

A página `pages/mapa.html` oferece uma visualização 3D dos campus I e II, além do mapa ilustrativo com filtros e chamados. A biblioteca só é solicitada quando o usuário clica em **Ver campus em 3D** e existe uma chave configurada.

### Configuração

1. Crie um projeto no Google Cloud e habilite faturamento e a **Maps JavaScript API**. O serviço pode gerar cobrança conforme o uso.
2. Crie uma chave de API para navegador. Restrinja-a à Maps JavaScript API e aos endereços HTTP dos ambientes de desenvolvimento e publicação (HTTP referrers). Não use uma chave de servidor sem restrições.
3. Preencha `chaveGoogleMaps` em `scripts/config-mapas.js`. Uma chave de navegador é visível ao visitante; as restrições devem ser configuradas no Google Cloud.
4. Abra a aplicação por um servidor HTTP, como Live Server. Acesse **Mapa dos campus** e clique em **Ver campus em 3D**.
5. Teste as duas abas e ajuste os centros aproximados em `centrosDosCampus`, se necessário.

Sem chave ou quando o carregamento falha, o usuário continua com o esquema ilustrativo e a lista de chamados. A cobertura e os detalhes dos edifícios dependem do Google: esta integração não cria modelos de prédios ausentes. Não há marcadores geográficos por prédio porque o projeto ainda não contém coordenadas verificadas de cada edifício. Os chamados continuam vinculados aos prédios no esquema existente.

### Relação com as aulas

- Aula 10: Flexbox e responsividade.
- Aula 11: `const`, `let`, funções e condicionais.
- Aula 12: `querySelector`, `createElement`, `appendChild`, `textContent` e `setAttribute`.
- Aula 13: `addEventListener`, eventos de clique e mensagens ao usuário.
- O componente `gmp-map-3d`, seus atributos e os callbacks de carregamento/autorização são a parte específica da API externa. Não foram introduzidos frameworks, back-end, banco de dados ou `async/await`.

### Conferência para apresentação

- Sem chave: clicar em 3D deve informar a indisponibilidade e manter os chamados utilizáveis.
- Com chave: carregar o mapa, trocar entre os campus, explorar, fechar e reabrir.
- Após trocar o campus: conferir os filtros e selecionar um prédio no mapa ilustrativo.
- Em celular: conferir largura do mapa, botões e lista de chamados.
- Com chave recusada ou conexão interrompida: conferir mensagem de erro e acesso ao esquema ilustrativo.

A renderização real do Google e a cobertura dos dois campus precisam ser verificadas com uma chave válida antes da apresentação.

Documentação: https://developers.google.com/maps/documentation/javascript/3d/get-started

Cobertura: https://developers.google.com/maps/documentation/javascript/3d/coverage
