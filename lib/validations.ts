import {z} from "zod";

export const ProductSchema = z.object({
  name: z.string().min(2),
  description: z.string().default(""),
  price: z.number().positive(),
  stock: z.number().int().min(0),
})