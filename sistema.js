const codigos = [];
const nomes = [];
const quantidades = [];
const precos = [];
const categorias = [];

const codigosMovimentacoes = [];
const nomesMovimentacoes = [];
const tiposMovimentacoes = [];
const quantidadesMovimentacoes = [];

//<===VERIFICA SE O NOME FOI PREENCHIDO CORRETAMENTE==>
function validarNome(nome){

  if(nome === null){
    return false;
  }

  if(nome.length === 0){
    return false;
  }

  let nomeValido = false;

  for(let i = 0; i < nome.length; i++){
    if(nome[i] !== " "){
      nomeValido = true;
    }
  }

  return nomeValido;
}



function cadastrarProduto(codigo, nome, quantidade, preco, categoria){

  //percorre os produto cadastrados
  for(let i = 0; i < codigos.length; i++){
//verificar se ta cadastrando um produto com codigo que ja existe
    if(codigos[i] === codigo){
      console.log(`\nSeu código "${codigo}" ja foi cadastrado anteriormente\n`);
      return false;
    }
  }
  
//<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade < 0 || quantidade % 1 !== 0) {
  console.log("\nQuantidade inválida!\n");
  return false;
}

//<---PRECO--->

if (preco !== Number(preco) || preco < 0) {
  console.log("\nPreco inválido!\n");
  return false;
}

//<---NOME--->

if (validarNome(nome) === false){
  console.log("\nNome inválido!\n");
  return false;
}

  //<---CODIGO--->

  //valida se o codigo nao possui string
  if (codigo !== Number(codigo)){
    console.log("\nCodigo inválido!\n");
    return false;
  }

//verificar se o codigo e negativo e negalo
  if (codigo <= 0){
    console.log("\nCodigo inválido!\n");
    return false;
  }

if (categoria !== "Papelaria" && categoria !== "Escritório" && categoria !== "Informática") {
  console.log("\nCategoria inválida!\n");
  return false;
}else{
  console.log("\nCategoria válida!\n");
}

codigos[codigos.length] = codigo;
nomes[nomes.length] = nome;
quantidades[quantidades.length] = quantidade;
precos[precos.length] = preco;
categorias[categorias.length] = categoria;

console.log("\n=== PRODUTO CADASTRADO ===\n");
console.log("\n===========================\n");
return true;

}



function consultarProduto(codigo){

  for(let i = 0; i < codigos.length; i++){
    if(codigos[i] === codigo){
      return i;
    }
  }

  return -1;
}




