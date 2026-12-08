// o express 4 nao captura erro de funcao async sozinho
module.exports = (funcao) => (req, res, next) => {
  Promise.resolve(funcao(req, res, next)).catch(next);
};
