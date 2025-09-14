import { useCallback } from 'react'
import { useForm, useFieldArray, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SupplierItem from './components/Supplier'
import { suppliersMock } from '@/utils/mock'
import { formSchema, type FormData } from './zodSchemas'
import { ListContainer, OverflowContainer } from './styles'
import { Checkbox, FormControlLabel } from '@mui/material'

export function OptimizedSupplierList() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { suppliers: suppliersMock },
    mode: 'onChange',
  })

  const { control, watch, setValue } = form
  const { fields, replace } = useFieldArray({
    control,
    name: 'suppliers',
  })

  const suppliers = watch('suppliers')
  const allChecked = suppliers.every((supplier) => supplier.checked)

  const handleToggleAll = (checked: boolean) => {
    const newStructure = suppliers.map((sup) => {
      return {
        ...sup,
        checked,
        representatives: sup.representatives.map((rep) => {
          return {
            ...rep,
            checked,
          }
        }),
      }
    })

    replace(newStructure)
  }

  const handleToggleSupplier = useCallback(
    (supplierIndex: number, checked: boolean) => {
      const supplier = suppliers[supplierIndex]

      setValue(`suppliers.${supplierIndex}.checked`, checked)

      supplier.representatives.forEach((_, repIndex) => {
        setValue(
          `suppliers.${supplierIndex}.representatives.${repIndex}.checked`,
          checked,
        )
      })
    },
    [setValue, suppliers],
  )

  const handleToggleRepresentative = useCallback(
    (supplierIndex: number, repIndex: number, checked: boolean) => {
      console.log('supplier', supplierIndex)
      console.log('representative', repIndex)

      // Atualiza o representante
      setValue(
        `suppliers.${supplierIndex}.representatives.${repIndex}.checked`,
        checked,
      )

      // Atualiza o pai usando o estado do watch
      const supplier = suppliers[supplierIndex]
      const allRepsChecked = supplier.representatives.every((rep, idx) =>
        idx === repIndex ? checked : rep.checked,
      )

      setValue(`suppliers.${supplierIndex}.checked`, allRepsChecked)
    },
    [setValue, suppliers],
  )

  return (
    <FormProvider {...form}>
      <ListContainer>
        <FormControlLabel
          label="Select All"
          control={
            <Checkbox
              checked={allChecked}
              onChange={(e) => handleToggleAll(e.target.checked)}
            />
          }
        />

        <OverflowContainer>
          {fields.map((supplier, index) => (
            <SupplierItem
              key={supplier.id}
              supplierIndex={index}
              name={suppliers[index].name}
              representatives={suppliers[index].representatives}
              checked={suppliers[index].checked}
              onToggleSupplier={handleToggleSupplier}
              onToggleRepresentative={handleToggleRepresentative}
            />
          ))}
        </OverflowContainer>
      </ListContainer>
    </FormProvider>
  )
}

export default OptimizedSupplierList
