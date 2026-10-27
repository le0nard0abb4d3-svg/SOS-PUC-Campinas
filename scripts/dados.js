// Dados do front-end (sem back-end): prédios por campus, nomes legíveis e chamados de exemplo.
// Carregar antes do script.js: as constantes abaixo ficam visíveis para os dois arquivos.

// [1] Prédios de cada campus (mesmo modelo do exemplo "cidadesPorUF" da Aula 13)
const prediosPorCampus = {
    'campus-i': [
        { valor: 'H03', nome: 'H03' },
        { valor: 'H11', nome: 'H11' },
        { valor: 'H13', nome: 'H13' },
        { valor: 'H15', nome: 'H15' },
        { valor: 'CT', nome: 'CT' },
        { valor: 'biblioteca-i', nome: 'Biblioteca I' },
        { valor: 'reitoria', nome: 'Reitoria' },
        { valor: 'praca-alimentacao', nome: 'Pr. Alimentação' },
        { valor: 'quadras', nome: 'Quadras' }
    ],
    'campus-ii': [
        { valor: 'bloco-a', nome: 'Bloco A' },
        { valor: 'bloco-b', nome: 'Bloco B' },
        { valor: 'bloco-c', nome: 'Bloco C' },
        { valor: 'bloco-d', nome: 'Bloco D' },
        { valor: 'bloco-e', nome: 'Bloco E' },
        { valor: 'bloco-f', nome: 'Bloco F' },
        { valor: 'bloco-g', nome: 'Bloco G' },
        { valor: 'areas-externas', nome: 'Áreas externas' }
    ]
};

// [2] Nome para mostrar na tela de cada valor guardado no chamado
const nomesLegiveis = {
    'campus-i': 'Campus I', 'campus-ii': 'Campus II',
    iluminacao: 'Iluminação', vazamento: 'Vazamento', equipamento: 'Equipamento',
    climatizacao: 'Climatização', internet: 'Internet', mobiliario: 'Mobiliário'
};
for (const campus in prediosPorCampus) {
    prediosPorCampus[campus].forEach(function (predio) {
        nomesLegiveis[predio.valor] = predio.nome;
    });
}

// [3] Chamados de exemplo: aparecem na primeira visita, para as telas não ficarem vazias
const ocorrenciasExemplo = [
    { protocolo: 'SOS-2026-0098', campus: 'campus-i', predio: 'biblioteca-i', complemento: '2º piso, sala de estudos', categoria: 'internet', descricao: 'O Wi-Fi cai toda hora no 2º piso.', data: '2026-10-02T09:15:00', status: 'Resolvido' },
    { protocolo: 'SOS-2026-0120', campus: 'campus-ii', predio: 'areas-externas', complemento: 'Estacionamento', categoria: 'iluminacao', descricao: 'Postes apagados no estacionamento.', data: '2026-10-09T18:40:00', status: 'Em manutenção' },
    { protocolo: 'SOS-2026-0127', campus: 'campus-ii', predio: 'bloco-a', complemento: 'Térreo, corredor', categoria: 'iluminacao', descricao: 'Lâmpadas queimadas no corredor.', data: '2026-10-14T08:05:00', status: 'Em análise' },
    { protocolo: 'SOS-2026-0136', campus: 'campus-i', predio: 'H13', complemento: 'Sala 12', categoria: 'equipamento', descricao: 'O projetor está sem imagem.', data: '2026-10-16T14:20:00', status: 'Resolvido' },
    { protocolo: 'SOS-2026-0142', campus: 'campus-i', predio: 'H15', complemento: '2º andar, banheiro masculino', categoria: 'vazamento', descricao: 'Vazamento na pia do banheiro.', data: '2026-10-18T10:30:00', status: 'Em manutenção' },
    { protocolo: 'SOS-2026-0143', campus: 'campus-i', predio: 'CT', complemento: 'Laboratório 3', categoria: 'climatizacao', descricao: 'O ar-condicionado não gela.', data: '2026-10-19T16:45:00', status: 'Aberto' },
    { protocolo: 'SOS-2026-0150', campus: 'campus-i', predio: 'H15', complemento: 'Corredor do 1º andar', categoria: 'iluminacao', descricao: 'A luminária do corredor pisca.', data: '2026-10-22T07:50:00', status: 'Aberto' },
    { protocolo: 'SOS-2026-0151', campus: 'campus-ii', predio: 'bloco-c', complemento: 'Sala 204', categoria: 'mobiliario', descricao: 'Cadeiras quebradas na sala.', data: '2026-10-23T11:10:00', status: 'Aberto' }
];

// [4] Grava os exemplos só se ainda não existe nada salvo no navegador
function semearOcorrencias() {
    // fora das aulas: try/catch evita erro quando o navegador bloqueia o armazenamento
    try {
        if (localStorage.getItem('ocorrencias') === null) {
            localStorage.setItem('ocorrencias', JSON.stringify(ocorrenciasExemplo));
        }
    } catch (erro) {
        console.log('Não foi possível gravar os chamados de exemplo.');
    }
}
