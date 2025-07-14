import { z } from "zod";

export const customerOnboardingSchema = z.object({
  // Información de la empresa
  companyName: z.string().min(1, "El nombre de la empresa es requerido"),
  rif: z.string().min(1, "El RIF es requerido"),
  address: z.string().min(1, "La dirección es requerida"),
  phone: z.string().min(1, "El teléfono es requerido"),

  // Documentos (por ahora, simularemos que son strings para las URLs de Supabase Storage)
  rifDocument: z.string().url("URL del documento RIF inválida").optional(),
  constitutiveDocument: z.string().url("URL del documento constitutivo inválida").optional(),
  partnerIdDocument: z.string().url("URL del documento de identidad del socio inválida").optional(),
  ivaDeclarations: z.array(z.string().url("URL de la declaración de IVA inválida")).optional(),
});

export type CustomerOnboardingForm = z.infer<typeof customerOnboardingSchema>;
