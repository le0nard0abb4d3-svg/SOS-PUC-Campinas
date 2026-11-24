# Validação com Google Forms

Formulário para estudantes, professores e funcionários testarem o SOS PUC-Campinas e darem a opinião. Ele sustenta as evidências 9 e 10 do relatório de curricularização e comprova as horas de validação.

## Criar o formulário (uma vez, por um integrante)

1. Entre em [script.google.com](https://script.google.com) com a conta do Google e clique em **Novo projeto**.
2. Apague o código que vier e cole o conteúdo de `criar-google-forms.gs`.
3. (Opcional) Preencha `LINK_DO_APP` com o endereço do aplicativo publicado, para as pessoas testarem antes de responder.
4. Escolha a função `criarFormulario` e clique em **Executar**. Autorize o acesso quando o Google pedir.
5. Abra o **Registro de execução** (Ctrl+Enter) e copie os dois links:
   - **enviar**: o que vai para as pessoas;
   - **editar**: o que mostra as respostas e permite mudar as perguntas.

O formulário não pede nome, e-mail nem RA, então as respostas são anônimas.

## Divulgar

Mande o link de envio em grupos de turma, nos grupos dos cursos e para colegas de outros cursos. Quanto mais gente de fora do grupo responder, melhor a validação.

## Depois das respostas

1. No formulário, abra a aba **Respostas > Resumo** e tire prints dos gráficos. Não inclua respostas abertas com dados pessoais.
2. Salve os prints em `docs/prints/` com nomes como `validacao-resumo-1.png`.
3. No relatório de cada integrante, preencha a **Evidência 9** (link do formulário e data de envio) e a **Evidência 10** (prints e data).
4. Atualize os campos que citam os testes:
   - número de participantes (seção 3);
   - impactos percebidos (9.2).
5. Use as sugestões e os erros relatados para melhorar o aplicativo e cite o que foi mudado.

## Comprovar as outras horas

As evidências 7 e 8 do relatório ainda estão com campos `[entre colchetes]`. Cada integrante deve anexar registros reais, sem dados pessoais de terceiros:

- **Evidência 7 (Jira):** link do quadro ou prints do backlog e das sprints, com datas.
- **Evidência 8 (reuniões):** prints do Meet, do calendário ou do grupo de mensagens, com data e pauta (por exemplo, "alinhar o documento oficial").

As horas da tabela devem bater com esses registros.