function editarProduto(codigo, novoNome, novaQuantidade, novoPreco){

//<---PRODUTO--->
  
  let produto = consultarProduto(codigo);

  if(produto === -1){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  //<---NOVO NOME--->

if(validarNome(novoNome) === false){
  console.log("\nNome inválido!\n");
  return false;
}

//<---QUANTIDADE--->
if (novaQuantidade !== Number(novaQuantidade) || novaQuantidade < 0 || novaQuantidade % 1 !== 0) {
  console.log("\nQuantidade inválida!\n");
  return false;
}

  //<---PRECO--->

if (novoPreco !== Number(novoPreco) || novoPreco < 0) {
  console.log("\nPreço invalido!\n");
  return false;
}

  nomes[produto] = novoNome;
  quantidades[produto] = novaQuantidade;
  precos[produto] = novoPreco;

console.log("\n=== PRODUTO EDITADO COM SUCESSO ===\n");
return true;
  
}




function removerProduto(codigo){

  let produto = consultarProduto(codigo);

  if(produto === -1){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  let indice = produto;

  //<---REMOVER ELEMENTO DO ARRAY--->

  for (let i = indice; i < codigos.length - 1; i++){

    codigos[i] = codigos[i + 1];
    nomes[i] = nomes[i + 1];
    quantidades[i] = quantidades[i + 1];
    precos[i] = precos[i + 1];
    categorias[i] = categorias[i + 1];

  }

  codigos.length--;
  nomes.length--;
  quantidades.length--;
  precos.length--;
  categorias.length--;

  console.log("\n=== PRODUTO REMOVIDO COM SUCESSO ===\n");
  return true;
}




function registrarEntrada(codigo, quantidade){

  let produto = consultarProduto(codigo);

  if(produto === -1){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  //<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade <= 0 || quantidade % 1 !== 0) {
  console.log("\nQuantidade invalida!\n");
  return false;
}else{
  console.log("\nQuantidade válida.\n");
}
  
  quantidades[produto] += quantidade;

  codigosMovimentacoes[codigosMovimentacoes.length] = codigo;
  nomesMovimentacoes[nomesMovimentacoes.length] = nomes[produto];
  tiposMovimentacoes[tiposMovimentacoes.length] = "entrada";
  quantidadesMovimentacoes[quantidadesMovimentacoes.length] = quantidade;

  console.log("\n=== ENTRADA REGISTRADA COM SUCESSO ===\n");
  return true;
}




function registrarSaida(codigo, quantidade){

  let produto = consultarProduto(codigo);

    if(produto === -1){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

    //<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade <= 0 || quantidade % 1 !== 0) {
  console.log("\nQuantidade inválida!\n");
  return false;
}

  if(quantidade > quantidades[produto]){
    console.log("\nEstoque insuficiente!\n");
    return false;
  }else{
    console.log("\nQuantidade disponível no estoque.\n");
  }

  quantidades[produto] -= quantidade;

  codigosMovimentacoes[codigosMovimentacoes.length] = codigo;
  nomesMovimentacoes[nomesMovimentacoes.length] = nomes[produto];
  tiposMovimentacoes[tiposMovimentacoes.length] = "saida";
  quantidadesMovimentacoes[quantidadesMovimentacoes.length] = quantidade;

  console.log("\n=== SAÍDA REGISTRADA COM SUCESSO ===\n");
  return true;
  
}



//<---CONSULTA DE ENTRADA E SAIDA--->

function consultarMovimentacoes(codigo){
  
  let encontrou = false;
  
  for(let i = 0; i < codigosMovimentacoes.length; i++){
    if(codigosMovimentacoes[i] === codigo){
      
      console.log("\n=== MOVIMENTAÇÃO ===\n");
      console.log("Código: " + codigosMovimentacoes[i]);
      console.log("Produto: " + nomesMovimentacoes[i]);
      console.log("Tipo: " + tiposMovimentacoes[i]);
      console.log("Quantidade: " + quantidadesMovimentacoes[i]);
      console.log("\n====================\n");
      
      encontrou = true;
    }
  }

      if(encontrou === false){
      console.log("\nNenhuma movimentacao encontrada.\n");
    }

}



//<---RELATORIO--->

function gerarRelatorio(){
  
  let totalInformatica = 0;
  let totalEscritorio = 0;
  let totalPapelaria = 0
  let maiorEstoque = 0;
  let maiorProdutoEstoque = "";
  let totalUnidades = 0;
  let valorTotal = 0;
  let valorMedioPorProduto = 0;
    
  for (let i = 0; i < codigos.length; i++){
    totalUnidades += quantidades[i];
    valorTotal += (quantidades[i] * precos[i]);

    if (categorias[i] === "Papelaria"){
    totalPapelaria += 1;
  }else if (categorias[i] === "Escritório"){
      totalEscritorio += 1;
    }else if (categorias[i] === "Informática") {
      totalInformatica += 1;
    }
}


if (codigos.length > 0) {
  valorMedioPorProduto = valorTotal / codigos.length;
  maiorEstoque = quantidades[0];
  maiorProdutoEstoque = nomes[0];

  for(let i = 1; i < codigos.length; i++){
    if (quantidades[i] > maiorEstoque) {
      maiorEstoque = quantidades[i];
      maiorProdutoEstoque = nomes[i];
    }
  }

}else{
  console.log("\nNão existem produtos cadastrados no estoque.\n");
}
  
  console.log("\n========== RELATÓRIO DO ESTOQUE ==========\n");
  console.log("\n--- PRODUTOS POR CATEGORIA ---");
  console.log(`Total de produtos de Informática: ${totalInformatica}`);
  console.log(`Total de produtos de Escritório: ${totalEscritorio}`)
  console.log(`Total de produtos de Papelaria: ${totalPapelaria}`);
  console.log("\n--- RESUMO GERAL ---");

  if (codigos.length > 0) {
  console.log(`Produto com maior estoque: ${maiorProdutoEstoque} (${maiorEstoque} unidades)`);
  }
  
  console.log(`Total de produtos cadastrados: ${codigos.length}`);
  console.log(`Total de unidades em estoque: ${totalUnidades}`);
  console.log("\n--- VALORES DO ESTOQUE ---");
  console.log(`Valor total do estoque: R$ ${valorTotal.toFixed(2)}`);
  
if (codigos.length > 0) {
  console.log(`Valor médio por produto: R$ ${valorMedioPorProduto.toFixed(2)}`);
}else{
  console.log("Valor médio por produto: Não disponível.");
}
  
  console.log("\n==========================================\n");

}


//<---MENU--->

let opcao = -1;

while(opcao !== 0){

  console.log("\n=== ESTOQUE FÁCIL E RÁPIDO ===");
  console.log("1 - Cadastrar produto");
  console.log("2 - Consultar produto");
  console.log("3 - Editar produto");
  console.log("4 - Remover produto");
  console.log("5 - Registrar entrada");
  console.log("6 - Registrar saída");
  console.log("7 - Consultar movimentações");
  console.log("8 - Gerar relatório");
  console.log("0 - Sair");

  
  opcao = Number(prompt("Escolha uma opção: "));

  switch (opcao){
      
    case 0: {
      console.log("Encerrando o estoque fácil, até a próxima!!");
      break;
    }

    case 1: {
      
      let codigo = Number(prompt("Digite o código do produto: "));
      let nome = prompt("Digite o nome do produto: ");
      let quantidade = Number(prompt("Digite a quantidade inicial: "));
      let preco = Number(prompt("Digite o preço do produto: "));

      console.log("\n=== CATEGORIAS DISPONÍVEIS ===");
      console.log("1 - Papelaria");
      console.log("2 - Escritório");
      console.log("3 - Informática");
      
      let categoria;
      let opcaoCategoria;

      do {
        opcaoCategoria = Number(prompt("Escolha uma categoria: "));

        switch (opcaoCategoria) {
          case 1:
            categoria = "Papelaria";
            break;
          case 2:
            categoria = "Escritório";
            break;
          case 3:
            categoria = "Informática";
            break;
          default:
            console.log("\nCategoria inválida!\n");
            break;
        }
      } while (opcaoCategoria !== 1 && opcaoCategoria !== 2 && opcaoCategoria !== 3);

      if (categoria !== undefined) {
        console.log("");
        cadastrarProduto(codigo, nome, quantidade, preco, categoria);
        console.log("");
      }
      
      break;
    }
      
    case 2: {
      let codigoConsulta = Number(prompt("Digite o código do produto: "));

      let produto = consultarProduto(codigoConsulta);

      if (produto === -1) {
        console.log("\nProduto não encontrado.\n");
      } else {
        console.log("\n=== DADOS DO PRODUTO ===\n");
        console.log("Código:", codigos[produto]);
        console.log("Nome:", nomes[produto]);
        console.log("Quantidade:", quantidades[produto], "Unidades");
        console.log("Preço: R$", precos[produto]);
        console.log("Categoria:", categorias[produto]);
        console.log("\n========================\n");
      }     
      break;
    }

    case 3: {
      let codigoEdicao = Number(prompt("Digite o código do produto que deseja editar: "));
      let novoNome = prompt("Digite o novo nome do produto: ");
      let novaQuantidade = Number(prompt("Digite a nova quantidade: "));
      let novoPreco = Number(prompt("Digite o novo preço: "));

      editarProduto(codigoEdicao, novoNome, novaQuantidade, novoPreco);

      break;
    }

    case 4: {
      let codigoRemocao = Number(prompt("Digite o código do produto que deseja remover: "));
      
      removerProduto(codigoRemocao);

      break;
    }

    case 5: {
      let codigoEntrada = Number(prompt("Digite o código do produto: "));
      let quantidadeEntrada = Number(prompt("Digite a quantidade de entrada: "));

      registrarEntrada(codigoEntrada, quantidadeEntrada);

      break;
    }

    case 6: {
      let codigoSaida = Number(prompt("Digite o código do produto: "));
      let quantidadeSaida = Number(prompt("Digite a quantidade de saída: "));

      registrarSaida(codigoSaida, quantidadeSaida);

      break;
    }

    case 7: {
      let codigoMovimentacao = Number(prompt("Digite o código do produto: "));

      consultarMovimentacoes(codigoMovimentacao);

      break;
    }

    case 8: {
      gerarRelatorio();
      break;
    }

    default:
      console.log("\nOpção inválida! Tente novamente.\n");
      break;
  }
}
