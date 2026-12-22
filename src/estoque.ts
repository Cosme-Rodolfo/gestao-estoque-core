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
