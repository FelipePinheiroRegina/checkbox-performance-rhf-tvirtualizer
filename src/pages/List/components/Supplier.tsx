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
}

function SupplierItem({ supplierIndex }: Props) {
  const { control, getValues, setValue } = useFormContext<FormData>()

  // pega nome e checked localmente (só este SupplierItem re-renderizará quando mudar)
  const name = useWatch({ control, name: `suppliers.${supplierIndex}.name` })
  // Controller abaixo também re-renderiza apenas o campo checked

  // nested field array para reps — fornece keys estáveis
  const { fields: repFields } = useFieldArray({
    control,
    name: `suppliers.${supplierIndex}.representatives`,
  })

  const handleSupplierToggle = useCallback(
    (checked: boolean) => {
      // atualize somente esse supplier (construa novo supplier)
      const supplier = getValues('suppliers')[supplierIndex]
      const newSupplier = {
        ...supplier,
        checked,
        representatives: supplier.representatives.map((r) => ({
          ...r,
          checked,
        })),
      }
      // atualiza o supplier inteiro em um único setValue
      setValue(`suppliers.${supplierIndex}`, newSupplier)
    },
    [getValues, setValue, supplierIndex],
  )

  return (
    <>
      <Controller
        control={control}
        name={`suppliers.${supplierIndex}.checked`}
        render={({ field }) => (
          <FormControlLabel
            label={name}
            control={
              <Checkbox
                checked={!!field.value}
                onChange={(e) => {
                  field.onChange(e.target.checked) // atualiza o próprio campo
                  handleSupplierToggle(e.target.checked) // lógica de marcar todos reps do supplier
                }}
              />
            }
          />
        )}
      />

      <Card>
        {repFields.map((rep, repIndex) => (
          <RepresentativeItem
            key={rep.id}
            supplierIndex={supplierIndex}
            representativeIndex={repIndex}
          />
        ))}
      </Card>
    </>
  )
}

export default memo(SupplierItem)
