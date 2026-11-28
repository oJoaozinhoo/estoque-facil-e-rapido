const produtos = [];
const movimentacoes = [];

//<===VERIFICA SE O NOME FOI PREENCHIDO CORRETAMENTE==>
function validarNome(nome){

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



function cadastrarProduto(produtos, codigo, nome, quantidade, preco, categoria){

  //percorre os produto cadastrados
  for(let i = 0; i < produtos.length; i++){
//verificar se ta cadastrando um produto com codigo que ja existe
    if(produtos[i].codigo === codigo){
      console.log(`\nSeu código "${codigo}" ja foi cadastrado anteriormente\n`);
      return false;
    }
  }
  
//<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade < 0) {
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

  const produto = {
    codigo: codigo,
    nome: nome,
    quantidade: quantidade,
    preco: preco,
    categoria: categoria
  };
  
  produtos.push(produto);
  console.log("\n=== PRODUTO CADASTRADO ===\n");
  console.log(produto);
  console.log("\n===========================\n");
  return true;

}



function consultarProduto(produtos, codigo){

  for (let i = 0; i < produtos.length; i++){
    if(produtos[i].codigo === codigo){
      return produtos[i];
    }
  }
  return null;
}



function editarProduto(produtos, codigo, novoNome, novaQuantidade, novoPreco){

//<---PROTUDO--->
  
  let produto = consultarProduto(produtos, codigo);

  if(produto === null){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  //<---NOVO NOME--->

if(validarNome(novoNome) === false){
  console.log("\nNome inválido!\n");
  return false;
}

//<---QUANTIDADE--->
if (novaQuantidade !== Number(novaQuantidade) || novaQuantidade < 0) {
  console.log("\nQuantidade inválida!\n");
  return false;
}

  //<---PRECO--->

if (novoPreco !== Number(novoPreco) || novoPreco < 0) {
  console.log("\nPreço invalido!\n");
  return false;
}

  produto.nome = novoNome;
  produto.quantidade = novaQuantidade;
  produto.preco = novoPreco;

console.log("\n=== PRODUTO EDITADO COM SUCESSO ===\n");
return true;
  
}



function removerProduto(produtos, codigo){

  let produto = consultarProduto(produtos, codigo);

  if(produto === null){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  let indice = -1;

  for (let i = 0; i < produtos.length; i++){
    if(produtos[i].codigo === codigo){
    indice = i;
    }
  }

  //<---REMOVER ELEMENTO DO ARRAY--->

  
  for (let i = indice; i < produtos.length - 1; i++){

    produtos[i] = produtos[i + 1];

  }
    produtos.length--;

  console.log("\n=== PRODUTO REMOVIDO COM SUCESSO ===\n");
  return true;
}



function registrarEntrada(produtos, movimentacoes, codigo, quantidade){

  let produto = consultarProduto(produtos, codigo);

  if(produto === null){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

  //<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade <= 0) {
  console.log("\nQuantidade invalida!\n");
  return false;
}else{
  console.log("\nQuantidade válida.\n");
}
  
  produto.quantidade += quantidade;

  const movimentacao = {
    codigo: codigo,
    tipo: "entrada",
    quantidade: quantidade
  }

  movimentacoes.push(movimentacao);
  console.log("\n=== ENTRADA REGISTRADA COM SUCESSO ===\n");
  return true;
}



function registrarSaida(produtos, movimentacoes, codigo, quantidade){

  let produto = consultarProduto(produtos, codigo);

    if(produto === null){
    console.log("\nProduto não encontrado.\n");
    return false;
  }

    //<---QUANTIDADE--->

if (quantidade !== Number(quantidade) || quantidade <= 0) {
  console.log("\nQuantidade inválida!\n");
  return false;
}

  if(quantidade > produto.quantidade){
    console.log("\nEstoque insuficiente!\n");
    return false;
  }else{
    console.log("\nQuantidade disponível no estoque.\n");
  }

  produto.quantidade -= quantidade;

  const movimentacao = {
    codigo: codigo,
    tipo: "saida",
    quantidade: quantidade
  }

  movimentacoes.push(movimentacao);
  console.log("\n=== SAÍDA REGISTRADA COM SUCESSO ===\n");
  return true;
  
}


//<---CONSULTA DE ENTRADA E SAIDA--->
function consultarMovimentacoes(movimentacoes, codigo){
  
  let resultado = [];
  let encontrou = false;
  
  for(let i = 0; i < movimentacoes.length; i++){
    if(movimentacoes[i].codigo === codigo){
      
      console.log("\n=== MOVIMENTAÇÃO ===\n");
      console.log(movimentacoes[i]);
      console.log("\n====================\n");
      
      encontrou = true;
      resultado.push(movimentacoes[i]);
    }
  }
      if(encontrou === false){
      console.log("\nNenhuma movimentacao encontrada.\n");
    }
  return resultado;
}


//<---RELATORIO--->
function gerarRelatorio(produtos){
  
  let totalInformatica = 0;
  let totalEscritorio = 0;
  let totalPapelaria = 0
  let maiorEstoque = 0;
  let maiorProdutoEstoque = null;
  let totalUnidades = 0;
  let valorTotal = 0;
  let valorMedioPorProduto = 0;
    
  for (let i = 0; i < produtos.length; i++){
    totalUnidades += produtos[i].quantidade;
    valorTotal += (produtos[i].quantidade * produtos[i].preco );

    if (produtos[i].categoria === "Papelaria"){
    totalPapelaria += 1;
  }else if (produtos[i].categoria === "Escritório"){
      totalEscritorio += 1;
    }else if (produtos[i].categoria === "Informática") {
      totalInformatica += 1;
    }
}


  if (produtos.length > 0) {
  valorMedioPorProduto = valorTotal / produtos.length;

  maiorEstoque = produtos[0].quantidade;
  maiorProdutoEstoque = produtos[0];

    for(let i = 1; i < produtos.length; i++){
      if (produtos[i].quantidade > maiorEstoque) {
        maiorEstoque = produtos[i].quantidade;
        maiorProdutoEstoque = produtos[i];
      }
    }
  }
  
  console.log("\n========== RELATÓRIO DO ESTOQUE ==========\n");
  console.log("\n--- PRODUTOS POR CATEGORIA ---");
  console.log(`Total de produtos de Informática: ${totalInformatica}`);
  console.log(`Total de produtos de Escritório: ${totalEscritorio}`)
  console.log(`Total de produtos de Papelaria: ${totalPapelaria}`);
  console.log("\n--- RESUMO GERAL ---");

  if (maiorProdutoEstoque !== null) {
  console.log(`Produto com maior estoque: ${maiorProdutoEstoque.nome} (${maiorEstoque} unidades)`);
  }
  
  console.log(`Total de produtos cadastrados: ${produtos.length}`);
  console.log(`Total de unidades em estoque: ${totalUnidades}`);
  console.log("\n--- VALORES DO ESTOQUE ---");
  console.log(`Valor total do estoque: R$ ${valorTotal.toFixed(2)}`);
  console.log(`Valor médio por produto: R$ ${valorMedioPorProduto.toFixed(2)}`);
  console.log("\n==========================================\n");

    return {

    totalUnidades: totalUnidades,
    valorTotal: valorTotal,
    valorMedioPorProduto: valorMedioPorProduto,
    maiorProdutoEstoque: maiorProdutoEstoque,
    totalPapelaria: totalPapelaria,
    totalEscritorio: totalEscritorio,
    totalInformatica: totalInformatica,
  }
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
    cadastrarProduto(produtos, codigo, nome, quantidade, preco, categoria);
    console.log("");
}
      
      break;
    }
      
    case 2: {
      let codigoConsulta = Number(prompt("Digite o código do produto: "));

      let produto = consultarProduto(produtos, codigoConsulta);

      if (produto === null) {
        console.log("\nProduto não encontrado.\n");
      } else {
      console.log("\n=== DADOS DO PRODUTO ===\n");
      console.log("Código:", produto.codigo);
      console.log("Nome:", produto.nome);
      console.log("Quantidade:", produto.quantidade,"Unidades");
      console.log("Preço: R$", produto.preco);
      console.log("Categoria:", produto.categoria);
      console.log("\n========================\n");
      }     
      break;
    }

    case 3: {
      let codigoEdicao = Number(prompt("Digite o código do produto que deseja editar: "));
      let novoNome = prompt("Digite o novo nome do produto: ");
      let novaQuantidade = Number(prompt("Digite a nova quantidade: "));
      let novoPreco = Number(prompt("Digite o novo preço: "));

      editarProduto(produtos, codigoEdicao, novoNome, novaQuantidade, novoPreco);

      break;
    }

    case 4: {
  let codigoRemocao = Number(prompt("Digite o código do produto que deseja remover: "));
      
      removerProduto(produtos, codigoRemocao);

      break;
    }

    case 5: {
      let codigoEntrada = Number(prompt("Digite o código do produto: "));
      let quantidadeEntrada = Number(prompt("Digite a quantidade de entrada: "));

      registrarEntrada(produtos, movimentacoes, codigoEntrada, quantidadeEntrada);

      break;
    }

    case 6: {
      let codigoSaida = Number(prompt("Digite o código do produto: "));
      let quantidadeSaida = Number(prompt("Digite a quantidade de saída: "));

      registrarSaida(produtos, movimentacoes, codigoSaida, quantidadeSaida);

      break;
    }

    case 7: {
  let codigoMovimentacao = Number(prompt("Digite o código do produto: "));

      consultarMovimentacoes(movimentacoes, codigoMovimentacao);

      break;
    }

    case 8: {
  gerarRelatorio(produtos);
  break;
}
    default:
      console.log("\nOpção inválida! Tente novamente.\n");
      break;
  }
}