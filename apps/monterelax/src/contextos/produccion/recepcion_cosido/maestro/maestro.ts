import { Criteria, ProcesarContexto } from "@olula/lib/diseño.ts";
import {
    accionesListaActivaEntidades,
    ProcesarListaActivaEntidades,
} from "@olula/lib/ListaActivaEntidades.js";
import { TareaCosido } from "../diseño.ts";
import {
    mensajeTareasTerminadas,
    puedeAlbaranarse,
    validarSeleccionAlbaran,
} from "../dominio.ts";
import { getTareasCosido, patchRecibirCosido } from "../infraestructura.ts";
import {
    ContextoMaestroRecepcionCosido,
    EstadoMaestroRecepcionCosido,
} from "./diseño.ts";

type ProcesarMaestro = ProcesarContexto<
    EstadoMaestroRecepcionCosido,
    ContextoMaestroRecepcionCosido
>;

const conTareas =
    (fn: ProcesarListaActivaEntidades<TareaCosido>) =>
    (ctx: ContextoMaestroRecepcionCosido) => ({ ...ctx, tareas: fn(ctx.tareas) });

export const Tareas = accionesListaActivaEntidades(conTareas);

/** Quita de la selección las filas que ya no están en la lista o ya están albaranadas. */
const depurarSeleccion = (ctx: ContextoMaestroRecepcionCosido): ContextoMaestroRecepcionCosido => {
    const ids = new Set(ctx.tareas.lista.filter(puedeAlbaranarse).map((t) => t.id));
    return { ...ctx, seleccionadas: ctx.seleccionadas.filter((id) => ids.has(id)) };
};

export const recargarTareas: ProcesarMaestro = async (contexto) => {
    const resultado = await getTareasCosido(contexto.tareas.criteria);
    return depurarSeleccion(
        (await Tareas.recargar(contexto, resultado)) as ContextoMaestroRecepcionCosido
    );
};

export const ampliarTareas: ProcesarMaestro = async (contexto, payload) => {
    const resultado = await getTareasCosido(payload as Criteria);
    return Tareas.ampliar(contexto, resultado);
};

export const limpiarAviso: ProcesarMaestro = async (contexto) => ({ ...contexto, aviso: null });

export const cambiarSeleccion: ProcesarMaestro = async (contexto, payload) => ({
    ...contexto,
    seleccionadas: payload as string[],
    aviso: null,
});

export const recibirCosido: ProcesarMaestro = async (contexto, payload) => {
    const unidadId = payload as string;
    await patchRecibirCosido(unidadId);
    return { ...contexto, aviso: { variante: "info", texto: mensajeTareasTerminadas(unidadId) } };
};

/** Agrupa la selección en los albaranes que se generarían y abre el resumen. */
export const prepararAlbaranes: ProcesarMaestro = async (contexto) => {
    const resultado = validarSeleccionAlbaran(contexto.seleccionadas, contexto.tareas.lista);
    if (!resultado.valido) {
        return { ...contexto, aviso: { variante: "error", texto: resultado.error } };
    }
    return {
        ...contexto,
        estado: "CONFIRMANDO_ALBARANES",
        aviso: null,
        albaranesPrevistos: resultado.albaranes,
    };
};

/** Todavía no se genera nada: aceptar y cancelar solo cierran el resumen. */
export const cerrarResumenAlbaranes: ProcesarMaestro = async (contexto) => ({
    ...contexto,
    estado: "INICIAL",
    albaranesPrevistos: [],
});
