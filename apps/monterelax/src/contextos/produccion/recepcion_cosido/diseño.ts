import { Criteria, Entidad } from "@olula/lib/diseño.ts";

/**
 * Fila de la recepción de cosido: una unidad de producto y su cosedor.
 * Una unidad cosida por dos cosedores sale en dos filas, así que el `id` de la
 * fila es unidad + cosedor y el de la unidad va en `unidadId`.
 */
export interface TareaCosido extends Entidad {
    id: string;
    unidadId: string;
    modelo: string;
    telaId: string;
    cosedorId: string;
    cosedor: string;
    /** Fecha de salida real del pedido de cliente, ISO "YYYY-MM-DD" o null. */
    fechaSalida: string | null;
    cosido: boolean;
    /** Fecha ISO "YYYY-MM-DD" o null si aún no está cosida/recibida. */
    fechaCosido: string | null;
    albaranado: boolean;
    /** Código del albarán de cosido asociado a la unidad, o null. */
    codigoAlbaran: string | null;
    estado: EstadoTareaCosido;
}

export type EstadoTareaCosido = "pendiente" | "recibida";

export interface Cosedor {
    id: string;
    nombre: string;
}

export type GetTareasCosido = (
    criteria: Criteria
) => Promise<{ datos: TareaCosido[]; total: number }>;
export type GetCosedores = (texto: string, id?: string) => Promise<Cosedor[]>;
export type PatchRecibirCosido = (id: string) => Promise<void>;
