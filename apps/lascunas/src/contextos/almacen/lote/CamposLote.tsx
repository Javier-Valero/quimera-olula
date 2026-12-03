import { Almacen } from "#/almacen/comun/componentes/Almacen.tsx";
import {
    CamposExtraLoteProps,
    CamposExtraLoteRecibidoProps,
    CamposExtraNuevoLoteProps,
} from "#/almacen/lote/campos_extra.tsx";
import { CampoFecha } from "#/produccion/comun/componentes/CampoFecha.tsx";
import { QInput } from "@olula/componentes/atomos/qinput.tsx";

/** Alta del lote: almacén (obligatorio) y fecha disponible. */
export const CamposNuevoLoteLascunas = ({ modelo }: CamposExtraNuevoLoteProps) => (
    <>
        <Almacen {...modelo.uiProps("almacenId")} />
        <CampoFecha label="Fecha disponible" {...modelo.uiProps("fechaDisponible")} />
    </>
);

/** Ficha del lote: almacén y fecha disponible, editables con permiso. */
export const CamposLoteLascunas = ({ uiProps, editable }: CamposExtraLoteProps) => (
    <>
        <Almacen {...uiProps("almacenId")} />
        <CampoFecha label="Fecha disponible" {...uiProps("fechaDisponible")} soloLectura={!editable} />
    </>
);

/** Lote nuevo recibido en una línea de albarán de compra: su fecha disponible. */
export const CamposLoteRecibidoLascunas = ({ fechaDisponible, cambiar }: CamposExtraLoteRecibidoProps) => (
    <QInput
        label="Fecha disponible"
        tipo="fecha"
        nombre="fecha_disponible_lote"
        valor={fechaDisponible}
        onChange={(valor) => cambiar({ fechaDisponible: valor ?? "" })}
    />
);
