import { memo } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Checkbox, FormControlLabel } from '@mui/material'
import type { FormData } from '../zodSchemas'

interface Props {
  supplierIndex: number
  representativeIndex: number
}

function RepresentativeItem({ supplierIndex, representativeIndex }: Props) {
  const { control, getValues, setValue } = useFormContext<FormData>()

  const name = useWatch({
    control,
    name: `suppliers.${supplierIndex}.representatives.${representativeIndex}.name`,
  })

  return (
    <Controller
      control={control}
      name={`suppliers.${supplierIndex}.representatives.${representativeIndex}.checked`}
      render={({ field }) => (
        <FormControlLabel
          label={name}
          control={
            <Checkbox
              checked={!!field.value}
              onChange={(e) => {
                const checked = e.target.checked
                field.onChange(checked)

                const supplier = getValues('suppliers')[supplierIndex]
                const newReps = supplier.representatives.map((r, idx) =>
                  idx === representativeIndex ? { ...r, checked } : r,
                )

                // atualiza só as representatives e o checked do supplier
                setValue(`suppliers.${supplierIndex}.representatives`, newReps)
                const allRepsChecked = newReps.every((r) => r.checked)
                setValue(`suppliers.${supplierIndex}.checked`, allRepsChecked)
              }}
            />
          }
        />
      )}
    />
  )
}

export default memo(RepresentativeItem)
