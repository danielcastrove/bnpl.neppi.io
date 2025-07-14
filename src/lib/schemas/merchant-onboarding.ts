import { z } from "zod";

export const merchantOnboardingSchema = z.object({
  companyName: z.string().min(1, "El nombre de la empresa es requerido"),
  rif: z.string().min(1, "El RIF es requerido"),
  address: z.string().min(1, "La dirección es requerida"),
  phone: z.string().min(1, "El teléfono es requerido"),
  bankAccountInfo: z.object({
    bankName: z.string().min(1, "El nombre del banco es requerido"),
    accountNumber: z.string().min(1, "El número de cuenta es requerido"),
    accountType: z.string().min(1, "El tipo de cuenta es requerido"),
  }),
});

export type MerchantOnboardingForm = z.infer<typeof merchantOnboardingSchema>;
