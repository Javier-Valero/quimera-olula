/**
 * Textos del contexto SaaS (namespace `saas`). Referencia: español.
 * Una rama por módulo; las plantillas llevan `{{dato}}`.
 */
export const es = {
    comun: {
        guardar: "Guardar",
        activa: "Activa",
        inactiva: "Inactiva",
    },
    pasarela: {
        titulo: "Pasarelas de cobro",
        pasarCicloAhora: "Pasar el ciclo de cobro ahora",
        sinPasarelas: "No hay pasarelas.",
        pasarCiclo: "Pasar el ciclo de cobro",
        confirmarCiclo: "Ejecuta ahora lo mismo que el proceso diario: renovaciones, cobros y cambios de estado de todas las suscripciones.\n¿Continuar?",
        pasarCicloCorto: "Pasar ciclo",
        porDefecto: "Por defecto",
        modo: "Modo",
        modoDeCredencial: "Modo: {{modo}} (de la credencial)",
        credencial: "Credencial",
        ninguna: "Ninguna",
        sinCredenciales: "No hay credenciales de {{tipo}}. Créela en",
        adminCredenciales: "Administración › Credenciales",
        ultimaPrueba: "Última prueba:",
        correcta: "Correcta",
        fallida: "Fallida",
        probarConexion: "Probar conexión",
        sincronizarCatalogo: "Sincronizar catálogo",
        guardado: "Guardado.",
        sincronizado: "Catálogo sincronizado: {{creados}} precios creados.",
        resumenCiclo: "Suscripciones revisadas: {{revisadas}}. Cambios: {{cambios}}. Errores: {{errores}}.",
        errGuardar: "Error al guardar la pasarela",
        errProbar: "Error al probar la conexión",
        errSincronizar: "Error al sincronizar el catálogo",
        errCiclo: "Error al pasar el ciclo de cobro",
    },
} as const;
