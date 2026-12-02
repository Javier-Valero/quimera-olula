import type { Traduccion } from "@olula/lib/i18n/i18n.ts";
import type { es } from "./es.ts";

export const en: Traduccion<typeof es> = {
    comun: {
        guardar: "Save",
        activa: "Active",
        inactiva: "Inactive",
    },
    pasarela: {
        titulo: "Payment gateways",
        pasarCicloAhora: "Run the billing cycle now",
        sinPasarelas: "There are no gateways.",
        pasarCiclo: "Run the billing cycle",
        confirmarCiclo: "Runs now the same as the daily process: renewals, charges and status changes of all subscriptions.\nContinue?",
        pasarCicloCorto: "Run cycle",
        porDefecto: "Default",
        modo: "Mode",
        modoDeCredencial: "Mode: {{modo}} (from the credential)",
        credencial: "Credential",
        ninguna: "None",
        sinCredenciales: "There are no {{tipo}} credentials. Create one in",
        adminCredenciales: "Administration › Credentials",
        ultimaPrueba: "Last test:",
        correcta: "Passed",
        fallida: "Failed",
        probarConexion: "Test connection",
        sincronizarCatalogo: "Sync catalogue",
        guardado: "Saved.",
        sincronizado: "Catalogue synced: {{creados}} prices created.",
        resumenCiclo: "Subscriptions reviewed: {{revisadas}}. Changes: {{cambios}}. Errors: {{errores}}.",
        errGuardar: "Error saving the gateway",
        errProbar: "Error testing the connection",
        errSincronizar: "Error syncing the catalogue",
        errCiclo: "Error running the billing cycle",
    },
};
