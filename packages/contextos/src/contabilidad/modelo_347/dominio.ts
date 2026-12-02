import { ejercicioActual } from "#/contabilidad/asiento/dominio.ts";
import {
    ClaveModelo347,
    EstadoEnvioModelo347,
    Modelo347,
    NuevoModelo347,
    RegistroModelo347,
    ResultadoCalculoModelo347,
    ResultadoEmailsModelo347,
    ResultadoEnvioModelo347,
} from "./diseño.ts";
import { tContabilidad } from "../i18n/index.ts";

/** Regla de permisos de los comandos y consultas `contabilidad.modelo_347.*`. */
export const REGLA_MODELO_347 = "contabilidad.modelo_347";

export const ESTADO_SIN_ENVIO: EstadoEnvioModelo347 = " ";
export const ESTADO_POR_ENVIAR: EstadoEnvioModelo347 = "Por enviar";
export const ESTADO_ENVIADO: EstadoEnvioModelo347 = "Enviado";

export const modelo347Vacio = (): Modelo347 => ({
    id: "",
    anio: 0,
    ejercicioId: "",
    nif: "",
    nombre: "",
    telefono: "",
    contacto: "",
    justificante: "",
    complementaria: false,
    sustitutiva: false,
    justificanteAnterior: "",
    origen: "Facturación",
    serieId: "",
    importeMinimo: 3000,
    importeMinimoCobros: 300.51,
    importeMinimoEfectivo: 6000,
    totalEntidades: 0,
    importeTotal: 0,
    totalInmuebles: 0,
    totalArrendamiento: 0,
});

export const nuevoModelo347Inicial = (
    ejercicioId: string = ejercicioActual()
): NuevoModelo347 => ({
    ejercicioId,
    nif: "",
    nombre: "",
    telefono: "",
    contacto: "",
    justificante: "",
    origen: "Facturación",
    serieId: "",
});

export const etiquetaModelo347 = (modelo: Modelo347): string =>
    tContabilidad("modelo_347.etiqueta", { anio: modelo.anio, nombre: modelo.nombre });

export const opcionesOrigen = [
    { valor: "Facturación", get descripcion() { return tContabilidad("modelo_347.facturacion"); } },
    { valor: "Contabilidad", get descripcion() { return tContabilidad("modelo_347.contabilidad"); } },
];

const DESCRIPCION_CLAVE: Record<ClaveModelo347, () => string> = {
    A: () => tContabilidad("modelo_347.claveA"),
    B: () => tContabilidad("modelo_347.claveB"),
    C: () => tContabilidad("modelo_347.claveC"),
    D: () => tContabilidad("modelo_347.claveD"),
    E: () => tContabilidad("modelo_347.claveE"),
    F: () => tContabilidad("modelo_347.claveF"),
    G: () => tContabilidad("modelo_347.claveG"),
};

export const descripcionClave = (clave: ClaveModelo347): string =>
    DESCRIPCION_CLAVE[clave]?.() ?? clave;

export const opcionesClave = (Object.keys(DESCRIPCION_CLAVE) as ClaveModelo347[]).map((clave) => ({
    valor: clave,
    get descripcion() { return `${clave} - ${descripcionClave(clave)}`; },
}));

export const opcionesEstadoEnvio = [
    { valor: ESTADO_SIN_ENVIO, get descripcion() { return tContabilidad("modelo_347.sinEstado"); } },
    { valor: ESTADO_POR_ENVIAR, get descripcion() { return tContabilidad("modelo_347.porEnviar"); } },
    { valor: ESTADO_ENVIADO, get descripcion() { return tContabilidad("modelo_347.enviado"); } },
];

export const textoEstadoEnvio = (estado: EstadoEnvioModelo347): string =>
    opcionesEstadoEnvio.find((o) => o.valor === estado)?.descripcion ?? estado;

/** Los registros a los que «Enviar emails» mandaría el correo. */
export const registrosPorEnviar = (registros: RegistroModelo347[]): RegistroModelo347[] =>
    registros.filter((r) => r.estadoEnvio === ESTADO_POR_ENVIAR && r.emailsEnvio.trim() !== "");

const CAMPOS_EDITABLES: (keyof Modelo347)[] = [
    "nif", "nombre", "telefono", "contacto", "justificante", "complementaria",
    "sustitutiva", "justificanteAnterior", "origen", "serieId", "importeMinimo",
    "importeMinimoCobros", "importeMinimoEfectivo",
];

/** Los campos de la cabecera que han cambiado, para el PATCH. */
export const cambiosModelo347 = (
    previo: Modelo347,
    actual: Modelo347
): Partial<Modelo347> =>
    Object.fromEntries(
        CAMPOS_EDITABLES.filter((c) => previo[c] !== actual[c]).map((c) => [c, actual[c]])
    ) as Partial<Modelo347>;

/** Una declaración complementaria o sustitutiva necesita el justificante anterior. */
export const validarModelo347 = (modelo: Modelo347): string | true =>
    (modelo.complementaria || modelo.sustitutiva) && !modelo.justificanteAnterior.trim()
        ? tContabilidad("modelo_347.faltaJustificanteAnterior")
        : true;

export const textoResultadoCalculo = (r: ResultadoCalculoModelo347): string =>
    [tContabilidad("modelo_347.resultadoCalculo", { registros: r.registros }), ...r.avisos].join("\n");

export const textoResultadoEmails = (r: ResultadoEmailsModelo347): string =>
    tContabilidad("modelo_347.resultadoEmails", { conEmail: r.conEmail, sinEmail: r.sinEmail });

export const textoResultadoEnvio = (r: ResultadoEnvioModelo347): string =>
    [tContabilidad("modelo_347.resultadoEnvio", { enviados: r.enviados }), ...r.errores].join("\n");

export const nombreFicheroModelo347 = (modelo: Modelo347): string =>
    `347_${modelo.anio}_${modelo.nif}.txt`;
