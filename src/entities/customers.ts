export type CustomerProps = {
    id: bigint;
    tenant_id: number;
    customer_number: number;
    name: string;
    cpf: string;
    birth: Date;
    email: string;
    zip_code: string;
    state: string;
    city: string;
    district: string;
    street: string;
    complement: string;
    number: number;
    phone: string;
    contactname: string;
    whatsapp: string;
    contactphone: string;
    observations: string;
    created_at: Date;
    updated_at: Date;
}

export class Customer {
    private constructor(readonly props: CustomerProps) { }

    public static create(
        id: bigint,
        tenant_id: number,
        customer_number: number,
        name: string,
        phone: string,
        email: string,
        cpf: string,
        birth: Date,
        zip_code: string,
        state: string,
        city: string,
        district: string,
        street: string,
        complement: string,
        number: number,
        contactname: string,
        whatsapp: string,
        contactphone: string,
        observations: string,
    ) {
        return new Customer({
            id: 0n,
            customer_number,
            name,
            tenant_id,
            phone,
            email,
            cpf,
            birth,
            zip_code,
            state,
            city,
            district,
            street,
            complement,
            number,
            contactname,
            whatsapp,
            contactphone,
            observations,
            created_at: new Date(),
            updated_at: new Date(),
        });
    }

    public static with(props: CustomerProps) {
        return new Customer(props);
    }

    public get id() {
        return this.props.id;
    }
    
    public get tenant_id() {
        return this.props.tenant_id;
    }

    public get customer_number() {
        return this.props.customer_number;
    }

    public get name() {
        return this.props.name;
    }

    public get cpf() {
        return this.props.cpf;
    }

    public get birth() {
        return this.props.birth;
    }

    public get email() {
        return this.props.email;
    }

    public get zip_code() {
        return this.props.zip_code;
    }

    public get state() {
        return this.props.state;
    }

    public get city() {
        return this.props.city;
    }

    public get district() {
        return this.props.district;
    }

    public get street() {
        return this.props.street;
    }

    public get complement() {
        return this.props.complement;
    }

    public get number() {
        return this.props.number;
    }

    public get phone() {
        return this.props.phone;
    }

    public get contactname() {
        return this.props.contactname;
    }

    public get whatsapp() {
        return this.props.whatsapp;
    }

    public get contactphone() {
        return this.props.contactphone;
    }

    public get observations() {
        return this.props.observations;
    }

    public get created_at() {
        return this.props.created_at;
    }
    
    public get updated_at() {
        return this.props.updated_at;
    }

}