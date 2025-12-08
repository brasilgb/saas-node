import { Order } from "../../entities/orders";

export type CreateOrderInput = {
    order_number: number;
    defect: string;
    tenant_id?: bigint;
    customer_id?: bigint;
}

export type ApproveBudgetInput = {
    orderId: bigint;
    budget_value: number;
    parts_value: number;
    service_value: number;
}

export interface OrderService {
    createOrder(input: CreateOrderInput): Promise<Order>;
    approveBudget(input: ApproveBudgetInput): Promise<void>;
    findOrderById(id: bigint): Promise<Order | null>;
    listAllOrders(): Promise<Order[]>;
}