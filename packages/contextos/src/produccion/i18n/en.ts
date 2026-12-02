import type { Traduccion } from "@olula/lib/i18n/i18n.ts";
import type { es } from "./es.ts";

export const en: Traduccion<typeof es> = {
    comun: {
        esObligatorio: "{{campo}} is required",
        admiteComoMaximo: "{{campo}} allows at most {{maximo}} characters",
        haDeSerUnNumero: "{{campo}} must be a number",
        noPuedeSerMenorQue: "{{campo}} cannot be less than {{minimo}}",
        si: "Yes",
        no: "No",
        crear: "Create",
        borrar: "Delete",
        seguroBorrar: "Are you sure you want to delete it?",
    },
};
