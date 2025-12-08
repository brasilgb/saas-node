import { Order } from "../../entities/orders";

export interface OrderRepository {
    save(order: Order): Promise<void>;
    list(): Promise<Order[]>;
    update(order: Order): Promise<void>;
    // O método find deve retornar Order ou null, pois a ordem pode não existir.
    // O ID é bigint para o modelo Order.
    find(id: bigint): Promise<Order | null>;
}