import { Customer } from "../../entities/customers";

export interface CustomerRepository {
    save(product: Customer): Promise<void>;
    list(): Promise<Customer[]>;
    update(product: Customer): Promise<void>;
    find(id:string): Promise<Customer>
}