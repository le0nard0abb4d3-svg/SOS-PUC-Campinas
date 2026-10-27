# SOS PUC-Campinas

Sistema web para registro, acompanhamento e gerenciamento de problemas de infraestrutura e serviços nos campus da PUC-Campinas.

## Sobre o projeto

O **SOS PUC-Campinas** é um sistema desenvolvido para facilitar a comunicação de problemas encontrados dentro dos campus da universidade.

Atualmente, problemas como lâmpadas queimadas, vazamentos, equipamentos danificados, problemas de climatização, mobiliário quebrado e falhas de internet podem ser comunicados de maneira informal, dificultando o acompanhamento e o gerenciamento dessas ocorrências.

A proposta do projeto é centralizar essas solicitações em uma plataforma web, permitindo que os usuários registrem problemas e acompanhem seu andamento, enquanto a equipe responsável pela manutenção poderá visualizar e gerenciar os chamados.

## Objetivo

Desenvolver uma plataforma web capaz de:

* Registrar problemas de infraestrutura e serviços;
* Identificar a localização das ocorrências;
* Permitir o envio de fotos dos problemas;
* Permitir que usuários acompanhem seus chamados;
* Exibir ocorrências em um mapa dos campus;
* Permitir que responsáveis pela manutenção gerenciem os chamados;
* Controlar diferentes níveis de acesso ao sistema.

## Usuários do sistema

O sistema terá diferentes tipos de usuários:

### Usuário comum

Pode:

* Criar uma conta;
* Fazer login;
* Registrar problemas;
* Adicionar descrição, categoria, localização e foto;
* Visualizar seus chamados;
* Acompanhar o status das solicitações;
* Consultar ocorrências no mapa.

### Equipe de manutenção

Pode:

* Visualizar chamados;
* Consultar informações das ocorrências;
* Alterar o status dos chamados;
* Acompanhar problemas por localização;
* Gerenciar as solicitações recebidas.

##  Funcionalidades do MVP

* [ ] Cadastro de usuários
* [ ] Login
* [ ] Autenticação de usuários
* [ ] Diferenciação entre usuário comum e manutenção
* [ ] Criação de chamados
* [ ] Seleção de categoria
* [ ] Seleção de campus e localização
* [ ] Adição de descrição
* [ ] Envio de foto
* [ ] Visualização dos chamados do usuário
* [ ] Atualização do status dos chamados
* [ ] Painel administrativo
* [ ] Mapa interativo do Campus I
* [ ] Mapa interativo do Campus II
* [ ] Banco de dados

## Tecnologias

As tecnologias previstas para o desenvolvimento são:

### Front-end

* HTML
* CSS
* JavaScript

### Back-end

* Java
* Spring Boot

### Banco de dados

* MySQL

### Ferramentas

* Visual Studio Code
* Git
* GitHub
* MySQL Workbench
* Maven

##  Status dos chamados

Inicialmente, os chamados poderão utilizar os seguintes estados:

ABERTO
   ↓
EM ANÁLISE
   ↓
EM MANUTENÇÃO
   ↓
RESOLVIDO


##  Localização

O sistema deverá permitir identificar em qual campus e local o problema foi registrado.

O MVP terá suporte aos:

* Campus I
* Campus II

Posteriormente, as informações de localização serão utilizadas para exibir as ocorrências no mapa interativo.


