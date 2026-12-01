import { Maquina } from "@olula/lib/diseño.ts";
import {
    ContextoMaestroRecepcionCosido,
    EstadoMaestroRecepcionCosido,
} from "./diseño.ts";
import * as maestro from "./maestro.ts";

export const getMaquina: () => Maquina<
    EstadoMaestroRecepcionCosido,
    ContextoMaestroRecepcionCosido
> = () => ({
    INICIAL: {
        recarga_solicitada: maestro.recargarTareas,
        criteria_cambiado: [maestro.Tareas.filtrar, maestro.limpiarAviso, maestro.recargarTareas],
        siguiente_pagina: [maestro.Tareas.filtrar, maestro.ampliarTareas],
        seleccionadas_cambiadas: maestro.cambiarSeleccion,
        recepcion_solicitada: [maestro.recibirCosido, maestro.recargarTareas],
        generacion_albaran_solicitada: maestro.prepararAlbaranes,
    },
    CONFIRMANDO_ALBARANES: {
        // De momento aceptar no genera nada: las dos opciones vuelven a la lista.
        generacion_albaran_confirmada: maestro.cerrarResumenAlbaranes,
        generacion_albaran_cancelada: maestro.cerrarResumenAlbaranes,
    },
});
