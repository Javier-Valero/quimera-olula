import { QBoton } from "@olula/componentes/atomos/qboton.tsx";
import { QInput } from "@olula/componentes/atomos/qinput.tsx";
import { QSelect } from "@olula/componentes/atomos/qselect.tsx";
import { QModal } from "@olula/componentes/index.js";
import { EmitirEvento } from "@olula/lib/diseño.js";
import { useFocus } from "@olula/lib/useFocus.ts";
import { useForm } from "@olula/lib/useForm.js";
import { useModelo } from "@olula/lib/useModelo.ts";
import { useCallback, useMemo } from "react";
import { nuevoModelo347Inicial, opcionesOrigen } from "../dominio.ts";
import { postModelo347 } from "../infraestructura.ts";
import { metaNuevoModelo347 } from "./crear.ts";
import { useTContabilidad } from "../../i18n/index.ts";

export const CrearModelo347 = ({ publicar }: { publicar: EmitirEvento }) => {
    const t = useTContabilidad();
    const inicial = useMemo(() => nuevoModelo347Inicial(), []);
    const { modelo, uiProps, valido } = useModelo(metaNuevoModelo347, inicial);

    const crear_ = useCallback(async () => {
        const id = await postModelo347(modelo);
        publicar("modelo_347_creado", id);
    }, [modelo, publicar]);

    const cancelar_ = useCallback(() => publicar("alta_de_modelo_347_cancelada"), [publicar]);

    const [crear, cancelar] = useForm(crear_, cancelar_);
    const focus = useFocus();

    return (
        <QModal abierto={true} nombre="crearModelo347" titulo={t("modelo_347.nuevo")} onCerrar={cancelar}>
            <div className="CrearModelo347">
                <quimera-formulario>
                    <QInput label={t("modelo_347.ejercicio")} {...uiProps("ejercicioId")} ref={focus} />
                    <QSelect label={t("modelo_347.origen")} opciones={opcionesOrigen} {...uiProps("origen")} />
                    <QInput label={t("modelo_347.nifDeclarante")} {...uiProps("nif")} />
                    <QInput label={t("modelo_347.razonSocial")} {...uiProps("nombre")} />
                    <QInput label={t("modelo_347.telefono")} {...uiProps("telefono")} />
                    <QInput label={t("modelo_347.contacto")} {...uiProps("contacto")} />
                    <QInput label={t("modelo_347.justificante")} {...uiProps("justificante")} />
                    <QInput label={t("modelo_347.serie")} {...uiProps("serieId")} />
                </quimera-formulario>
                <div className="botones maestro-botones">
                    <QBoton onClick={crear} deshabilitado={!valido}>
                        {t("modelo_347.crear")}
                    </QBoton>
                </div>
            </div>
        </QModal>
    );
};
