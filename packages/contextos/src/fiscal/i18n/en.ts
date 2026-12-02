import type { Traduccion } from "@olula/lib/i18n/i18n.ts";
import type { es } from "./es.ts";

export const en: Traduccion<typeof es> = {
    comun: {
        codigo: "Code",
        descripcion: "Description",
        nuevo: "New",
        crear: "Create",
        borrar: "Delete",
        nuevoNombre: "New: {{nombre}}",
        borrarNombre: "Delete {{nombre}}",
        confirmaBorrar: "Confirm deleting {{nombre}} {{id}}? {{aviso}}",
        noSePuedeBorrarSiEstaEnUso: "It cannot be deleted if it is in use.",
        noTienesPermisoParaVer: "You do not have permission to see {{titulo}}.",
        errorAlCrear: "Error creating {{nombre}}",
        errorAlGuardar: "Error saving {{nombre}}",
        errorAlBorrar: "Error deleting {{nombre}}",
        avisoBorradoCodigoDescripcion: "It cannot be deleted if any business VAT accounting group uses it.",
    },
    causa_exencion_iva: {
        titulo: "Veri*Factu VAT exemption causes",
        nombre: "exemption cause",
    },
    regimen_iva_verifactu: {
        titulo: "Veri*Factu VAT regimes",
        nombre: "VAT regime",
    },
};
