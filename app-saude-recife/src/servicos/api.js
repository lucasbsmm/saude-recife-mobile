import axios from 'axios';

const URL_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:3000/api';

let token = null;
let aoSessaoExpirar = null;

export const definirToken = (novoToken) => {
  token = novoToken;
};

export const definirAoSessaoExpirar = (funcao) => {
  aoSessaoExpirar = funcao;
};

const api = axios.create({ baseURL: URL_BASE, timeout: 20000 });

api.interceptors.request.use((config) => {
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const ehRotaDeLogin = erro.config?.url?.startsWith('/auth');
    // so derruba a sessao se tinha token, pra nao disparar varias vezes
    if (erro.response?.status === 401 && !ehRotaDeLogin && token && aoSessaoExpirar) {
      aoSessaoExpirar();
    }
    return Promise.reject(erro);
  }
);

export function mensagemDeErro(erro) {
  if (erro.response?.data?.mensagem) return erro.response.data.mensagem;
  if (erro.code === 'ECONNABORTED') return 'O servidor demorou para responder. Tente de novo.';
  if (!erro.response) return 'Sem conexão com o servidor. Confira sua internet.';
  return 'Algo deu errado. Tente novamente.';
}

export default api;
