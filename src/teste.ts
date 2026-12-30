import {
    cadastrarProduto,
    registrarEntrada, 
    registrarSaida, 
    buscarProdutoEstoque, 
    listarEstoqueBaixo,
} from "./estoque"; 

// 1. Cadastrar dois Produtos
console.log("Cadastro 1: ", cadastrarProduto({ sku: "TEC-01", nome: "Teclado Mecânico", precoUnitario: 250, saldoFisico: 10, saldoReservado: 2, estoqueMinimo: 5 }));
console.log("Cadastro 2:", cadastrarProduto({ sku: "MOU-01", nome: "Mouse Gamer", precoUnitario: 120, saldoFisico: 3, saldoReservado: 0, estoqueMinimo: 5 })); 

// 2. Registrar entrada e saída
console.log("Entrada TEC-01:", registrarEntrada("TEC-01", 5));
console.log("Saída TEC-01:", registrarSaida("TEC-01", 10)); 

// 3. Buscar produto pelo SKU
console.log("Busca Mou-01", buscarProdutoEstoque("MOU-01"));

// 4. Listar produtos com estoque baixo
console.log("Estoque baixo:", listarEstoqueBaixo()); 