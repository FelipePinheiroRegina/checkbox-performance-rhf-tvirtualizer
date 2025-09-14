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

  const [search, setSearch] = useState('')

  const filteredSuppliers = useMemo(() => {
    if (!search.trim()) {
      return fields.map((field, originalIndex) => ({
        ...field,
        originalIndex,
      }))
    }

    return fields
      .map((field, originalIndex) => ({
        ...field,
        originalIndex,
      }))
      .filter((supplier) => {
        const supplierNameMatch = supplier.name
          .toLowerCase()
          .includes(search.toLowerCase())

        const representativeMatch = supplier.representatives.some((rep) =>
          rep.name.toLowerCase().includes(search.toLowerCase()),
        )

        return supplierNameMatch || representativeMatch
      })
  }, [fields, search])

  function AllToggle() {
    const names = fields.map(
      (_, supplierIndex) => `suppliers.${supplierIndex}.checked` as const,
    )
    const checkedList: boolean[] = useWatch({
      control,
      name: names,
      defaultValue: { suppliers: [] },
    })

    const allChecked = checkedList.length > 0 && checkedList.every(Boolean)
    const someChecked = checkedList.some(Boolean)

    return (
      <FormControlLabel
        label="Select All"
        control={
          <Checkbox
            checked={allChecked}
            indeterminate={someChecked && !allChecked}
            onChange={(e) => {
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
            }}
          />
        }
      />
    )
  }

  function onSubmit(data: FormData) {
    const filtered = data.suppliers.filter((sup) => sup.checked === true)
    console.log('Suppliers selecionados:', filtered)
    console.log('Total:', filtered.length)
  }

  const parentRef = useRef<HTMLDivElement>(null)
  const rowVirtualizer = useVirtualizer({
    count: filteredSuppliers.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 120,
    overscan: 5,
    getItemKey: (index) => filteredSuppliers[index]?.id || index,
  })

  return (
    <FormProvider {...methods}>
      <ListContainer onSubmit={methods.handleSubmit(onSubmit)}>
        <TextField
          size="small"
          label="Search suppliers & representatives"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />

        <AllToggle />

        <OverflowContainer ref={parentRef}>
          <TotalSizeVirtualizerContainer
            sx={{
              height: rowVirtualizer.getTotalSize(),
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const supplier = filteredSuppliers[virtualRow.index]

              if (!supplier) return null

              return (
                <VirtualizerStartContainer
                  key={supplier.id}
                  ref={rowVirtualizer.measureElement}
                  data-index={virtualRow.index}
                  sx={{
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <SupplierItem
                    supplierIndex={supplier.originalIndex}
                    supplierId={supplier.id}
                    searchTerm={search}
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
