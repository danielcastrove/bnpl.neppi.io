/**
 * @module sendResetPasswordEmail
 * @description Función para enviar email de recuperación de contraseña
 * 
 * Para MVP usamos console.log para simular el envío.
 * En producción se debe integrar con un servicio como:
 * - Resend (recomendado)
 * - SendGrid
 * - AWS SES
 * - NodeMailer + SMTP
 */

interface SendResetEmailParams {
  email: string;
  resetToken: string;
  userName: string;
}

/**
 * Envía un email de recuperación de contraseña al usuario
 * @param {SendResetEmailParams} params - Parámetros para el envío
 * @returns {Promise<boolean>} - True si se envió correctamente
 */
export async function sendResetPasswordEmail({
  email,
  resetToken,
  userName,
}: SendResetEmailParams): Promise<boolean> {
  try {
    // Construir URL de reseteo
    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const resetUrl = `${baseUrl}/reset-password/${resetToken}`;

    // TODO: Integrar con servicio de email real (Resend, SendGrid, etc.)
    // Para MVP, simulamos el envío con console.log
    console.log("\n========================================");
    console.log("📧 EMAIL DE RECUPERACIÓN DE CONTRASEÑA");
    console.log("========================================");
    console.log(`Para: ${email}`);
    console.log(`Nombre: ${userName}`);
    console.log(`\nAsunto: Recupera tu contraseña - Neppi`);
    console.log("\nCuerpo del email:");
    console.log(`
      Hola ${userName},
      
      Recibimos una solicitud para restablecer la contraseña de tu cuenta en Neppi.
      
      Para crear una nueva contraseña, haz clic en el siguiente enlace:
      ${resetUrl}
      
      Este enlace expirará en 1 hora por razones de seguridad.
      
      Si no solicitaste este cambio, puedes ignorar este correo.
      Tu contraseña actual permanecerá sin cambios.
      
      Saludos,
      El equipo de Neppi
      
      ---
      Este es un mensaje automático, por favor no respondas a este correo.
    `);
    console.log("========================================\n");

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    return true;
  } catch (error) {
    console.error("Error al enviar email de recuperación:", error);
    return false;
  }
}

/**
 * Template HTML para email de recuperación (para uso futuro con servicio real)
 */
export function getResetPasswordEmailTemplate(
  userName: string,
  resetUrl: string
): string {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Recuperar Contraseña - Neppi</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); padding: 40px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: bold;">Neppi</h1>
              <p style="color: #e9d5ff; margin: 10px 0 0 0; font-size: 14px;">Plataforma FinTech B2B</p>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="color: #1f2937; margin: 0 0 20px 0; font-size: 24px;">Recuperar contraseña</h2>
              <p style="color: #4b5563; line-height: 1.6; margin: 0 0 20px 0;">
                Hola <strong>${userName}</strong>,
              </p>
              <p style="color: #4b5563; line-height: 1.6; margin: 0 0 30px 0;">
                Recibimos una solicitud para restablecer la contraseña de tu cuenta en Neppi.
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); color: #ffffff; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
                      Crear nueva contraseña
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 30px 0 0 0;">
                Este enlace expirará en <strong>1 hora</strong> por razones de seguridad.
              </p>
              <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 10px 0 0 0;">
                Si no solicitaste este cambio, puedes ignorar este correo. Tu contraseña actual permanecerá sin cambios.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} Neppi. Todos los derechos reservados.
              </p>
              <p style="color: #9ca3af; font-size: 12px; margin: 10px 0 0 0;">
                Este es un mensaje automático, por favor no respondas a este correo.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
