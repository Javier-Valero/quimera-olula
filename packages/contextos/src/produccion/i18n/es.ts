/**
 * Textos del contexto Producción (namespace `produccion`). Referencia: español.
 * Una rama por módulo; las plantillas llevan `{{dato}}`.
 */
export const es = {
    comun: {
        esObligatorio: "{{campo}} es obligatorio",
        admiteComoMaximo: "{{campo}} admite como máximo {{maximo}} caracteres",
        haDeSerUnNumero: "{{campo}} ha de ser un número",
        noPuedeSerMenorQue: "{{campo}} no puede ser menor que {{minimo}}",
        si: "Sí",
        no: "No",
        crear: "Crear",
        borrar: "Borrar",
        seguroBorrar: "¿Está seguro de que desea borrarlo?",
    },
} as const;
