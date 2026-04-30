function buscarCEP() {
    // Aquica eu estou criando um botão com ação, quando a pessoa clicar buscar, executa TUDO o que está aqui dentro. 
  const cep = document.getElementById('cep').value.replace('-', '');
//   Aqui basicamente ele tira o traço do cep caso o usuário tenha usado
//   docmento = pagina 
//   getElementById = pega o campo onde digitei 
//   .value = pega o que eu escrevi 
//   .replace = tira o traço do  cep
if (!cep) {
    document.getElementById('resultado').innerHTML = 'Digite o cep';
    return;
}
// SE apertar buscar cep sem ter um cep no campo "digite o cep" ele me retorna um erro.

    document.getElementById('resultado').innerHTML = 'Buscando....'
    // antes dele me dar a resposta ele vai me informar que está buscando...

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
//   Aqui ele está indo na API e buscando as informações do cep 
    .then(res => res.json())
    // Quando a resposta cheagr ele me informa de uma forma em que eu consiga usar 
    .then(data => {
        // começando a usar os dados 

      if (data.erro) {
        document.getElementById('resultado').innerHTML = 'CEP não encontrado';
        return;
      }
    //   Caso o cep não exista ele me retorna esse erro

    //   Agora eu começo a montar o que va aparecer na minha tela 
      const endereco = `
        <div class="grid">
          <div>
            <div class="label">LOGRADOURO</div>
            <div class="valor">${data.logradouro.toUpperCase()}</div>
          </div>

          <div>
            <div class="label">CIDADE</div>
            <div class="valor">${data.localidade.toUpperCase()}</div>
          </div>

          <div>
            <div class="label">ESTADO</div>
            <div class="valor">${data.uf.toUpperCase()}</div>
          </div>

          <div>
            <div class="label">CEP</div>
            <div class="valor">${data.cep.toUpperCase()}</div>
          </div>

          <div>
            <div class="label">Bairro</div>
            <div class="valor">${data.bairro.toUpperCase()}</div>
          </div>
        </div>
        
      `;

      document.getElementById('resultado').innerHTML = endereco;
    //   colocando o conteúdo dentro da tela
    })
    .catch(() => {
      document.getElementById('resultado').innerHTML = 'Erro ao buscar CEP';
    });
    // Se der erro ele retorna para o usuário
}