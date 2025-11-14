import { ItemVenda } from "./ItemVenda";

export class ProdutoFisico extends ItemVenda{
    
    
    private _custoFrete: number;

    constructor(id: number,nome: string, precoBase: number, estoque: number, 
        custoFrete: number){
            super(id,nome,precoBase,estoque)
            this._custoFrete = custoFrete;
            
    }

    public get custoFrete(){
        return this._custoFrete;
    }

    public set custoFrete(custoFrete: number){
        this._custoFrete = custoFrete;
    }
    
    precoFinal(): number {
        return this.precoBase + this.custoFrete;
    }
    
    visualizar(): void {
        throw new Error("Method not implemented.");
    }

}