// Cria o formulário de validação do SOS PUC-Campinas no Google Forms.
// Como usar: veja o README.md desta pasta. Rode a função criarFormulario() e copie os links do registro (Ctrl+Enter).

// Cole aqui o endereço do aplicativo quando ele estiver publicado (pode ficar vazio).
const LINK_DO_APP = '';

function criarFormulario() {
  const form = FormApp.create('Validação do SOS PUC-Campinas');
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Obrigado! Sua opinião ajuda a melhorar o aplicativo.');

  let descricao =
    'O SOS PUC-Campinas é um aplicativo web para registrar e acompanhar problemas de manutenção nos campus I e II ' +
    '(lâmpadas, ar-condicionado, vazamentos, internet, mobiliário). Teste o aplicativo e responda em cerca de 3 minutos. ' +
    'Não pedimos nome, e-mail nem RA: as respostas são anônimas.';
  if (LINK_DO_APP) {
    descricao += '\n\nAplicativo para testar: ' + LINK_DO_APP;
  }
  form.setDescription(descricao);

  // Seção 1: perfil
  form.addSectionHeaderItem().setTitle('Sobre você');
  form.addMultipleChoiceItem()
    .setTitle('Você é')
    .setChoiceValues(['Aluno(a)', 'Professor(a)', 'Funcionário(a)', 'Outro'])
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Qual campus você mais frequenta?')
    .setChoiceValues(['Campus I', 'Campus II', 'Os dois'])
    .setRequired(true);

  // Seção 2: o problema
  form.addSectionHeaderItem().setTitle('O problema na PUC-Campinas');
  form.addMultipleChoiceItem()
    .setTitle('Você já viu ou sofreu com algum problema de infraestrutura nos campus?')
    .setChoiceValues(['Sim, com frequência', 'Sim, poucas vezes', 'Não'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Que tipo de problema?')
    .setChoiceValues([
      'Iluminação',
      'Ar-condicionado ou ventilação',
      'Vazamento ou hidráulica',
      'Tomadas e elétrica',
      'Mobiliário quebrado',
      'Internet ou Wi-Fi',
      'Piso, parede ou teto',
      'Outro'
    ]);
  form.addMultipleChoiceItem()
    .setTitle('Hoje, como você avisa a manutenção?')
    .setChoiceValues(['Não aviso', 'Aviso um funcionário ou professor', 'Mando mensagem ou e-mail', 'Outro'])
    .setRequired(true);

  // Seção 3: o aplicativo
  form.addSectionHeaderItem()
    .setTitle('Depois de testar o aplicativo')
    .setHelpText('Notas de 1 a 5.');
  const notas = [
    ['Foi fácil registrar uma ocorrência (3 etapas)?', 'Muito difícil', 'Muito fácil'],
    ['O acompanhamento pelo protocolo é fácil de entender?', 'Muito difícil', 'Muito fácil'],
    ['O mapa dos campus ajuda a ver onde estão os problemas?', 'Não ajuda', 'Ajuda muito'],
    ['O visual e a leitura no celular estão bons?', 'Ruim', 'Ótimo']
  ];
  notas.forEach(function (n) {
    form.addScaleItem()
      .setTitle(n[0])
      .setBounds(1, 5)
      .setLabels(n[1], n[2])
      .setRequired(true);
  });
  form.addMultipleChoiceItem()
    .setTitle('Você usaria o SOS PUC-Campinas?')
    .setChoiceValues(['Sim', 'Talvez', 'Não'])
    .setRequired(true);

  // Seção 4: melhorias
  form.addSectionHeaderItem().setTitle('Suas sugestões');
  form.addParagraphTextItem().setTitle('O que você mais gostou?');
  form.addParagraphTextItem().setTitle('O que melhoraria ou sentiu falta?');
  form.addParagraphTextItem().setTitle('Encontrou algum erro? Se sim, em qual tela e o que aconteceu?');

  Logger.log('Link para enviar às pessoas: ' + form.getPublishedUrl());
  Logger.log('Link para editar e ver as respostas: ' + form.getEditUrl());
}
