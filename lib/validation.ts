import { z } from 'zod'
export const leadSchema = z.object({ name:z.string().min(2).max(80), email:z.string().email(), phone:z.string().max(30).optional(), company:z.string().max(120).optional(), service:z.string().max(120).optional(), message:z.string().min(10).max(2000), website:z.string().max(0).optional() })
