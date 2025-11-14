import readlinesync = require("readline-sync");

export function main() {

    let opcao, id, precoBase, estoque: number;
    let nome: string;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Loja Eletrônicos                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Produtos                             ");
        console.log("            2 - Adicionar ao carrinho                ");
        console.log("            3 - Exibir itens no carrinho             ");
        console.log("            4 - Consultar valor de frete             ");
        console.log("            5 - Finalizar compra                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nMuito obrigado pela sua Atenção!");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nLista de produtos:\n\n");
                
                keyPress()
                break;
            case 2:
                console.log("\n\nAdicionar ao carrinho\n\n");

                keyPress()
                break;
            case 3:
                console.log("\n\nItens adicionados no carrinho\n\n");

                keyPress()
                break;
            case 4:
                console.log("\n\nConsulta de frete\n\n");

                keyPress()
                break;
            case 5:
                console.log("\n\nPagamento\n\n");

                keyPress()
                break;
            default:
                console.log("\nOpção Inválida!\n");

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