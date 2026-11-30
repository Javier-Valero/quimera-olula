import { EstadoEtiqueta } from "#/comun/diseño.ts";
import { Lote } from "#/almacen/lote/diseño.ts";
import { opcionesLote } from "#/almacen/lote/dominio.ts";
import { MetaModelo } from "@olula/lib/dominio.ts";
import { articuloDeLineaValido, getTipoArticulo } from "../comun/dominio.ts";
import {
    Albaran,
    LineaAlbaran,
    ModeloLineaAlbaran,
    NuevaLineaAlbaran,
} from "./diseño.ts";

export const albaranFacturado = (albaran: Albaran): boolean => albaran.facturaId !== null;

export const descripcionEstadoFactura = (albaran: Albaran): string =>
    albaranFacturado(albaran) ? "Facturado" : "Pendiente de facturar";

export const etiquetaLinea = (linea: LineaAlbaran): string =>
    linea.referencia ? `${linea.referencia}: ${linea.descripcion}` : linea.descripcion;

export const lineaDePedido = (linea: LineaAlbaran): boolean => linea.pedidoId !== null;

export const modeloLineaAlbaran = (linea: LineaAlbaran): ModeloLineaAlbaran => ({
    ...linea,
    tipoArticulo: getTipoArticulo(linea),
});

export const metaLineaAlbaran: MetaModelo<ModeloLineaAlbaran> = {
    campos: {
        descripcion: { requerido: true },
        cantidad: { requerido: true, tipo: "decimal", decimales: 2 },
        pvpUnitario: { requerido: true, tipo: "moneda", decimales: 2 },
        dtoPorcentual: { tipo: "decimal", decimales: 2 },
        dtoLineal: { tipo: "moneda", decimales: 2 },
        tipoIrpf: { tipo: "decimal", decimales: 2 },
        pvpSinDto: { tipo: "moneda", bloqueado: true },
        pvpTotal: { tipo: "moneda", bloqueado: true },
        tipoIva: { tipo: "decimal", bloqueado: true },
        tipoRecargo: { tipo: "decimal", bloqueado: true },
    },
    validacion: articuloDeLineaValido,
};

export const metaNuevaLineaAlbaran: MetaModelo<NuevaLineaAlbaran> = {
    campos: {
        referencia: { tipo: "texto" },
        descripcion: { tipo: "texto" },
        cantidad: { requerido: true, tipo: "decimal", decimales: 2 },
        pvpUnitario: { tipo: "moneda", decimales: 2 },
        dtoPorcentual: { tipo: "decimal", decimales: 2, positivo: true, maximo: 100 },
        dtoLineal: { tipo: "moneda", decimales: 2, positivo: true },
        tipoIrpf: { tipo: "decimal", decimales: 2, positivo: true, maximo: 100 },
        pvpTotal: { tipo: "moneda", bloqueado: true },
        tipoIva: { tipo: "decimal", decimales: 2, bloqueado: true },
        tipoRecargo: { tipo: "decimal", decimales: 2, bloqueado: true },
    },
    validacion: articuloDeLineaValido,
};

export const nuevaLineaAlbaranVacia = (): NuevaLineaAlbaran => ({
    tipoArticulo: "registrado",
    referencia: null,
    descripcion: "",
    descripcionArticulo: null,
    cantidad: 1,
    pvpUnitario: null,
    dtoPorcentual: 0,
    dtoLineal: 0,
    pvpTotal: 0,
    grupoIvaProductoId: null,
    ivaIncluido: false,
    tipoIva: 0,
    tipoRecargo: 0,
    tipoIrpf: 0,
});

/**
 * Campos cuyo cambio obliga a recalcular la línea en el servidor. El resto se
 * edita en local sin ida y vuelta.
 */
export const camposConCambiosServidor = [
    'referencia',
    'cantidad',
    'pvpUnitario',
    'dtoPorcentual',
    'dtoLineal',
    'tipoIrpf',
    'grupoIvaProductoId',
] as const satisfies readonly (keyof NuevaLineaAlbaran)[];

export const etiquetaEstadoAlbaran = (albaran: Albaran): EstadoEtiqueta =>
    albaranFacturado(albaran)
        ? { texto: "Facturado", tono: "completado" }
        : { texto: "Pendiente", tono: "pendiente" };

/** Formulario «Añadir lote» de una línea por lotes (como se teclea). */
export interface FormLoteLinea {
    loteId: string;
    /** `true` si el lote ya existe (elegido de la lista); si no, se da de alta al añadirlo. */
    loteRegistrado: boolean;
    cantidad: string;
    /** Solo para un lote nuevo. "AAAA-MM-DD" o vacía. */
    caducidad: string;
    /** Solo para un lote nuevo y con almacén y fecha disponible (lascunas). */
    fechaDisponible: string;
}

export const formLoteLineaVacio = (): FormLoteLinea => ({
    loteId: "", loteRegistrado: false, cantidad: "", caducidad: "", fechaDisponible: "",
});

/** «1.234,5», «12,5» o «12.5» a número (`NaN` si no lo es). */
const numeroTecleado = (texto: string): number => {
    const t = texto.trim();
    if (t === "") return NaN;
    return Number(t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t);
};

/** El lote que se añade a la línea, o el motivo por el que no vale. */
export const movimientoLoteDesdeForm = (form: FormLoteLinea): {
    loteId: string; cantidad: number; caducidad: string; fechaDisponible: string;
} | string => {
    if (!form.loteId.trim()) return "Indique el lote";
    const cantidad = numeroTecleado(form.cantidad);
    if (Number.isNaN(cantidad) || cantidad <= 0) return "La cantidad debe ser mayor que 0";
    // De un lote que ya existe no se cambia nada: sus fechas no se mandan.
    return {
        loteId: form.loteId.trim(),
        cantidad,
        caducidad: form.loteRegistrado ? "" : form.caducidad,
        fechaDisponible: form.loteRegistrado ? "" : form.fechaDisponible,
    };
};

/** Valor de la opción «Nuevo lote…» del desplegable de lotes. */
export const OPCION_LOTE_NUEVO = "__nuevo__";

/** Los lotes que ya existen del artículo y, al final, «Nuevo lote…» (lo normal al recibir). */
export const opcionesLoteLinea = (lotes: Pick<Lote, "id" | "caducidad" | "enAlmacen">[]) => [
    ...opcionesLote(lotes),
    { valor: OPCION_LOTE_NUEVO, descripcion: "Nuevo lote…" },
];

/** Lo que se elige en el desplegable: un lote que existe (con su caducidad) o uno nuevo. */
export const eleccionLote = (
    valor: string,
    lotes: Pick<Lote, "id" | "caducidad">[]
): Pick<FormLoteLinea, "loteId" | "loteRegistrado" | "caducidad" | "fechaDisponible"> => {
    const lote = lotes.find((l) => l.id === valor);
    return lote
        ? { loteId: lote.id, loteRegistrado: true, caducidad: lote.caducidad, fechaDisponible: "" }
        : { loteId: "", loteRegistrado: false, caducidad: "", fechaDisponible: "" };
};
