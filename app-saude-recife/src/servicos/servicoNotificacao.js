import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const CHAVE = 'lembretes_agendamentos';
const HORA = 60 * 60 * 1000;

export async function configurarNotificacoes() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('lembretes', {
      name: 'Lembretes de consulta',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
}

async function temPermissao() {
  const atual = await Notifications.getPermissionsAsync();
  if (atual.granted) return true;
  const nova = await Notifications.requestPermissionsAsync();
  return nova.granted;
}

async function lerMapa() {
  try {
    return JSON.parse((await AsyncStorage.getItem(CHAVE)) || '{}');
  } catch {
    return {};
  }
}

const salvarMapa = (mapa) => AsyncStorage.setItem(CHAVE, JSON.stringify(mapa));

export async function agendarLembretes(agendamento) {
  try {
    if (!(await temPermissao())) return;

    const consulta = new Date(`${agendamento.data}T${agendamento.horario}:00-03:00`);
    const nome = agendamento.medico?.nome || 'o profissional';

    const lembretes = [
      { quando: new Date(consulta.getTime() - 24 * HORA), texto: `Amanhã você tem consulta com ${nome} às ${agendamento.horario}.` },
      { quando: new Date(consulta.getTime() - 2 * HORA), texto: `Sua consulta com ${nome} é daqui a 2 horas, às ${agendamento.horario}.` },
    ].filter((l) => l.quando > new Date());

    const ids = [];
    for (const lembrete of lembretes) {
      const id = await Notifications.scheduleNotificationAsync({
        content: { title: 'Lembrete de consulta', body: lembrete.texto },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: lembrete.quando,
          channelId: 'lembretes',
        },
      });
      ids.push(id);
    }

    const mapa = await lerMapa();
    mapa[agendamento._id] = ids;
    await salvarMapa(mapa);
  } catch (erro) {
    console.warn('Não foi possível agendar o lembrete:', erro.message);
  }
}

export async function cancelarLembretes(idAgendamento) {
  try {
    const mapa = await lerMapa();
    for (const id of mapa[idAgendamento] || []) {
      await Notifications.cancelScheduledNotificationAsync(id);
    }
    delete mapa[idAgendamento];
    await salvarMapa(mapa);
  } catch (erro) {
    console.warn('Não foi possível cancelar o lembrete:', erro.message);
  }
}

export async function cancelarTodosLembretes() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.removeItem(CHAVE);
  } catch (erro) {
    console.warn(erro.message);
  }
}

// garante lembrete pras consultas que ainda nao tem (ex: depois de logar em outro aparelho)
export async function sincronizarLembretes(lista) {
  const mapa = await lerMapa();
  for (const agendamento of lista) {
    if (!mapa[agendamento._id]) await agendarLembretes(agendamento);
  }
}
