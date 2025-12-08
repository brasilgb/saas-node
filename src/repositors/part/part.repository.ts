import { Part } from "../../entities/parts";

export interface PartRepository {
    save(part: Part): Promise<void>;
    list(): Promise<Part[]>;
    update(part: Part): Promise<void>;
    // O método find deve retornar Part ou null, pois a peça pode não existir.
    // O ID é bigint para o modelo Part.
    find(id: bigint): Promise<Part | null>;
}