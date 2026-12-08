require('dotenv').config();
const bcrypt = require('bcryptjs');
const conectarBanco = require('./configuracao/banco');
const Usuario = require('./modelos/Usuario');
const Especialidade = require('./modelos/Especialidade');
const Clinica = require('./modelos/Clinica');
const Medico = require('./modelos/Medico');
const Triagem = require('./modelos/Triagem');
const Agendamento = require('./modelos/Agendamento');

const grade = (horarios) => [1, 2, 3, 4, 5].map((diaSemana) => ({ diaSemana, horarios }));

async function popular() {
  await conectarBanco();

  await Promise.all(
    [Usuario, Especialidade, Clinica, Medico, Triagem, Agendamento].map((modelo) => modelo.deleteMany({}))
  );

  const senha = await bcrypt.hash('123456', 10);
  await Usuario.create([
    { nome: 'Administrador', cpf: '11144477735', email: 'admin@saude.recife', senha, perfil: 'admin' },
    { nome: 'João da Silva', cpf: '52998224725', email: 'joao@teste.com', senha, idade: 34, perfil: 'paciente' },
  ]);

  const lista = await Especialidade.insertMany([
    { nome: 'Clínica Geral', descricao: 'Avaliação inicial e sintomas variados' },
    { nome: 'Pediatria', descricao: 'Cuidado da saúde de crianças e adolescentes' },
    { nome: 'Pneumologia', descricao: 'Doenças dos pulmões e da respiração' },
    { nome: 'Cardiologia', descricao: 'Coração e circulação' },
    { nome: 'Neurologia', descricao: 'Cérebro e sistema nervoso' },
    { nome: 'Otorrinolaringologia', descricao: 'Ouvido, nariz e garganta' },
  ]);
  const esp = Object.fromEntries(lista.map((e) => [e.nome, e._id]));

  const clinicas = await Clinica.insertMany([
    {
      nome: 'Clínica Santa Helena',
      endereco: 'Av. Exemplo, 100 - Boa Viagem, Recife',
      telefone: '8130000001',
      especialidades: [esp['Clínica Geral'], esp['Pediatria'], esp['Cardiologia']],
    },
    {
      nome: 'Hospital Português',
      endereco: 'Rua Exemplo, 200 - Paissandu, Recife',
      telefone: '8130000002',
      especialidades: [esp['Clínica Geral'], esp['Pneumologia'], esp['Neurologia']],
    },
    {
      nome: 'Clínica Boa Vista',
      endereco: 'Rua Exemplo, 300 - Boa Vista, Recife',
      telefone: '8130000003',
      especialidades: [esp['Pediatria'], esp['Otorrinolaringologia'], esp['Clínica Geral']],
    },
  ]);
  const [santaHelena, portugues, boaVista] = clinicas.map((c) => c._id);

  const horarios = ['09:00', '10:30', '13:00', '14:30'];
  await Medico.insertMany([
    { nome: 'Dra. Luana Martins', crm: 'CRM-PE 12345', especialidade: esp['Clínica Geral'], clinica: santaHelena, avaliacaoMedia: 4.8, totalAvaliacoes: 124, agenda: grade(horarios) },
    { nome: 'Dr. Carlos Menezes', crm: 'CRM-PE 23456', especialidade: esp['Pediatria'], clinica: santaHelena, avaliacaoMedia: 4.7, totalAvaliacoes: 98, agenda: grade(horarios) },
    { nome: 'Dra. Paula Teixeira', crm: 'CRM-PE 34567', especialidade: esp['Cardiologia'], clinica: santaHelena, avaliacaoMedia: 4.9, totalAvaliacoes: 76, agenda: grade(['08:00', '09:30', '15:00']) },
    { nome: 'Dr. Rafael Andrade', crm: 'CRM-PE 45678', especialidade: esp['Pneumologia'], clinica: portugues, avaliacaoMedia: 4.6, totalAvaliacoes: 54, agenda: grade(horarios) },
    { nome: 'Dra. Beatriz Lima', crm: 'CRM-PE 56789', especialidade: esp['Clínica Geral'], clinica: portugues, avaliacaoMedia: 4.5, totalAvaliacoes: 143, agenda: grade(horarios) },
    { nome: 'Dr. Henrique Souza', crm: 'CRM-PE 67890', especialidade: esp['Neurologia'], clinica: portugues, avaliacaoMedia: 4.8, totalAvaliacoes: 61, agenda: grade(['10:00', '11:00', '14:00']) },
    { nome: 'Dra. Marina Alves', crm: 'CRM-PE 78901', especialidade: esp['Otorrinolaringologia'], clinica: boaVista, avaliacaoMedia: 4.7, totalAvaliacoes: 87, agenda: grade(horarios) },
    { nome: 'Dr. Tiago Farias', crm: 'CRM-PE 89012', especialidade: esp['Pediatria'], clinica: boaVista, avaliacaoMedia: 4.9, totalAvaliacoes: 112, agenda: grade(horarios) },
  ]);

  console.log('Banco populado.');
  console.log('Admin:    admin@saude.recife / 123456');
  console.log('Paciente: joao@teste.com / 123456');
  process.exit(0);
}

popular().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
