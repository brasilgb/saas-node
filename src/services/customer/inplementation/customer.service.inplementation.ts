import { Customer } from "../../../entities/customers";
import { CustomerRepository } from "../../../repositors/customer/customer.repository";

export class CustomerServiceImplementation implements CustomerRepository {
    async save(customer: Customer): Promise<void> {
        // Omitimos o 'id' porque ele é gerado automaticamente pelo banco de dados
        const { customerData } = customer.;
        await prisma.customer.create({
            data: customerData,
        });
    }

    async list(): Promise<Customer[]> {
        const customersFromDb = await prisma.customer.findMany();
        return customersFromDb.map(Customer.with);
    }

    async update(customer: Customer): Promise<void> {
        await prisma.customer.update({
            where: {
                id: customer.id,
            },
            data: customer.props_data,
        });
    }

    async find(id: bigint): Promise<Customer | null> {
        const customerFromDb = await prisma.customer.findUnique({
            where: {
                id,
            },
        });

        if (!customerFromDb) {
            return null;
        }

        return Customer.with(customerFromDb);
    }

    async delete(id: bigint): Promise<void> {
        await prisma.customer.delete({
            where: {
                id,
            },
        });
    }
}