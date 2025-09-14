import { memo, useCallback } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Checkbox, FormControlLabel } from '@mui/material'
import type { FormData } from '../zodSchemas'

interface Props {
  supplierIndex: number
  representativeIndex: number
  searchTerm?: string
}

function RepresentativeItem({
  supplierIndex,
  representativeIndex,
  searchTerm = '',
}: Props) {
  const { control, getValues, setValue } = useFormContext<FormData>()

  // Observa apenas o nome e checked do representative específico
  const repData = useWatch({
    control,
    name: `suppliers.${supplierIndex}.representatives.${representativeIndex}`,
  })

  const name = repData?.name || ''

  const handleRepresentativeChange = useCallback(
    (checked: boolean) => {
      // Atualiza o representative específico
      setValue(
        `suppliers.${supplierIndex}.representatives.${representativeIndex}.checked`,
        checked,
        { shouldValidate: true, shouldDirty: true },
      )

      // Atualiza o status do supplier baseado nos representatives
      const supplier = getValues('suppliers')[supplierIndex]
      if (!supplier) return

      const updatedReps = supplier.representatives.map((rep, idx) =>
        idx === representativeIndex ? { ...rep, checked } : rep,
      )

      // Supplier fica checked se pelo menos um representative estiver checked
      const shouldSupplierBeChecked = updatedReps.some((rep) => rep.checked)

      setValue(`suppliers.${supplierIndex}.checked`, shouldSupplierBeChecked, {
        shouldValidate: true,
        shouldDirty: true,
      })
    },
    [getValues, setValue, supplierIndex, representativeIndex],
  )

  // Destaca termo de busca
  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm.trim()) return text

    const regex = new RegExp(`(${searchTerm})`, 'gi')
    return text.replace(regex, '<mark>$1</mark>')
  }

  return (
    <Controller
      control={control}
      name={`suppliers.${supplierIndex}.representatives.${representativeIndex}.checked`}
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
              sx={{ ml: 1 }}
              size="small"
              checked={field.value}
              onChange={(e) => {
                const isChecked = e.target.checked
                field.onChange(isChecked)
                handleRepresentativeChange(isChecked)
              }}
            />
          }
        />
      )}
    />
  )
}

export default memo(RepresentativeItem)
