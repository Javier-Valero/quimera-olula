import { Criteria, ProcesarContexto } from "@olula/lib/diseño.ts";
import {
    accionesListaActivaEntidades,
    ProcesarListaActivaEntidades,
} from "@olula/lib/ListaActivaEntidades.js";
import { TareaCosido } from "../diseño.ts";
import { mensajeTareasTerminadas, validarSeleccionAlbaran } from "../dominio.ts";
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

/** Quita de la selección las filas que ya no están en la lista. */
const depurarSeleccion = (ctx: ContextoMaestroRecepcionCosido): ContextoMaestroRecepcionCosido => {
    const ids = new Set(ctx.tareas.lista.map((t) => t.id));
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

/** De momento solo valida la selección; la generación del albarán está pendiente. */
export const generarAlbaran: ProcesarMaestro = async (contexto) => {
    const resultado = validarSeleccionAlbaran(contexto.seleccionadas, contexto.tareas.lista);
    return {
        ...contexto,
        aviso: resultado.valido
            ? {
                  variante: "info",
                  texto: `Selección correcta: ${resultado.unidades} unidades del cosedor ${resultado.cosedor}. La generación del albarán aún no está implementada.`,
              }
            : { variante: "error", texto: resultado.error },
    };
};
