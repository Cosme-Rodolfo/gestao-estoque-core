export interface Produto {
    sku: string;
    nome: string;
    precoUnitario: number; 
    saldoFisico: number; 
    saldoReservado: number; 
    estoqueMinimo: number; 
}

export interface ResultadoSucesso<T> {
    sucesso: true; 
    dados: T;
}

export interface ResultadoErro {
    sucesso: false;
    erro: string; 
}

export type ResultadoOperacao<T = null> = ResultadoSucesso<T> | ResultadoErro; 