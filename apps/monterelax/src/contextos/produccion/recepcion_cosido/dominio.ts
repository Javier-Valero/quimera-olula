import { ClausulaFiltro, Criteria } from "@olula/lib/diseño.ts";
import { TareaCosido } from "./diseño.ts";

/** Filas por página (el listado pide más al hacer scroll). */
export const LIMITE_TAREAS_COSIDO = 100;

/** "2024-01-15" -> "15/01/2024". Vacío si no hay fecha. No usa Date para evitar desfases de zona horaria. */
export const formatearFecha = (fecha: string | null): string => {
    if (!fecha) return "";
    const [anio, mes, dia] = fecha.slice(0, 10).split("-");
    if (!anio || !mes || !dia) return fecha;
    return `${dia}/${mes}/${anio}`;
};

/** La pantalla abre con las unidades pendientes de recibir. */
export const filtroRecepcionCosidoInicial: ClausulaFiltro[] = [["estado", "=", "pendiente"]];

const esClausula = (f: unknown): f is ClausulaFiltro =>
    Array.isArray(f) && typeof f[0] === "string";

/**
 * Una unidad albaranada ya está recibida: si se filtra por albaranado = sí,
 * el estado se fuerza a "recibida" (sustituye al que hubiera, incluido "Todas").
 */
export const ajustarCriteriaRecepcionCosido = (criteria: Criteria): Criteria => {
    const { filtro } = criteria;
    if (!Array.isArray(filtro) || !filtro.every(esClausula)) return criteria;
    const clausulas = filtro as ClausulaFiltro[];
    const albaranado = clausulas.some(
        ([campo, , valor]) => campo === "albaranado" && String(valor) === "true"
    );
    if (!albaranado) return criteria;
    return {
        ...criteria,
        filtro: [
            ...clausulas.filter(([campo]) => campo !== "estado"),
            ["estado", "=", "recibida"],
        ],
    };
};

/** Sin orden explícito: el servidor ordena por fecha de salida y unidad. */
export const criteriaRecepcionCosidoInicial: Criteria = {
    filtro: filtroRecepcionCosidoInicial,
    orden: [],
    paginacion: { pagina: 1, limite: LIMITE_TAREAS_COSIDO },
};

export const idFilaTareaCosido = (unidadId: string, cosedorId: string): string =>
    `${unidadId}-${cosedorId}`;

export type ResultadoValidacionAlbaran =
    | { valido: true; cosedorId: string; cosedor: string; unidades: number }
    | { valido: false; error: string };

/**
 * Comprueba la selección antes de generar el albarán de cosido: que haya filas
 * seleccionadas y que todas sean del mismo cosedor.
 */
export const validarSeleccionAlbaran = (
    seleccionadas: string[],
    tareas: TareaCosido[]
): ResultadoValidacionAlbaran => {
    const elegidas = tareas.filter((t) => seleccionadas.includes(t.id));
    if (elegidas.length === 0) {
        return { valido: false, error: "No hay unidades seleccionadas" };
    }
    const cosedores = [...new Set(elegidas.map((t) => t.cosedor))];
    if (new Set(elegidas.map((t) => t.cosedorId)).size > 1) {
        return {
            valido: false,
            error: `Las unidades seleccionadas deben ser del mismo cosedor (hay ${cosedores.length}: ${cosedores.join(", ")})`,
        };
    }
    return {
        valido: true,
        cosedorId: elegidas[0].cosedorId,
        cosedor: elegidas[0].cosedor,
        unidades: new Set(elegidas.map((t) => t.unidadId)).size,
    };
};

const isoLocal = (d: Date): string =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const desplazarDias = (d: Date, dias: number) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias);

/**
 * Rango [desde, hasta] ("YYYY-MM-DD") de un atajo de QDateInterval ("@esta-semana"…).
 * El servidor no interpreta los atajos, así que se resuelven aquí. Semanas de lunes a domingo.
 */
export const rangoAtajoFecha = (atajo: string, hoy: Date = new Date()): [string, string] | null => {
    const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const dia = (n: number): [string, string] => {
        const d = isoLocal(desplazarDias(base, n));
        return [d, d];
    };
    const semana = (n: number): [string, string] => {
        const lunes = desplazarDias(base, -((base.getDay() + 6) % 7) + 7 * n);
        return [isoLocal(lunes), isoLocal(desplazarDias(lunes, 6))];
    };
    const mes = (n: number): [string, string] => [
        isoLocal(new Date(base.getFullYear(), base.getMonth() + n, 1)),
        isoLocal(new Date(base.getFullYear(), base.getMonth() + n + 1, 0)),
    ];
    const anyo = (n: number): [string, string] => [
        `${base.getFullYear() + n}-01-01`,
        `${base.getFullYear() + n}-12-31`,
    ];
    const rangos: Record<string, () => [string, string]> = {
        "@hoy": () => dia(0),
        "@ayer": () => dia(-1),
        "@mañana": () => dia(1),
        "@esta-semana": () => semana(0),
        "@semana-anterior": () => semana(-1),
        "@semana-siguiente": () => semana(1),
        "@este-mes": () => mes(0),
        "@mes-anterior": () => mes(-1),
        "@mes-siguiente": () => mes(1),
        "@este-año": () => anyo(0),
        "@año-anterior": () => anyo(-1),
        "@año-siguiente": () => anyo(1),
    };
    return rangos[atajo]?.() ?? null;
};

export const puedeRecibirse = (t: TareaCosido): boolean => t.estado === "pendiente";

export const mensajeTareasTerminadas = (id: string): string =>
    `Tareas de unidad ${id} terminadas correctamente`;
