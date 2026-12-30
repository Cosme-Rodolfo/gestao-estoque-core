import type { Produto, ResultadoOperacao } from "./types";

const produtos: Produto[] = [];

export  function cadastrarProduto(produto: Produto): ResultadoOperacao<Produto> {
    if (!produto.sku.trim()) {
        return { sucesso: false, erro: "O SKU do produto é obrigatório." };
    }

    if (!produto.nome.trim()) {
        return { sucesso: false, erro: "O nome do produto é obrigatório. " };
    }

    const skuJaExiste = produtos.some((p) => p.sku === produto.sku);
    if (skuJaExiste) {
        return { sucesso: false, erro: `Já existe um produto com o SKU ${produto.sku}` }
    }

    if (produto.precoUnitario <= 0) {
        return { sucesso: false, erro: "O preço unitario deve ser maior que zero. " };
    }

    if (produto.saldoFisico < 0 || produto.saldoReservado < 0 || produto.estoqueMinimo < 0) {
        return { sucesso: false, erro: "Saldos e estoque mínimo não podem ser negativos" };
    }

    produtos.push(produto);
    return { sucesso: true, dados: produto }; 
}

export function registrarEntrada(
    sku: string,
    quantidade: number
): ResultadoOperacao<Produto> {
    if(!Number.isInteger(quantidade) || quantidade <= 0) {
        return {
            sucesso: false, 
            erro: "A quantidade de entrada deve ser um número inteiro maior que zero.",
        };
    }
    const produto = produtos.find((p) => p.sku === sku);
    if(!produto) {
        return {
            sucesso: false,
            erro: `Produto com SKU ${sku} não encontrado.`,
        };
    }

    produto.saldoFisico += quantidade; 
    return{ sucesso: true, dados: produto}; 
}

export function registrarSaida(
    sku: string, 
    quantidade: number
): ResultadoOperacao<{ produto: Produto; alertaEstoqueMinimo: boolean}> {
    if(!Number.isInteger(quantidade) || quantidade <= 0) {
        return {
            sucesso: false, 
            erro: "A quantidade de saída deve ser um número inteiro maior que zero.",
        };
    }

    const produto = produtos.find((p) => p.sku === sku);
    if (!produto) {
        return {
            sucesso: false, 
            erro: `Produfo com SKU ${sku} não encontrado.`,
        };
    }

    const saldoDisponivel = produto.saldoFisico - produto.saldoReservado;
    if (quantidade > saldoDisponivel) {
        return {
            sucesso: false, 
            erro: `Saldo insuficiente. Disponível para saída: ${saldoDisponivel}.`,
        };
    }

    produto.saldoFisico -= quantidade; 
    const alertaEstoqueMinimo = produto.saldoFisico <= produto.estoqueMinimo;

    return {
        sucesso: true, 
        dados: {produto, alertaEstoqueMinimo}, 
    }
}


export function buscarProdutoEstoque(
    sku: string
): ResultadoOperacao<Produto> {
    const produto = produtos.find((p) => p.sku === sku);
    if (!produto) {
        return {
            sucesso: false,
            erro: "Produto não encontrado.", 
        };
    }
    return {
        sucesso: true, 
        dados: produto,
    };
}

export function listarEstoqueBaixo(

): Produto[] {
    return produtos.filter((p) => p.saldoFisico <= p.estoqueMinimo); 
}