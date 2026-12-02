/**
 * Textos del contexto Fiscalidad (namespace `fiscal`). Referencia: español.
 * Una rama por módulo; las plantillas llevan `{{dato}}`.
 */
export const es = {
    comun: {
        codigo: "Código",
        descripcion: "Descripción",
        nuevo: "Nuevo",
        crear: "Crear",
        borrar: "Borrar",
        nuevoNombre: "Nuevo: {{nombre}}",
        borrarNombre: "Borrar {{nombre}}",
        confirmaBorrar: "¿Confirma borrar {{nombre}} {{id}}? {{aviso}}",
        noSePuedeBorrarSiEstaEnUso: "No se puede borrar si está en uso.",
        noTienesPermisoParaVer: "No tienes permiso para ver {{titulo}}.",
        errorAlCrear: "Error al crear {{nombre}}",
        errorAlGuardar: "Error al guardar {{nombre}}",
        errorAlBorrar: "Error al borrar {{nombre}}",
        avisoBorradoCodigoDescripcion: "No se puede borrar si lo usa algún grupo contable de IVA de negocio.",
    },
    causa_exencion_iva: {
        titulo: "Causas exención IVA Veri*Factu",
        nombre: "causa de exención",
    },
    regimen_iva_verifactu: {
        titulo: "Regímenes IVA Veri*Factu",
        nombre: "régimen de IVA",
    },
} as const;
