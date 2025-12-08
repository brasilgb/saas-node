export type OrderProps = {
    id: bigint;
    tenant_id?: bigint | null;
    customer_id?: bigint | null;
    equipment_id?: bigint | null;
    order_number: number;
    model?: string | null;
    password?: string | null;
    defect: string;
    state_conservation?: string | null;
    accessories?: string | null;
    budget_description?: string | null;
    budget_value: number;
    service_status?: number | null;
    delivery_forecast?: Date | null;
    observations?: string | null;
    services_performed?: string | null;
    parts?: string | null;
    parts_value: number;
    service_value: number;
    service_cost: number;
    delivery_date?: Date | null;
    responsible_technician?: string | null;
    feedback?: boolean | null;
    created_at: Date;
    updated_at: Date;
}

export class Order {
    private constructor(readonly props: OrderProps) { }

    // Método para criar uma nova Ordem de Serviço
    public static create(
        order_number: number,
        defect: string,
        options?: {
            tenant_id?: bigint;
            customer_id?: bigint;
            equipment_id?: bigint;
            model?: string;
            password?: string;
            state_conservation?: string;
            accessories?: string;
        }
    ) {
        return new Order({
            // O ID será gerado pelo banco de dados (autoincrement)
            // Para o método 'create', podemos usar um valor temporário como 0n
            id: 0n,
            order_number,
            defect,
            tenant_id: options?.tenant_id ?? null,
            customer_id: options?.customer_id ?? null,
            equipment_id: options?.equipment_id ?? null,
            model: options?.model ?? null,
            password: options?.password ?? null,
            state_conservation: options?.state_conservation ?? null,
            accessories: options?.accessories ?? null,
            budget_value: 0,
            parts_value: 0,
            service_value: 0,
            service_cost: 0,
            service_status: 1, // Ex: 1 = Aberto
            created_at: new Date(),
            updated_at: new Date(),
            budget_description: null,
            delivery_forecast: null,
            observations: null,
            services_performed: null,
            parts: null,
            delivery_date: null,
            responsible_technician: null,
            feedback: null,
        });
    }

    // Método para reconstruir uma Ordem a partir do banco de dados
    public static with(props: OrderProps) {
        return new Order(props);
    }

    public get id() {
        return this.props.id;
    }

    public get order_number() {
        return this.props.order_number;
    }

    public get defect() {
        return this.props.defect;
    }

    public get customer_id() {
        return this.props.customer_id;
    }

    public get service_status() {
        return this.props.service_status;
    }

    public get props_data() {
        return this.props;
    }

    // Exemplo de método de negócio: Aprovar orçamento
    public approveBudget(budget_value: number, parts_value: number, service_value: number) {
        if (budget_value <= 0) {
            throw new Error("O valor do orçamento deve ser positivo.");
        }
        this.props.budget_value = budget_value;
        this.props.parts_value = parts_value;
        this.props.service_value = service_value;
        this.props.service_status = 2; // Ex: 2 = Orçamento Aprovado
        this.props.updated_at = new Date();
    }

    // Exemplo de método de negócio: Finalizar serviço
    public completeService(services_performed: string) {
        this.props.services_performed = services_performed;
        this.props.service_status = 5; // Ex: 5 = Finalizado
        this.props.delivery_date = new Date();
        this.props.updated_at = new Date();
    }
}