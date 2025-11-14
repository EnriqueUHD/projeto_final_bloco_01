export abstract class Produto {

    private _id: number;   
    private _valor: number;
    private _tipo: number;
    private _nome: string;
    private _estoque: number;

    constructor(id: number, valor: number, tipo: number, nome: string, estoque: number) {

        this._id = id;
        this._valor = valor;
        this._tipo = tipo;
        this._nome = nome;
        this._estoque = estoque;
           
    }


    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }
    
    public get valor(){
        return this._valor;
    }
    
    public set valor(valor: number) {
        this._valor = valor;
    }
    
    public get tipo(){
        return this._tipo;
    }

    public set tipo(tipo: number){
        this._tipo = tipo;
    }

    public get nome(){
        return this._nome;
    }

    public set nome(nome: string){
        this._nome = nome;
    }

    public get estoque(){
        return this._estoque;
    }

    public set estoque(estoque: number){
        this._estoque = estoque;
    }
    
    public vendaRealizada(quantidade: number): boolean {
        if (this._estoque < quantidade) {
            console.log("\n quantidade em estoque insuficiente!");
        }

        this._estoque = this._estoque - quantidade;
        return true;
    }
    
    public atualizarEstoque(quantidade: number): void{
        this._estoque = this._estoque + quantidade;
    }

   
    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
            tipo = "Produto Fisico";
            break;
            case 2:
            tipo = "Produto Digital"
            break;
        }
        
        console.log("\n\n****************************************");
        console.log("Detalhes do produto:");
        console.log("****************************************");
        console.log("Id do produto: " + this.id);
        console.log("Valor: " + this._valor.toFixed(2));
        console.log("Tipo do produto: " + tipo);
        console.log("Nome do produto: " + this._nome);
        console.log("Quantidade em estoque: " + this._estoque);
        
    }

}