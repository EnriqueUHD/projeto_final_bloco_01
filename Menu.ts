import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Produto } from "./src/model/Produto";
import { ProdutoFisico } from "./src/model/ProdutoFisico";


export function main() {

    let opcao: number;   

    const produtofisico: ProdutoFisico = new ProdutoFisico(1, 400, 1, "Monitor", 4, 61, 30);
    produtofisico.visualizar();
    produtofisico.vendaRealizada(2);
    produtofisico.visualizar();
    produtofisico.atualizarEstoque(4);
    produtofisico.visualizar();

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
        console.log("*            9 - Sair                                *");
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
                
                keyPress()
                break;
            case 2:
                console.log(colors.fg.whitestrong, 
                    "\n\nListar todos os Produtos\n\n", colors.reset);

                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong, 
                    "\n\nBuscar produto por id\n\n", colors.reset);

                keyPress()
                break;
            case 4:
                console.log(colors.fg.whitestrong, 
                    "\n\nAtualizar Dados do Produto\n\n", colors.reset);

                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong, 
                    "\n\nRetirar produto\n\n", colors.reset);

                keyPress()
                break;
            case 6:
                console.log(colors.fg.whitestrong, 
                    "\n\nVenda efetuada\n\n", colors.reset);

                keyPress()
                break;
            case 7:
                console.log(colors.fg.whitestrong, 
                    "\n\nAtualizar estoque\n\n", colors.reset);

                keyPress()
                break;
            case 8:
                console.log(colors.fg.whitestrong, 
                    "\n\nTransferência entre Contas\n\n", colors.reset);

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