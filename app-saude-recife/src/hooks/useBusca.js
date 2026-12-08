import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { mensagemDeErro } from '../servicos/api';

export default function useBusca(funcao, dependencias = [], recarregarAoFocar = false) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const funcaoAtual = useRef(funcao);
  const ultimaChamada = useRef(0);
  funcaoAtual.current = funcao;

  const carregar = useCallback(async () => {
    const chamada = ++ultimaChamada.current;
    setCarregando(true);
    setErro('');
    try {
      const resultado = await funcaoAtual.current();
      if (chamada === ultimaChamada.current) setDados(resultado);
    } catch (e) {
      if (chamada === ultimaChamada.current) setErro(mensagemDeErro(e));
    } finally {
      if (chamada === ultimaChamada.current) setCarregando(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias);

  useFocusEffect(
    useCallback(() => {
      if (recarregarAoFocar) carregar();
    }, [carregar, recarregarAoFocar])
  );

  useEffect(() => {
    if (!recarregarAoFocar) carregar();
  }, [carregar, recarregarAoFocar]);

  return { dados, carregando, erro, recarregar: carregar };
}
