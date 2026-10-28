// Dados do front-end (sem back-end): prédios por campus, nomes legíveis e chamados de exemplo.
// Carregar antes do script.js: as constantes abaixo ficam visíveis para os dois arquivos.

// [1] Prédios de cada campus (mesmo modelo do exemplo "cidadesPorUF" da Aula 13)
// Fonte: mapas oficiais da PUC-Campinas de 2026. "mapa: true" marca os prédios desenhados no mapa ilustrativo.
const prediosPorCampus = {
    'campus-i': [
        { valor: 'H00', nome: 'H00 (H-Zero)' },
        { valor: 'H01', nome: 'H01' },
        { valor: 'H02', nome: 'H02' },
        { valor: 'H03', nome: 'H03', mapa: true },
        { valor: 'H04', nome: 'H04' },
        { valor: 'H05', nome: 'H05' },
        { valor: 'H06', nome: 'H06' },
        { valor: 'H07', nome: 'H07' },
        { valor: 'H08', nome: 'H08' },
        { valor: 'H09', nome: 'H09' },
        { valor: 'H11', nome: 'H11', mapa: true },
        { valor: 'H13', nome: 'H13', mapa: true },
        { valor: 'H14', nome: 'H14' },
        { valor: 'H15', nome: 'H15', mapa: true },
        { valor: 'CT-A', nome: 'CT-A', mapa: true },
        { valor: 'CT-B', nome: 'CT-B' },
        { valor: 'CT-C', nome: 'CT-C' },
        { valor: 'bloco-a-i', nome: 'Bloco A (Direito e Humanas)' },
        { valor: 'bloco-b-i', nome: 'Bloco B (Direito e Humanas)' },
        { valor: 'bloco-c-i', nome: 'Bloco C (Direito e Humanas)' },
        { valor: 'bloco-d-i', nome: 'Bloco D (Direito e Humanas)' },
        { valor: 'bloco-e-i', nome: 'Bloco E (Direito e Humanas)' },
        { valor: 'bloco-f-i', nome: 'Bloco F (Direito e Humanas)' },
        { valor: 'bloco-g-i', nome: 'Bloco G (Direito e Humanas)' },
        { valor: 'manacas', nome: 'Manacás' },
        { valor: 'tamura', nome: 'Tamurá' },
        { valor: 'biblioteca-i', nome: 'Biblioteca I', mapa: true },
        { valor: 'biblioteca-ii', nome: 'Biblioteca II' },
        { valor: 'reitoria', nome: 'Reitoria', mapa: true },
        { valor: 'capela', nome: 'Capela' },
        { valor: 'auditorio', nome: 'Auditório' },
        { valor: 'auditorio-agnelo-rossi', nome: 'Auditório Card. Agnelo Rossi' },
        { valor: 'mescla', nome: 'Mescla' },
        { valor: 'hub-mescla', nome: 'Hub Gastronômico Mescla' },
        { valor: 'praca-alimentacao', nome: 'Pç. Alimentação', mapa: true },
        { valor: 'administrativo-i', nome: 'Administrativo I' },
        { valor: 'administrativo-ii', nome: 'Administrativo II' },
        { valor: 'caa', nome: 'CAA' },
        { valor: 'nas', nome: 'NAS' },
        { valor: 'dmt', nome: 'DMT' },
        { valor: 'vitalita', nome: 'Vitalità' },
        { valor: 'museu', nome: 'Museu Universitário' },
        { valor: 'educacao-fisica', nome: 'Complexo Esportivo (Educação Física)' },
        { valor: 'quadras', nome: 'Quadras Cobertas', mapa: true },
        { valor: 'agencias-bancarias', nome: 'Ag. Bancárias' },
        { valor: 'achados-perdidos', nome: 'Achados e Perdidos' },
        { valor: 'areas-externas-i', nome: 'Áreas externas' }
    ],
    'campus-ii': [
        { valor: 'bloco-a', nome: 'Bloco A', mapa: true },
        { valor: 'bloco-b', nome: 'Bloco B', mapa: true },
        { valor: 'bloco-c', nome: 'Bloco C', mapa: true },
        { valor: 'hospital', nome: 'Hospital da PUC-Campinas', mapa: true },
        { valor: 'ambulatorio', nome: 'Ambulatório de Especialidades' },
        { valor: 'biblioteca-campus-ii', nome: 'Biblioteca', mapa: true },
        { valor: 'clinica-odontologia', nome: 'Clínica de Odontologia', mapa: true },
        { valor: 'clinica-fisioterapia', nome: 'Clínica de Fisioterapia e Terapia Ocupacional', mapa: true },
        { valor: 'farmacia-escola', nome: 'Farmácia-Escola' },
        { valor: 'hospital-veterinario', nome: 'Hospital Veterinário' },
        { valor: 'pos-psicologia', nome: 'Pós-Graduação Psicologia' },
        { valor: 'auditorio-salim', nome: 'Auditório Monsenhor Salim' },
        { valor: 'igreja', nome: 'Igreja N. Sra. da Esperança' },
        { valor: 'administrativo', nome: 'Administrativo' },
        { valor: 'caa', nome: 'CAA' },
        { valor: 'praca-alimentacao', nome: 'Pç. Alimentação' },
        { valor: 'complexo-esportivo', nome: 'Complexo Esportivo' },
        { valor: 'horta', nome: 'Horta Ciências Biológicas' },
        { valor: 'agencias-bancarias', nome: 'Ag. Bancárias' },
        { valor: 'achados-perdidos', nome: 'Achados e Perdidos' },
        { valor: 'areas-externas', nome: 'Áreas externas', mapa: true }
    ]
};

