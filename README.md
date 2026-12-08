# Saúde Recife

Aplicativo mobile (React Native + Expo) e API REST (Node.js + Express + MongoDB) para pré-triagem,
busca de clínicas e profissionais e agendamento de consultas.

```
saude-recife/
├── saude-recife-backend/   API REST
└── app-saude-recife/       aplicativo Expo
```

## Tecnologias

**App:** React Native, Expo (SDK 58), React Navigation (Stack + Tabs), Axios, Expo SecureStore,
Expo Notifications, AsyncStorage.

**API:** Node.js 18+, Express, MongoDB + Mongoose, JWT, bcryptjs.

## Como rodar

### 1. Banco de dados

Precisa de um MongoDB. Pode ser local (`mongodb://localhost:27017/saude_recife`) ou um cluster
gratuito do MongoDB Atlas (nesse caso, cole a string de conexão em `URI_MONGO`).

### 2. Backend

```bash
cd saude-recife-backend
npm install
cp .env.example .env     # edite o .env (CHAVE_JWT e URI_MONGO)
npm run seed             # popula o banco com dados de exemplo
npm run dev
```

Teste em `http://localhost:3000/api/saude`, deve responder `{"situacao":"ok"}`.

### 3. App

```bash
cd app-saude-recife
npm install
cp .env.example .env     # coloque o IP do computador que roda o backend
npx expo start
```

Valor do `EXPO_PUBLIC_API_URL`:

- Celular físico (Expo Go): `http://IP_DO_PC:3000/api`, com o celular na mesma rede Wi-Fi do computador.
- Emulador Android: `http://10.0.2.2:3000/api`
- Simulador iOS: `http://localhost:3000/api`

Se mudar o `.env`, reinicie com `npx expo start -c`.

## Usuários de teste (criados pelo seed)

| Perfil | Login | Senha |
|---|---|---|
| Paciente | joao@teste.com | 123456 |
| Administrador | admin@saude.recife | 123456 |

## Fluxo para demonstração

1. Criar conta (ou entrar com o paciente de teste)
2. Início → pré-triagem → escolher sintomas → resultado
3. Recomendações → profissionais da especialidade → dia e horário → confirmar
4. Aba Consultas: próximas, histórico, reagendar e cancelar
5. Perfil: editar dados e sair
6. Entrar como admin: aparece a aba Administração (cadastro de clínicas)

## Endpoints

Tudo sob `/api`. Rotas com 🔒 exigem `Authorization: Bearer <token>`.

| Método | Rota | Perfil | Descrição |
|---|---|---|---|
| POST | /auth/cadastro | público | cria conta de paciente |
| POST | /auth/login | público | login por CPF ou e-mail |
| GET | /usuarios/eu 🔒 | todos | dados do usuário logado |
| PUT | /usuarios/eu 🔒 | todos | atualiza nome, idade e telefone |
| GET | /especialidades 🔒 | todos | lista/pesquisa (`?busca=`) |
| GET | /clinicas 🔒 | todos | lista/pesquisa (`?busca=&especialidade=`) |
| GET | /clinicas/:id 🔒 | todos | detalhe da clínica |
| GET | /medicos 🔒 | todos | lista/pesquisa (`?busca=&especialidade=&clinica=`) |
| GET | /medicos/:id 🔒 | todos | detalhe do profissional |
| GET | /medicos/:id/horarios?data=AAAA-MM-DD 🔒 | todos | horários do dia e disponibilidade |
| POST/PUT/DELETE | /clinicas, /medicos, /especialidades 🔒 | admin | manutenção dos cadastros |
| GET | /triagem/sintomas 🔒 | todos | lista de sintomas |
| POST | /triagem 🔒 | todos | cria pré-triagem (usa a IA) |
| GET | /triagem 🔒 | todos | últimas triagens do usuário |
| GET | /triagem/:id 🔒 | todos | detalhe de uma triagem |
| GET | /agendamentos?tipo=proximos\|historico 🔒 | todos | consultas do usuário |
| POST | /agendamentos 🔒 | todos | agenda (aceita `triagem` para associar) |
| PATCH | /agendamentos/:id/cancelar 🔒 | todos | cancela |
| PATCH | /agendamentos/:id/reagendar 🔒 | todos | muda data e horário |

Códigos usados: 200, 201, 204, 400 (dados inválidos), 401 (sem login ou sessão expirada),
403 (sem permissão), 404, 409 (conflito, ex.: horário ocupado).

## Decisões do projeto

- **Camadas do backend:** rotas → controladores → serviços → modelos. A regra de negócio fica nos serviços.
- **Perfis:** `paciente` e `admin`. O cadastro sempre cria paciente; o admin vem do seed.
  O app esconde a aba de administração e a API barra com 403.
- **LK:** o backend manda sintomas, temperatura e idade
  (nível de urgência e especialidades só da lista cadastrada).
  usa regras locais. Sinais de alarme (ex.: dificuldade para respirar) nunca são rebaixados
- **Lembretes:** notificações locais agendadas no próprio aparelho (1 dia e 2 horas antes).
  São removidas ao cancelar, reagendar ou sair, e recriadas ao abrir a lista de próximas consultas.
- **Acessibilidade:** fontes grandes, botões de no mínimo 56 px, rótulos acima dos campos,
  contraste alto, texto além da cor para indicar urgência e estados de carregamento e erro.
- **Datas:** horário de Recife (UTC-3). Data e hora são guardadas como texto (AAAA-MM-DD e HH:MM).

## Limitações conhecidas

- A pré-triagem é só uma orientação e não substitui avaliação médica (o app avisa isso na tela).
- A checagem de horário ocupado é feita no serviço antes de salvar; dois pedidos simultâneos para o
  mesmo horário poderiam passar. Para produção, o ideal é um índice único no banco.
- Login social e recuperação de senha não foram implementados.
- A tela de administração do app cobre clínicas; médicos e especialidades têm as rotas prontas na API.
- Para gerar APK/IPA com a API em `http://`, é preciso liberar tráfego sem HTTPS na configuração do build.
- Os endereços, telefones e CRMs do seed são fictícios.
