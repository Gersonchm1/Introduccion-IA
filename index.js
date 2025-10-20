import { evaluate } from "promptfoo";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  const pregunta = "¿Puedo ingresar a Zona Franca si llego después de la hora de inicio de la jornada?";

  const prompt = `
    Extrae las siguientes variables de la pregunta del usuario:
    - zona (ej: Zona Franca, Sede Principal, etc.)
    - hora (ej: después de la hora de inicio, antes de las 8am, etc.)
    - acción (ej: ingresar, salir, registrar asistencia, etc.)

    Devuelve un JSON con el formato:
    {
      "zona": "...",
      "hora": "...",
      "accion": "..."
    }

    Pregunta: ${pregunta}
  `;

  const result = await evaluate({
    prompt,
    providers: [
      {
        id: "google:gemini-2.5-flash",
        config: {
          apiKey: process.env.GEMINI_API_KEY,
        },
      },
    ],
  });

  console.log("Resultado del modelo:\n", result.output);
}

main().catch((err) => {
  console.error("Error al ejecutar el prompt:", err);
});