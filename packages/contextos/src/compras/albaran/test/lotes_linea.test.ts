import { nuevoMovimientoLoteCompraAApi } from "#/almacen/albaran_compra/infraestructura.ts";
import { describe, expect, it } from "vitest";
import {
    eleccionLote,
    formLoteLineaVacio,
    movimientoLoteDesdeForm,
    OPCION_LOTE_NUEVO,
    opcionesLoteLinea,
} from "../dominio.ts";
import { LineaAlbaranApi, lineaAlbaranDesdeApi } from "../infraestructura.ts";

const lineaApi: LineaAlbaranApi = {
    id: "7", albaran_id: "3", pedido_id: null, linea_pedido_id: null, referencia: "PLANTA",
    descripcion: "Planta", descripcion_articulo: "Planta", cantidad: 8, pvp_unitario: 1,
    dto_porcentual: 0, dto_lineal: 0, pvp_sin_dto: 8, pvp_total: 8, grupo_iva_producto_id: "GEN",
    tipo_iva: 21, tipo_recargo: 0, tipo_irpf: 0,
};

describe("albarán de compra: línea por lotes", () => {
    it("lee si va por lotes y sus movimientos", () => {
        const linea = lineaAlbaranDesdeApi({
            ...lineaApi,
            por_lotes: true,
            movimientos: [{ id: "100", cantidad: 5, fecha: "2026-11-30", lote_id: "L1" }],
        });
        expect(linea.porLotes).toBe(true);
        expect(linea.movimientos).toEqual([{ id: "100", cantidad: 5, fecha: "2026-11-30", loteId: "L1" }]);
    });

    it("sin trazabilidad (API sin esos campos), no va por lotes y no tiene movimientos", () => {
        const linea = lineaAlbaranDesdeApi(lineaApi);
        expect(linea.porLotes).toBe(false);
        expect(linea.movimientos).toEqual([]);
    });
});

describe("albarán de compra: añadir lote", () => {
    const form = { ...formLoteLineaVacio(), loteId: " L1 ", cantidad: "1.234,5" };

    it("pide lote y una cantidad mayor que 0", () => {
        expect(movimientoLoteDesdeForm({ ...form, loteId: " " })).toBe("Indique el lote");
        expect(movimientoLoteDesdeForm({ ...form, cantidad: "" })).toBe("La cantidad debe ser mayor que 0");
        expect(movimientoLoteDesdeForm({ ...form, cantidad: "0" })).toBe("La cantidad debe ser mayor que 0");
    });

    it("un lote nuevo lleva sus fechas; uno que ya existe, no", () => {
        const fechas = { caducidad: "2027-02-27", fechaDisponible: "2026-12-15" };
        expect(movimientoLoteDesdeForm({ ...form, ...fechas })).toEqual({
            loteId: "L1", cantidad: 1234.5, caducidad: "2027-02-27", fechaDisponible: "2026-12-15",
        });
        expect(movimientoLoteDesdeForm({ ...form, ...fechas, loteRegistrado: true })).toEqual({
            loteId: "L1", cantidad: 1234.5, caducidad: "", fechaDisponible: "",
        });
    });

    it("a la API solo van las fechas que hay", () => {
        expect(nuevoMovimientoLoteCompraAApi({ loteId: "L1", cantidad: 5, caducidad: "", fechaDisponible: "" }))
            .toEqual({ lote_id: "L1", cantidad: 5 });
        expect(nuevoMovimientoLoteCompraAApi({
            loteId: "L1", cantidad: 5, caducidad: "2027-02-27", fechaDisponible: "2026-12-15",
        })).toEqual({ lote_id: "L1", cantidad: 5, caducidad: "2027-02-27", fecha_disponible: "2026-12-15" });
    });
});

describe("albarán de compra: desplegable de lotes", () => {
    const lotes = [{ id: "L1", caducidad: "2027-02-27", enAlmacen: 12.5 }, { id: "L2", caducidad: "", enAlmacen: 0 }];

    it("ofrece los lotes que existen (caducidad y en almacén) y, al final, uno nuevo", () => {
        expect(opcionesLoteLinea(lotes)).toEqual([
            { valor: "L1", descripcion: "L1 · caduca 27/02/2027 · 12,5 en almacén" },
            { valor: "L2", descripcion: "L2 · 0 en almacén" },
            { valor: OPCION_LOTE_NUEVO, descripcion: "Nuevo lote…" },
        ]);
        expect(opcionesLoteLinea([])).toEqual([{ valor: OPCION_LOTE_NUEVO, descripcion: "Nuevo lote…" }]);
    });

    it("elegir uno que existe lo deja registrado con su caducidad; «Nuevo lote…», vacío", () => {
        expect(eleccionLote("L1", lotes)).toEqual({
            loteId: "L1", loteRegistrado: true, caducidad: "2027-02-27", fechaDisponible: "",
        });
        expect(eleccionLote(OPCION_LOTE_NUEVO, lotes)).toEqual({
            loteId: "", loteRegistrado: false, caducidad: "", fechaDisponible: "",
        });
    });
});
