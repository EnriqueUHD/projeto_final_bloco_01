import { Produto } from "./Produto";

export class ProdutoFisico extends Produto{
    
    private _custoFrete: number;
    private _pesoKg: number;

    constructor(id: number, valor: number, tipo: number, nome: string, estoque: number, 
        custoFrete: number, pesoKg: number){
            super(id, valor, tipo, nome, estoque)
            this._custoFrete = custoFrete;
            this._pesoKg = pesoKg;
            
    }

    public get custoFrete(){
        return this._custoFrete;
    }

    public set custoFrete(custoFrete: number){
        this._custoFrete = custoFrete;
    }

    public get pesoKg(){
        return this._pesoKg
    }

    public set pesoKg(pesoKg: number){
        this._pesoKg = pesoKg;
    }
 
    visualizar(): void {
        super.visualizar();
        console.log("Custo padrão do Frete: " + this._custoFrete.toFixed(2));
        console.log("Peso do produto: " + this._pesoKg + " Kg");
    }

}