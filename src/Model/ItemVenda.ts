export abstract class ItemVenda {

    private _id: number;
    private _nome: string;
    private _precoBase: number;
    private _estoque: number;

    constructor(id: number, nome: string, precoBase: number, estoque: number) {

        this._id = id;
        this._nome = nome;
        this._precoBase = precoBase;
        this._estoque = estoque;

    }


    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get nome() {
        return this._nome;
    }
    public set nome(nome: string) {
        this._nome = nome;
    }
    public get precoBase() {
        return this._precoBase;
    }

    public set precoBase(precoBase: number) {
        this._precoBase = precoBase;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque;
    }

    adicionarCarrinho(quantidade: number): boolean {
        if (this._estoque < quantidade) {
            console.log("\n Quantidade insuficiente!");
            return false;
        }

        this._estoque = this._estoque - quantidade;
        return true;
    }

    retirarCarrinho(quantidade: number): boolean {
        let quantidadeInicial = this._estoque;
        if(quantidade > quantidadeInicial){
            console.log("Quantidade inválida")
            return false;
        }

        this._estoque = this._estoque + quantidade;
        return true;
    }

    abstract precoFinal(): number;

    abstract visualizar(): void;

}