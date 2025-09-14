import { memo, useCallback } from 'react'
import {
  useFormContext,
  Controller,
  useFieldArray,
  useWatch,
} from 'react-hook-form'
import RepresentativeItem from './Representative'
import { Card } from '../styles'
import { Checkbox, FormControlLabel } from '@mui/material'
import type { FormData } from '../zodSchemas'

interface Props {
  supplierIndex: number
  supplierId: number | string
  searchTerm?: string
}

function SupplierItem({ supplierIndex, searchTerm = '' }: Props) {
  const { control, getValues, setValue } = useFormContext<FormData>()

  const supplierData = useWatch({
    control,
    name: `suppliers.${supplierIndex}`,
  })

  const name = supplierData?.name || ''

  // Field array para representatives
  const { fields: repFields } = useFieldArray({
    control,
    name: `suppliers.${supplierIndex}.representatives`,
  })

  // Filtra representatives se houver termo de busca
  const filteredRepFields = repFields.filter((rep) => {
    if (!searchTerm.trim()) return true

    // Se o supplier já corresponde à busca, mostra todos os reps
    if (name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return true
    }

    // Senão, filtra apenas reps que correspondem
    return rep.name.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const handleSupplierToggle = useCallback(
    (checked: boolean) => {
      const supplier = getValues('suppliers')[supplierIndex]
      if (!supplier) return

      const newSupplier = {
        ...supplier,
        checked,
        representatives: supplier.representatives.map((r) => ({
          ...r,
          checked,
        })),
      }

      setValue(`suppliers.${supplierIndex}`, newSupplier, {
        shouldValidate: true,
        shouldDirty: true,
      })
    },
    [getValues, setValue, supplierIndex],
  )

  // Destaca termo de busca no nome
  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm.trim()) return text

    const regex = new RegExp(`(${searchTerm})`, 'gi')
    return text.replace(regex, '<mark>$1</mark>')
  }

  return (
    <>
      <Controller
        control={control}
        name={`suppliers.${supplierIndex}.checked`}
        render={({ field }) => (
          <FormControlLabel
            label={
              <span
                dangerouslySetInnerHTML={{
                  __html: highlightSearchTerm(name, searchTerm),
                }}
              />
            }
            control={
              <Checkbox
                checked={field.value}
                onChange={(e) => {
                  const isChecked = e.target.checked
                  field.onChange(isChecked)
                  handleSupplierToggle(isChecked)
                }}
              />
            }
          />
        )}
      />

      {filteredRepFields.length > 0 && (
        <Card>
          {filteredRepFields.map((rep) => {
            // Encontra o índice original do representative
            const originalRepIndex = repFields.findIndex((f) => f.id === rep.id)

            return (
              <RepresentativeItem
                key={rep.id}
                supplierIndex={supplierIndex}
                representativeIndex={originalRepIndex}
                searchTerm={searchTerm}
              />
            )
          })}
        </Card>
      )}
    </>
  )
}

export default memo(SupplierItem)
