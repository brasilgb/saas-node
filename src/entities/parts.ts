export type PartProps = {
    id: bigint;
    tenant_id?: bigint | null;
    part_number: string;
    name: string;
    description?: string | null;
    manufacturer?: string | null;
    model_compatibility?: string | null;
    cost_price: number;
    sale_price: number;
    quantity: number;
    minimum_stock_level: number;
    location?: string | null;
    status: boolean;
    created_at: Date;
    updated_at: Date;
}

export class Part {
    private constructor(readonly props: PartProps) { }

    public static create(
        part_number: string,
        name: string,
        sale_price: number,
        options?: {
            tenant_id?: bigint;
            cost_price?: number;
            quantity?: number;
        }
    ) {
        return new Part({
            id: 0n, // ID será gerado pelo DB
            part_number,
            name,
            sale_price: sale_price,
            tenant_id: options?.tenant_id ?? null,
            cost_price: options?.cost_price ?? 0,
            quantity: options?.quantity ?? 0,
            minimum_stock_level: 0,
            status: true,
            created_at: new Date(),
            updated_at: new Date(),
            description: null,
            manufacturer: null,
            model_compatibility: null,
            location: null,
        });
    }

    public static with(props: PartProps) {
        return new Part(props);
    }

    public get id() {
        return this.props.id;
    }

    public get name() {
        return this.props.name;
    }

    public get quantity() {
        return this.props.quantity;
    }

    public get sale_price() {
        return this.props.sale_price;
    }

    public get props_data() {
        return this.props;
    }

    // Adiciona itens ao estoque
    public addStock(amount: number) {
        if (amount <= 0) {
            throw new Error("A quantidade para adicionar ao estoque deve ser positiva.");
        }
        this.props.quantity += amount;
        this.props.updated_at = new Date();
    }

    // Remove itens do estoque
    public removeStock(amount: number) {
        if (this.props.quantity < amount) {
            throw new Error("Estoque insuficiente para a baixa.");
        }
        this.props.quantity -= amount;
        this.props.updated_at = new Date();
    }
}