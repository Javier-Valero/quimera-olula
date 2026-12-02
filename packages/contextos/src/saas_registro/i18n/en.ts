import type { Traduccion } from "@olula/lib/i18n/i18n.ts";
import type { es } from "./es.ts";

export const en: Traduccion<typeof es> = {
    registro: {
        demasiadosIntentos: "Too many attempts. Wait a while before trying again.",
        noSeHaPodidoCompletar: "The sign-up could not be completed",
        eligeTuPlan: "Choose your plan",
        periodicidadFacturacion: "Billing frequency",
        mensual: "Monthly",
        anual: "Yearly",
        plan: "Plan",
        recomendado: " · Recommended",
        ahorras: "Paying yearly you save {{importe}}.",
        preciosSinIva: "Prices exclude VAT. You can change plan whenever you like.",
        revisaTuCorreo: "Check your email",
        enlaceEnviadoA: "We have sent a link to",
        paraConfirmar: "to confirm your email. Once you confirm it we will create your company. The link expires in 24 hours.",
        nombreEmpresa: "Company name",
        nif: "Tax ID",
        tuNombre: "Your name",
        email: "Email",
        contrasena: "Password",
        repiteContrasena: "Repeat the password",
        enviando: "Sending…",
        crearCuenta: "Create account",
        empiezaConOlula: "Get started with Olula",
        yaTienesCuenta: "Already have an account?",
        iniciaSesion: "Log in",
        emailNoValido: "The email is not valid",
        alMenosCaracteres: "At least {{n}} characters",
        contrasenasNoCoinciden: "The passwords do not match",
    },
};
