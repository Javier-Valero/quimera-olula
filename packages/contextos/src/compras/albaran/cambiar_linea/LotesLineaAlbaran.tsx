import {
    postBorrarMovimientoLoteCompra,
    postCrearMovimientoLoteCompra,
} from "#/almacen/albaran_compra/infraestructura.ts";
import { Lote, TagLoteOpcion } from "#/almacen/comun/componentes/Lote.tsx";
import { conAlmacenYFechaDisponible } from "#/almacen/lote/dominio.ts";
import { QBoton } from "@olula/componentes/atomos/qboton.tsx";
import { QInput } from "@olula/componentes/atomos/qinput.tsx";
import { ContextoError } from "@olula/lib/contexto.ts";
import { EmitirEvento } from "@olula/lib/diseño.ts";
import { useCallback, useContext, useState } from "react";
import { Albaran, LineaAlbaran, MovimientoLote } from "../diseño.ts";
import {
    eleccionLote,
    FormLoteLinea,
    formLoteLineaVacio,
    movimientoLoteDesdeForm,
} from "../dominio.ts";

/**
 * Lotes de una línea de albarán de compra de un artículo por lotes: la lista de sus movimientos y
 * «Añadir lote». Se busca entre los lotes del artículo (pueden ser cientos) o se teclea un código
 * nuevo (lo normal al recibir): entonces se piden su caducidad y, en lascunas, su fecha
 * disponible, y el servidor lo da de alta con el movimiento. Tras añadir o
 * quitar un lote publica `lotes_de_linea_cambiados` (con la línea) para recargarla.
 */
export const LotesLineaAlbaran = ({
    albaran,
    linea,
    publicar,
}: {
    albaran: Albaran;
    linea: LineaAlbaran;
    publicar: EmitirEvento;
}) => {
    const { intentar } = useContext(ContextoError);
    const [form, setForm] = useState<FormLoteLinea | null>(null);
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);
    const conFechaDisponible = conAlmacenYFechaDisponible();

    const cambiar = (cambios: Partial<FormLoteLinea>) =>
        setForm((actual) => ({ ...(actual ?? formLoteLineaVacio()), ...cambios }));

    const onEleccion = (opcion: TagLoteOpcion | null) => cambiar(eleccionLote(opcion));

    const cancelar = () => {
        setForm(null);
        setError("");
    };

    const anadir = useCallback(async () => {
        if (!form) return;
        const movimiento = movimientoLoteDesdeForm(form);
        if (typeof movimiento === "string") {
            setError(movimiento);
            return;
        }
        setGuardando(true);
        try {
            await intentar(() => postCrearMovimientoLoteCompra(albaran.id, linea.id, movimiento));
            setForm(null);
            setError("");
            await publicar("lotes_de_linea_cambiados", linea.id);
        } catch {
            // `intentar` ya muestra el error.
        } finally {
            setGuardando(false);
        }
    }, [form, intentar, albaran.id, linea.id, publicar]);

    const quitar = useCallback(async (movimiento: MovimientoLote) => {
        try {
            await intentar(() => postBorrarMovimientoLoteCompra(albaran.id, linea.id, movimiento.id));
            await publicar("lotes_de_linea_cambiados", linea.id);
        } catch {
            // `intentar` ya muestra el error.
        }
    }, [intentar, albaran.id, linea.id, publicar]);

    const loteNuevo = !!form?.loteId && !form.loteRegistrado;

    return (
        <div className="lotes-seccion">
            <div className="lotes-cabecera">
                <span className="lotes-titulo">Lotes</span>
                {!form && (
                    <QBoton tamaño="pequeño" onClick={() => setForm(formLoteLineaVacio())}>
                        + Añadir lote
                    </QBoton>
                )}
            </div>

            {form && (
                <div className="lotes-formulario">
                    <Lote
                        label="Lote"
                        nombre="lote_elegido"
                        sku={linea.referencia || undefined}
                        valor={form.loteId}
                        permitirNuevo
                        onChange={onEleccion}
                    />
                    {loteNuevo && <p className="lotes-aviso">Lote nuevo: se dará de alta al añadirlo.</p>}
                    <QInput
                        label="Cantidad"
                        nombre="nueva_cantidad_lote"
                        valor={form.cantidad}
                        onChange={(valor) => cambiar({ cantidad: valor })}
                    />
                    {loteNuevo && (
                        <QInput
                            label="Caducidad"
                            tipo="fecha"
                            nombre="caducidad_lote"
                            valor={form.caducidad}
                            onChange={(valor) => cambiar({ caducidad: valor ?? "" })}
                        />
                    )}
                    {loteNuevo && conFechaDisponible && (
                        <QInput
                            label="Fecha disponible"
                            tipo="fecha"
                            nombre="fecha_disponible_lote"
                            valor={form.fechaDisponible}
                            onChange={(valor) => cambiar({ fechaDisponible: valor ?? "" })}
                        />
                    )}
                    {error && <p className="lotes-error" role="alert">{error}</p>}
                    <div className="lotes-formulario-botones">
                        <QBoton tamaño="pequeño" onClick={anadir} deshabilitado={guardando || !form.loteId}>
                            {guardando ? "Añadiendo..." : "Añadir"}
                        </QBoton>
                        <QBoton tamaño="pequeño" variante="borde" onClick={cancelar}>
                            Cancelar
                        </QBoton>
                    </div>
                </div>
            )}

            {linea.movimientos.length > 0 ? (
                <table className="lotes-tabla">
                    <thead>
                        <tr>
                            <th>Lote</th>
                            <th className="lotes-num">Cantidad</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {linea.movimientos.map((m) => (
                            <tr key={m.id}>
                                <td>{m.loteId ?? "—"}</td>
                                <td className="lotes-num">{m.cantidad}</td>
                                <td>
                                    <QBoton tamaño="pequeño" variante="borde" onClick={() => quitar(m)}>
                                        Borrar
                                    </QBoton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !form && <p className="lotes-vacio">Sin lotes todavía.</p>
            )}
        </div>
    );
};
