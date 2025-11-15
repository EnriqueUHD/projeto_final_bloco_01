import { ErroEncontrado } from "../exceptions/ProdutoError";
import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0;

    listarTodos(): void {
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }

    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(colors.fg.green, "\nO Produto do Id: " + produto.id + " foi cadastrado com sucesso!",
            colors.reset);
    }

    procurarPorID(id: number): void {
        try {
            const produto = this.buscarNoArray(id);
            produto.visualizar();
        } catch (error) {
            console.log(colors.fg.yellow, `\n${error}`, colors.reset);
        }
    }

    atualizar(produto: Produto): void {
        let buscaProduto = this.buscarNoArray(produto.id);

        if (buscaProduto != null) {
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log(colors.fg.green, "\nO Produto do Id: " + produto.id + " foi atualizado com sucesso!", colors.reset);
        } else
            console.log(colors.fg.yellow, "\nO Produto do Id: " + produto.id + " não foi encontrado!", colors.reset);
    }


    deletar(id: number): void {
        let buscaProduto = this.buscarNoArray(id);
        if (buscaProduto != null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log(colors.fg.green, "\nO produto do Id: " + id + " foi apagado com sucesso!", colors.reset);
        } else
            console.log(colors.fg.yellow, "\nO Produto do Id: " + id + " não foi encontrada!", colors.reset);
    }

    vendaRealizada(id: number, estoque: number): void {
        let produto = this.buscarNoArray(id);

        if (produto != null) {
            if (produto.vendaRealizada(estoque) == true)
                console.log(colors.fg.green, "\nO Produto do Id " + id + " foi vendido! " +
                    "restam " + estoque + " unidades.", colors.reset)
        } else
            console.log(colors.fg.yellow, "\nO ")
    }
    atualizarEstoque(id: number, estoque: number): void {
        throw new Error("Method not implemented.");
    }

    public gerarId(): number {
        return ++this.id;
    }

    public buscarNoArray(id: number): Produto {

        for (let produto of this.listaProdutos) {
            if (produto.id === id)
                return produto;
        }

        throw new ErroEncontrado(`Produto com ID ${id} não encontrado.`);
    }

}