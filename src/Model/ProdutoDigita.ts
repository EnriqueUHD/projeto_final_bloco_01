import { Produto } from "./Produto";

export class ProdutoDigital extends Produto{

    private _licencaDuracao: string;

    constructor(id: number, valor: number, tipo: number, nome: string, estoque: number, 
        licencaDuracao: string){
        super(id, valor, tipo, nome, estoque);
        this._licencaDuracao = licencaDuracao;
    }
    
    public get licencaDuracao(){
        return this.licencaDuracao;
    }

    public set licencaDuracao(licencaDuracao: string){
        this._licencaDuracao = licencaDuracao;
    }

    visualizar(): void {
        super.visualizar()
        console.log("Duração da Licença:" + this._licencaDuracao + " meses");
    }

}