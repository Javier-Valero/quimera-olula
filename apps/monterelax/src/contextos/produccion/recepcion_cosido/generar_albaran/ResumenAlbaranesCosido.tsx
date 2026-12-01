import { QAviso } from "@olula/componentes/atomos/qaviso.tsx";
import { QModalConfirmacion } from "@olula/componentes/moleculas/qmodalconfirmacion.tsx";
import { EmitirEvento } from "@olula/lib/diseño.js";
import { AlbaranCosidoPrevisto } from "../diseño.ts";
import { totalUnidadesAlbaranes } from "../dominio.ts";
import "./ResumenAlbaranesCosido.css";

const textoProveedor = (a: AlbaranCosidoPrevisto) =>
    a.proveedorId ? `${a.proveedorId} · ${a.proveedor ?? ""}` : "Sin proveedor";

/**
 * Resumen de los albaranes de cosido que saldrían de la selección, uno por
 * cosedor y proveedor. Todavía no genera nada: aceptar y cancelar cierran.
 */
export const ResumenAlbaranesCosido = ({
    albaranes,
    publicar,
}: {
    albaranes: AlbaranCosidoPrevisto[];
    publicar: EmitirEvento;
}) => {
    const sinProveedor = albaranes.filter((a) => !a.proveedorId);
    const total = totalUnidadesAlbaranes(albaranes);

    return (
        <QModalConfirmacion
            nombre="resumenAlbaranesCosido"
            abierto={true}
            titulo="Generar albaranes de cosido"
            onCerrar={() => publicar("generacion_albaran_cancelada")}
            onAceptar={() => publicar("generacion_albaran_confirmada")}
        >
            <div className="ResumenAlbaranesCosido">
                <p>
                    Se generarán <strong>{albaranes.length}</strong>{" "}
                    {albaranes.length === 1 ? "albarán" : "albaranes"} con{" "}
                    <strong>{total}</strong> {total === 1 ? "unidad" : "unidades"}.
                </p>
                {sinProveedor.length > 0 && (
                    <QAviso variante="advertencia">
                        {sinProveedor.length === 1 ? "El cosedor " : "Los cosedores "}
                        {sinProveedor.map((a) => a.cosedor).join(", ")}{" "}
                        {sinProveedor.length === 1 ? "no tiene" : "no tienen"} proveedor asociado.
                    </QAviso>
                )}
                <table>
                    <thead>
                        <tr>
                            <th>Proveedor</th>
                            <th>Cosedor</th>
                            <th className="numero">Unidades</th>
                        </tr>
                    </thead>
                    <tbody>
                        {albaranes.map((a) => (
                            <tr key={`${a.cosedorId}|${a.proveedorId ?? ""}`}>
                                <td className={a.proveedorId ? "" : "sin-proveedor"}>
                                    {textoProveedor(a)}
                                </td>
                                <td>{a.cosedor}</td>
                                <td className="numero" title={a.unidades.join(", ")}>
                                    {a.unidades.length}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={2}>Total</td>
                            <td className="numero">{total}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </QModalConfirmacion>
    );
};
