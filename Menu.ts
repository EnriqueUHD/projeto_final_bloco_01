import readlinesync = require("readline-sync");
import { ItemVenda } from "./src/Model/ItemVenda";
import { ProdutoFisico } from "./src/Model/ProdutoFisico";

export function main() {

    let opcao, id, produto, produtoIndice, precoBase, estoque, quantidade: number;
    let nome: string;

    let produto1 = new ProdutoFisico(541563, "Monitor Gamer", 1600, 3, 20);
    let produto2 = new ProdutoFisico(516416, "Headset Gamer", 100, 2, 20);
    let produto3 = new ProdutoFisico(598798, "Teclado Gamer", 80, 4, 20);

    const produtos = [produto1, produto2, produto3];

    while (true) {

        console.log("******************************************************");
        console.log("*                                                    *");
        console.log("*                 Loja Eletrônicos                   *");
        console.log("*                                                    *");
        console.log("******************************************************");
        console.log("*                                                    *");
        console.log("*            1 - Produtos                            *");
        console.log("*            2 - Adicionar ao carrinho               *");
        console.log("*            3 - Exibir itens no carrinho            *");
        console.log("*            4 - Remover do carrinho                 *");
        console.log("*            5 - Consultar valor de frete            *");
        console.log("*            6 - Finalizar compra                    *");
        console.log("*                                                    *");
        console.log("******************************************************");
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
                console.log('*******************');
                 produtos.forEach(produto => {
                console.log(`\nNome: ${produto.nome}`);
                console.log(`Preço: ${produto.precoBase.toFixed(2)}`);
                console.log(`Estoque: ${produto.estoque}\n`);
                console.log('*******************');
                });

                           
                keyPress()
                break;
            case 2:
                console.log("\n\nAdicionar ao carrinho:\n\n");
                console.log("\n1- Monitor Game\n2- HeadsetGamer\n3- TecladoGamer\n\n")
                
                console.log("Informe o numero correspondente do produto:")
                do{
                produto = readlinesync.questionInt()    
                if(produto > 0 && produto < 4){
                break;
                }else
                    console.log("Opção inválida, tente outra vez");
                }while(true);

                keyPress()
                break;
            case 3:
                console.log("\n\nItens adicionados no carrinho\n\n");

                keyPress()
                break;
            case 4:
                console.log("\n\nQual item você quer remover?\n\n");

                keyPress()
                break;           
            case 5:
                console.log("\n\nConsulta de frete\n\n");

                keyPress()
                break;
            case 6:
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