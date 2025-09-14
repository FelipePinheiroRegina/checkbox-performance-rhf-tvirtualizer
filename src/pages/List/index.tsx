import { useForm, useFieldArray, FormProvider, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SupplierItem from './components/Supplier'
import { suppliersMock } from '@/utils/mock'
import { formSchema, type FormData } from './zodSchemas'
import { ListContainer, OverflowContainer } from './styles'
import { Checkbox, FormControlLabel } from '@mui/material'
import { useVirtualizer } from '@tanstack/react-virtual'

export function OptimizedSupplierList() {
  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { suppliers: suppliersMock },
    mode: 'onChange',
  })

  const { control, getValues } = methods

  const { fields, replace } = useFieldArray({
    control,
    name: 'suppliers',
  })

  // componente separado que só observa os checked (não força re-render do pai)
  function AllToggle() {
    const names = fields.map(
      (_, supplierIndex) => `suppliers.${supplierIndex}.checked` as const,
    )
    const checkedList: boolean[] = useWatch({
      control,
      name: names,
      defaultValue: { suppliers: [] },
    })
    const all = checkedList.length ? checkedList.every(Boolean) : false

    return (
      <FormControlLabel
        label="Select All"
        control={
          <Checkbox
            checked={all}
            onChange={(e) => {
              console.time('toggleAll')
              const checked = e.target.checked
              const currentSuppliers = getValues('suppliers') ?? []
              const newStructure = currentSuppliers.map((supplier) => ({
                ...supplier,
                checked,
                representatives: supplier.representatives.map(
                  (representative) => ({
                    ...representative,
                    checked,
                  }),
                ),
              }))
              replace(newStructure)
              console.timeEnd('toggleAll')
            }}
          />
        }
      />
    )
  }

  // Virtualizer só para os suppliers
  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: fields.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 120, // altura média de cada supplier + reps
    overscan: 5,
  })

  return (
    <FormProvider {...methods}>
      <ListContainer>
        <AllToggle />

        <OverflowContainer>
          {fields.map((supplier, index) => (
            <SupplierItem
              key={supplier.id}
              supplierIndex={index}
              supplierId={supplier.id}
            />
          ))}
        </OverflowContainer>
      </ListContainer>
    </FormProvider>
  )
}

export default OptimizedSupplierList
