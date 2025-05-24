
import { z } from 'zod';

export const addressInputSchema = z.object({
    street_details: z.string(),
    commune_id: z.number()
})