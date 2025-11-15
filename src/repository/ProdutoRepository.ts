import { Produto } from "../model/Produto";

export interface ProdutoRepository{

    procurarPorID(numero: number): void;
	listarTodos(): void;
	cadastrar(produto: Produto): void;
	atualizar(produto: Produto): void;
	deletar(numero: number): void;
	
	vendaRealizada(numero: number, valor: number): void;
	atualizarEstoque(numero: number, valor: number): void;

}