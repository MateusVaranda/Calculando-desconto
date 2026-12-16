const cliente = {
  nome: "mateus",
  idade: 25
};
const compras = [
  {
    produto: "Arroz",
    quantidade: 8,
    preco: 28
  },
  {
    produto: "Macarrao",
    quantidade: 5,
    preco: 4
  },
    {
    produto: "Feijao",
    quantidade: 4,
    preco: 7
  },
  {
    produto: "Leite",
    quantidade: 15,
    preco: 5
  },
  {
    produto: "Cafe",
    quantidade: 25,
    preco: 10
  }
];

let totalcompra = 0;
let quantidadeProdutos = compras.length;
let maiorCompra = 0;
let produtoMaiorCompra = "";


for (let i = 0; i < compras.length; i++) {

  let produto = compras[i];
  let desconto = 0;
  let subtotal = produto.quantidade * produto.preco;

  if (produto.produto === "Arroz" && produto.quantidade >= 5) {
    desconto = subtotal * 0.1;
  } else if (produto.produto === "Macarrao" && produto.quantidade >= 3) {
    desconto = subtotal * 0.05;
  } else if (produto.produto === "Feijao" && produto.quantidade >= 4) {
    desconto = subtotal * 0.02;
  } else if (produto.produto === "Leite" && produto.quantidade >= 20) {
    desconto = subtotal * 0.20;
  } else if (produto.produto === "Cafe" && produto.quantidade >= 15) {
    desconto = subtotal * 0.20;
  }

  let total = subtotal - desconto;
   totalcompra = totalcompra + total;

  if (total > maiorCompra) {
    maiorCompra = total;
    produtoMaiorCompra = produto.produto;
  }

    console.log("--------------------");
    console.log("Cliente:", cliente.nome);
    console.log("--------------------");
    console.log("Preço:", produto.preco);
    console.log("Produto:", produto.produto);
    console.log("Quantidade:", produto.quantidade);
    console.log("Subtotal:", subtotal);
    console.log("Desconto:", desconto);
    console.log("Total do produto:", total);
}

console.log("====================");
console.log("Total parcial da compra:", totalcompra);
console.log("Quantidade de produtos:", quantidadeProdutos);
console.log("Maior compra:", produtoMaiorCompra);
console.log("Valor:", maiorCompra);