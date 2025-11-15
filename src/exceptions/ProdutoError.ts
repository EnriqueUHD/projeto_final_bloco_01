export class ErroEncontrado extends Error {
    constructor(message: string) {
        super();
        this.name = 'Erro encontrado';
        this.message = message;
    }
}