// [2] Nome para mostrar na tela de cada valor guardado no chamado
const nomesLegiveis = {
    'campus-i': 'Campus I', 'campus-ii': 'Campus II',
    iluminacao: 'Iluminação', vazamento: 'Vazamento', equipamento: 'Equipamento',
    climatizacao: 'Climatização', internet: 'Internet', mobiliario: 'Mobiliário'
};
function registrarNome(predio) {
    nomesLegiveis[predio.valor] = predio.nome;
}
prediosPorCampus['campus-i'].forEach(registrarNome);
prediosPorCampus['campus-ii'].forEach(registrarNome);

// Junta só as partes preenchidas com " · " (ex.: campus, prédio e complemento do local)
function juntarPartes(partes) {
    let texto = '';
    partes.forEach(function (parte) {
        if (parte) {
            texto += (texto === '' ? '' : ' · ') + parte;
        }
    });
    return texto;
}

// Confere se o que está salvo é uma lista de chamados com protocolo (texto)
function ocorrenciasValidas(lista) {
    // fora das aulas: Array.isArray e typeof conferem o tipo do que veio do localStorage
    let valido = Array.isArray(lista);
    if (valido) {
        lista.forEach(function (item) {
            if (!item || typeof item.protocolo !== 'string') {
                valido = false;
            }
        });
    }
    return valido;
}

// [3] Chamados de exemplo: aparecem na primeira visita, para as telas não ficarem vazias
const ocorrenciasExemplo = [
    { protocolo: 'SOS-2026-0098', campus: 'campus-i', predio: 'biblioteca-i', complemento: '2º piso, sala de estudos', categoria: 'internet', descricao: 'O Wi-Fi cai toda hora no 2º piso.', data: '2026-10-02T09:15:00', status: 'Resolvido' },
    { protocolo: 'SOS-2026-0120', campus: 'campus-ii', predio: 'areas-externas', complemento: 'Estacionamento', categoria: 'iluminacao', descricao: 'Postes apagados no estacionamento.', data: '2026-10-09T18:40:00', status: 'Em manutenção' },
    { protocolo: 'SOS-2026-0127', campus: 'campus-ii', predio: 'bloco-a', complemento: 'Térreo, corredor', categoria: 'iluminacao', descricao: 'Lâmpadas queimadas no corredor.', data: '2026-10-14T08:05:00', status: 'Em análise' },
    { protocolo: 'SOS-2026-0136', campus: 'campus-i', predio: 'H13', complemento: 'Sala 12', categoria: 'equipamento', descricao: 'O projetor está sem imagem.', data: '2026-10-16T14:20:00', status: 'Resolvido' },
    { protocolo: 'SOS-2026-0142', campus: 'campus-i', predio: 'H15', complemento: '2º andar, banheiro masculino', categoria: 'vazamento', descricao: 'Vazamento na pia do banheiro.', data: '2026-10-18T10:30:00', status: 'Em manutenção' },
    { protocolo: 'SOS-2026-0143', campus: 'campus-i', predio: 'CT-A', complemento: 'Laboratório 3', categoria: 'climatizacao', descricao: 'O ar-condicionado não gela.', data: '2026-10-19T16:45:00', status: 'Aberto' },
    { protocolo: 'SOS-2026-0150', campus: 'campus-i', predio: 'H15', complemento: 'Corredor do 1º andar', categoria: 'iluminacao', descricao: 'A luminária do corredor pisca.', data: '2026-10-22T07:50:00', status: 'Aberto' },
    { protocolo: 'SOS-2026-0151', campus: 'campus-ii', predio: 'bloco-c', complemento: 'Sala 204', categoria: 'mobiliario', descricao: 'Cadeiras quebradas na sala.', data: '2026-10-23T11:10:00', status: 'Aberto' }
];

// [4] Grava os exemplos só se ainda não existe nada salvo no navegador
function semearOcorrencias() {
    // try/catch evita erro quando o navegador bloqueia o armazenamento
    // fora das aulas: try/catch (aceito: o localStorage pode estar bloqueado)
    try {
        if (localStorage.getItem('ocorrencias') === null) {
            localStorage.setItem('ocorrencias', JSON.stringify(ocorrenciasExemplo));
        }
    } catch (erro) {
        console.log('Não foi possível gravar os chamados de exemplo.');
    }
}
