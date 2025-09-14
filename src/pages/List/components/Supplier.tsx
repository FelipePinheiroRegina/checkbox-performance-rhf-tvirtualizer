import { memo, useCallback } from 'react'
import RepresentativeItem from './Representative'
import { Card } from '../styles'
import { Box, Checkbox, FormControlLabel } from '@mui/material'
import type { Representative } from '../zodSchemas'

interface SupplierItemProps {
  supplierIndex: number
  name: string
  checked: boolean
  representatives: Representative[]
  onToggleSupplier: (index: number, checked: boolean) => void
  onToggleRepresentative: (
    supplierIndex: number,
    repIndex: number,
    checked: boolean,
  ) => void
}

function SupplierItem({
  supplierIndex,
  name,
  checked,
  representatives,
  onToggleSupplier,
  onToggleRepresentative,
}: SupplierItemProps) {
  console.log(supplierIndex)
  const handleSupplierChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onToggleSupplier(supplierIndex, e.target.checked)
    },
    [supplierIndex, onToggleSupplier],
  )

  return (
    <Box>
      <FormControlLabel
        label={name}
        control={<Checkbox checked={checked} onChange={handleSupplierChange} />}
      />

      <Card>
        {representatives.map((rep, repIndex) => (
          <RepresentativeItem
            key={rep.id}
            supplierIndex={supplierIndex}
            representativeIndex={repIndex}
            checked={rep.checked}
            name={rep.name}
            onToggle={onToggleRepresentative}
          />
        ))}
      </Card>
    </Box>
  )
}

SupplierItem.displayName = 'SupplierItem'

export default memo(SupplierItem)
