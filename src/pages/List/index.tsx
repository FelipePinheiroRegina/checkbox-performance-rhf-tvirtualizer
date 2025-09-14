import { useForm, useFieldArray, FormProvider, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SupplierItem from './components/Supplier'
import { suppliersMock } from '@/utils/mock'
import { formSchema, type FormData } from './zodSchemas'
import {
  ListContainer,
  OverflowContainer,
  TotalSizeVirtualizerContainer,
  VirtualizerStartContainer,
} from './styles'
import { Button, Checkbox, FormControlLabel, TextField } from '@mui/material'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useMemo, useRef, useState } from 'react'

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

  // 🔎 estado para filtro
  const [search, setSearch] = useState('')

  const filteredFields = useMemo(() => {
    if (!search.trim()) return fields

    return fields.filter((sup) =>
      sup.name.toLowerCase().includes(search.toLowerCase()),
    )
  }, [fields, search])

  const filteredFieldsWithIndex = filteredFields.map((sup) => {
    const supplierIndex = fields.findIndex((f) => f.id === sup.id)
    return { ...sup, supplierIndex }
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

  function onSubmit(data: FormData) {
    const filtered = data.suppliers.filter((sup) => sup.checked === true)

    console.log(filtered)
    console.log(filtered.length)
  }

  // Virtualizer só para os suppliers
  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: filteredFields.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 120,
    measureElement: (el) => el.getBoundingClientRect().height,
  })

  return (
    <FormProvider {...methods}>
      <ListContainer onSubmit={methods.handleSubmit(onSubmit)}>
        <TextField
          size="small"
          label="Search suppliers & representatives"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <AllToggle />

        <OverflowContainer ref={parentRef}>
          <TotalSizeVirtualizerContainer
            sx={{ height: rowVirtualizer.getTotalSize() }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const { supplierIndex } =
                filteredFieldsWithIndex[virtualRow.index]
              const supplier = fields[supplierIndex]

              return (
                <VirtualizerStartContainer
                  key={supplier.id}
                  ref={rowVirtualizer.measureElement}
                  data-index={supplierIndex}
                  sx={{ transform: `translateY(${virtualRow.start}px)` }}
                >
                  <SupplierItem
                    supplierIndex={supplierIndex}
                    supplierId={supplier.id}
                  />
                </VirtualizerStartContainer>
              )
            })}
          </TotalSizeVirtualizerContainer>
        </OverflowContainer>

        <Button variant="outlined" type="submit">
          Criar
        </Button>
      </ListContainer>
    </FormProvider>
  )
}

export default OptimizedSupplierList
