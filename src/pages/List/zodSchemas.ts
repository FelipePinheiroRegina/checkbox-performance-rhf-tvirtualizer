import z from 'zod'

const representativeSchema = z.object({
  id: z.number(),
  name: z.string(),
  checked: z.boolean(),
  isWithoutPaymentCondition: z.boolean(),
})

const supplierSchema = z.object({
  id: z.number(),
  name: z.string(),
  checked: z.boolean(),
  representatives: z.array(representativeSchema),
})

export const formSchema = z.object({
  suppliers: z.array(supplierSchema),
})

export type FormData = z.infer<typeof formSchema>
export type Supplier = z.infer<typeof supplierSchema>
export type Representative = z.infer<typeof representativeSchema>
