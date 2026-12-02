import type { Traduccion } from "@olula/lib/i18n/i18n.ts";
import type { es } from "./es.ts";

export const en: Traduccion<typeof es> = {
    vista: {
        vista: "View",
        sinVista: "No view",
        guardar: "Save",
        guardarComo: "Save as",
        borrarVista: "Delete view",
        guardarVista: "Save view",
        nombre: "Name",
        cancelar: "Cancel",
        borrar: "Delete",
        copia: "{{nombre}} (copy)",
        seguroBorrar: "Delete the view \"{{nombre}}\"?",
        errorAlGuardar: "Error saving the view",
        errorAlBorrar: "Error deleting the view",
    },
};
