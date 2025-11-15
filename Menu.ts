import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Produto } from "./src/model/Produto";
import { ProdutoFisico } from "./src/model/ProdutoFisico";
import { ProdutoController } from "./src/controller/ProdutoController";
import { ProdutoDigital } from "./src/model/ProdutoDigita";


export function main() {


    let produtos: ProdutoController = new ProdutoController();

    let opcao, tipo, valor, estoque, id, custoFrete, pesoKg: number;
    let licencaDuracao, nome: string;
    const tiposProdutos = ['Produto Fisico', 'Produto Digital'];   

    let produto1: ProdutoFisico = new ProdutoFisico(produtos.gerarId(), 400, 1, "Monitor", 4, 61, 30);
    produtos.cadastrar(produto1)
    let produto2: ProdutoFisico = new ProdutoFisico(produtos.gerarId(), 2000, 1, "CPU Ryzen 5 DDR5", 4, 61, 30);
    produtos.cadastrar(produto2)
    let produto3: ProdutoFisico = new ProdutoFisico(produtos.gerarId(), 150, 1, "Headset", 4, 61, 30);
    produtos.cadastrar(produto3)

    while (true) {

        console.log(colors.bg.black, colors.fg.bluestrong,
                    "****************************************************");
        console.log("*                                                    *");
        console.log("*                 Loja Eletrônicos                   *");
        console.log("*                                                    *");
        console.log("******************************************************");
        console.log("*                                                    *");
        console.log("*            1 - Cadastrar Produto                   *");
        console.log("*            2 - Listar todos os Produtos            *");
        console.log("*            3 - Buscar produto por id               *");
        console.log("*            4 - Atualizar Dados do Produto          *");
        console.log("*            5 - Retirar produto                     *");
        console.log("*            6 - Venda efetuada                      *");
        console.log("*            7 - Atualizar estoque                   *");                         
        console.log("*            8 - Sair                                *");
        console.log("*                                                    *");
        console.log("*                                                    *");
        console.log("******************************************************");
        console.log("                                                     ",
        colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 9) {
            console.log(colors.fg.greenstrong, 
                "\nOperações finalizas, muito obrigado pela preferência!");
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, 
                    "\n\nCadastrar Produto \n\n", colors.reset);
                
                console.log("Digite a quantidade do Produto para registrar no Estoque: ");
                estoque = readlinesync.questionInt("");

                console.log("Digite o Nome do Produto: ");
                nome = readlinesync.question("");

                console.log("\nDigite o tipo de Produto: ");
                tipo = readlinesync.keyInSelect(tiposProdutos, "", {cancel: false}) + 1;

                console.log("\nDigite o Valor do Produto: R$ ");
                valor = readlinesync.questionFloat("");

                switch(tipo) {
                    case 1:
                        console.log("Digite o valor do frete: ");
                        custoFrete = readlinesync.questionFloat("");

                        console.log("Digite o peso do produto: ");
                        pesoKg = readlinesync.questionInt("");

                        produtos.cadastrar(
                            new ProdutoFisico(produtos.gerarId(), valor, tipo, nome, estoque, 
                            custoFrete, pesoKg));
                        break;
                    case 2:
                        console.log("Digite o tempo de licença do produto (em meses): ");
                        licencaDuracao = readlinesync.questionInt("");

                        produtos.cadastrar(
                            new ProdutoDigital(produtos.gerarId(), valor, tipo, nome, estoque, 
                            licencaDuracao));
                        break;
                }

                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong, 
                    "\n\nListar todos os Produtos\n\n", colors.reset);
                
                produtos.listarTodos();

                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong,
                    "\n\nBuscar produto por id\n\n", colors.reset);

                console.log("Digite o ID do Produto: ");
                id = readlinesync.questionInt("");
                produtos.procurarPorID(id);

                keyPress()
                break;
            case 4:
                console.log(colors.fg.whitestrong,
                    "\n\nAtualizar Dados do Produto\n\n", colors.reset);

                console.log("Informe o ID do produto cadastrado em sua conta para atualizar: ");
                id = readlinesync.questionInt("");

                let produto = produtos.buscarNoArray(id);

                if (produto != null) {

                    console.log("Informe o valor de alteração do estoque: ");
                    estoque = readlinesync.questionInt("")

                    console.log("Informe a alteração do Nome: ");
                    nome = readlinesync.question("");

                    tipo = produto.tipo;

                    console.log("\nInforme a alteração de valor do produto: ");
                    valor = readlinesync.questionFloat("");

                    switch (tipo) {
                        case 1:
                            console.log("Informe a alteração de valor no frete: ");
                            custoFrete = readlinesync.questionFloat("");

                            console.log("Informe a alteração no peso: ");
                            pesoKg = readlinesync.questionInt("");

                            produtos.atualizar(
                                new ProdutoFisico(produtos.gerarId(), valor, tipo, nome, estoque,
                                    custoFrete, pesoKg));
                            break;
                        case 2:
                            console.log("Informe a alteração no tempo da licença: ");
                            licencaDuracao = readlinesync.questionInt("");

                            produtos.atualizar(
                                new ProdutoDigital(produtos.gerarId(), valor, tipo, nome, estoque,
                                    licencaDuracao));
                            break;
                    }
                } else
                    console.log(colors.fg.red, "\nO produto do ID: " + id + " não foi encontrado!", colors.reset);

                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong, 
                    "\n\nRetirar produto do sistema\n\n", colors.reset);
                
                console.log("Digite o ID do Produto: ");
                id = readlinesync.questionInt("");
                produtos.deletar(id);
                
                keyPress()
                break;
            case 6:
                console.log(colors.fg.whitestrong, 
                    "\n\nVenda efetuada\n\n", colors.reset);
                
                console.log("Digite o ID do Produto: ");
                id = readlinesync.questionInt("");

                console.log("\nDigite a quantidade de unidades vendidas: ");
                estoque = readlinesync.questionInt("");

                produtos.vendaRealizada(id, estoque);
                
                keyPress()
                break;
            case 7:
                console.log(colors.fg.whitestrong, 
                    "\n\nAtualizar estoque\n\n", colors.reset);
                
                console.log("Digite o ID do Produto: ");
                id = readlinesync.questionInt("");

                console.log("\nDigite a quantidade de unidades que serão acrescentadas: ")
                estoque = readlinesync.questionInt("");

                produtos.atualizarEstoque(id, estoque);

                keyPress()
                break;

             default:
                console.log(colors.fg.whitestrong, 
                    "\nOpção Inválida!\n", colors.reset);

                keyPress()
                break;
        }
    }

}

function keyPress(): void {
    console.log("");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();