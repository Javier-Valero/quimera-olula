import { describe, expect, test } from "vitest";
import { TareaCosido } from "./diseño.ts";
import {
    filtroRecepcionCosidoInicial,
    rangoAtajoFecha,
    puedeRecibirse,
    formatearFecha,
    mensajeTareasTerminadas,
    validarSeleccionAlbaran,
    ajustarCriteriaRecepcionCosido,
    criteriaRecepcionCosidoInicial,
} from "./dominio.ts";

const tarea: TareaCosido = {
    id: "UP001-C1",
    unidadId: "UP001",
    modelo: "M1",
    telaId: "T9",
    cosedorId: "C1",
    cosedor: "Ana",
    fechaSalida: "2024-01-15",
    cosido: false,
    fechaCosido: null,
    albaranado: false,
    codigoAlbaran: null,
    estado: "pendiente",
};

describe("recepcion_cosido dominio", () => {
    test("formatearFecha", () => {
        expect(formatearFecha("2024-01-15")).toBe("15/01/2024");
        expect(formatearFecha(null)).toBe("");
    });
    test("textos", () => {
        expect(mensajeTareasTerminadas("UP001")).toBe(
            "Tareas de unidad UP001 terminadas correctamente"
        );
    });

    test("filtro por defecto: solo pendientes", () => {
        expect(filtroRecepcionCosidoInicial).toEqual([["estado", "=", "pendiente"]]);
    });
    test("atajos de fecha a rango", () => {
        // miércoles 18/11/2026
        const hoy = new Date(2026, 10, 18);
        expect(rangoAtajoFecha("@hoy", hoy)).toEqual(["2026-11-18", "2026-11-18"]);
        expect(rangoAtajoFecha("@ayer", hoy)).toEqual(["2026-11-17", "2026-11-17"]);
        expect(rangoAtajoFecha("@esta-semana", hoy)).toEqual(["2026-11-16", "2026-11-22"]);
        expect(rangoAtajoFecha("@semana-anterior", hoy)).toEqual(["2026-11-09", "2026-11-15"]);
        expect(rangoAtajoFecha("@este-mes", hoy)).toEqual(["2026-11-01", "2026-11-30"]);
        expect(rangoAtajoFecha("@mes-anterior", hoy)).toEqual(["2026-10-01", "2026-10-31"]);
        expect(rangoAtajoFecha("@este-año", hoy)).toEqual(["2026-01-01", "2026-12-31"]);
        expect(rangoAtajoFecha("@desconocido", hoy)).toBeNull();
    });
    test("atajo de semana en domingo", () => {
        expect(rangoAtajoFecha("@esta-semana", new Date(2026, 10, 22))).toEqual([
            "2026-11-16",
            "2026-11-22",
        ]);
    });
    test("derivados de fila", () => {
        expect(puedeRecibirse(tarea)).toBe(true);
        expect(puedeRecibirse({ ...tarea, estado: "recibida" })).toBe(false);
    });

    describe("ajustarCriteriaRecepcionCosido", () => {
        const con = (filtro: [string, string, string?][]) => ({
            ...criteriaRecepcionCosidoInicial,
            filtro,
        });

        test("albaranado = sí fuerza estado recibida", () => {
            expect(
                ajustarCriteriaRecepcionCosido(
                    con([["estado", "=", "pendiente"], ["albaranado", "=", "true"]])
                ).filtro
            ).toEqual([["albaranado", "=", "true"], ["estado", "=", "recibida"]]);
        });
        test("albaranado = sí sin estado (Todas) añade estado recibida", () => {
            expect(ajustarCriteriaRecepcionCosido(con([["albaranado", "=", "true"]])).filtro).toEqual([
                ["albaranado", "=", "true"],
                ["estado", "=", "recibida"],
            ]);
        });
        test("albaranado = no o sin albaranado no toca el estado", () => {
            const noAlbaranado = con([["estado", "=", "pendiente"], ["albaranado", "=", "false"]]);
            expect(ajustarCriteriaRecepcionCosido(noAlbaranado)).toBe(noAlbaranado);
            const sinAlbaranado = con([["estado", "=", "pendiente"]]);
            expect(ajustarCriteriaRecepcionCosido(sinAlbaranado)).toBe(sinAlbaranado);
        });
    });

    describe("validarSeleccionAlbaran", () => {
        const recibida = (unidadId: string, cosedorId: string, cosedor: string): TareaCosido => ({
            ...tarea,
            id: `${unidadId}-${cosedorId}`,
            unidadId,
            cosedorId,
            cosedor,
            estado: "recibida",
        });
        const tareas = [
            recibida("UP1", "C1", "Ana"),
            recibida("UP2", "C1", "Ana"),
            recibida("UP3", "C2", "Luis"),
        ];

        test("sin selección es error", () => {
            expect(validarSeleccionAlbaran([], tareas)).toEqual({
                valido: false,
                error: "No hay unidades seleccionadas",
            });
        });
        test("ids que no están en la lista no cuentan", () => {
            expect(validarSeleccionAlbaran(["XX-C9"], tareas).valido).toBe(false);
        });
        test("varios cosedores es error y los nombra", () => {
            const r = validarSeleccionAlbaran(["UP1-C1", "UP3-C2"], tareas);
            expect(r.valido).toBe(false);
            expect(!r.valido && r.error).toContain("Ana, Luis");
        });
        test("mismo cosedor es válido", () => {
            expect(validarSeleccionAlbaran(["UP1-C1", "UP2-C1"], tareas)).toEqual({
                valido: true,
                cosedorId: "C1",
                cosedor: "Ana",
                unidades: 2,
            });
        });
    });
});
