import { ItemVenda } from "../Model/ItemVenda";

export interface vendaRepository{

adicionarItem(item: ItemVenda, quantidade: number): void;
removerItem(id: number): void;
calcularSubtotal(): number;
finalizarCompra(): void;
    
}