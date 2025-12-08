import { Customer } from "../../entities/customers";

export type CreateCustomerInput = {
    customer_number: number;
    name: string;
    tenant_id?: bigint;
    cpf?: string;
    birth?: Date;
    email?: string;
    phone?: string;
    // ... outros campos opcionais
}

export type UpdateCustomerInput = {
    id: bigint;
    // Todos os campos abaixo são opcionais para a atualização
    customer_number?: number;
    name?: string;
    cpf?: string;
    birth?: Date;
    email?: string;
    phone?: string;
    // ... outros campos que podem ser atualizados
}

export interface CustomerService {
    createCustomer(input: CreateCustomerInput): Promise<Customer>;
    updateCustomer(input: UpdateCustomerInput): Promise<Customer>;
    findCustomerById(id: bigint): Promise<Customer | null>;
    listAllCustomers(): Promise<Customer[]>;
    deleteCustomer(id: bigint): Promise<void>;
}