import { listaActivaEntidadesInicial, ListaActivaEntidades } from "@olula/lib/ListaActivaEntidades.js";
import { TareaCosido } from "../diseño.ts";
import { criteriaRecepcionCosidoInicial } from "../dominio.ts";

export type EstadoMaestroRecepcionCosido = "INICIAL";

export type AvisoRecepcionCosido = { variante: "info" | "error"; texto: string } | null;

export type ContextoMaestroRecepcionCosido = {
    estado: EstadoMaestroRecepcionCosido;
    tareas: ListaActivaEntidades<TareaCosido>;
    /** Ids de fila (unidad + cosedor) marcados para el albarán. */
    seleccionadas: string[];
    aviso: AvisoRecepcionCosido;
};

export const contextoInicialRecepcionCosido: ContextoMaestroRecepcionCosido = {
    estado: "INICIAL",
    tareas: listaActivaEntidadesInicial<TareaCosido>(undefined, criteriaRecepcionCosidoInicial),
    seleccionadas: [],
    aviso: null,
};
