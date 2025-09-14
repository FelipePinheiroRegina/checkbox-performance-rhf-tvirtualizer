import { useCallback } from 'react'
import { Checkbox, FormControlLabel } from '@mui/material'

interface RepresentativeItemProps {
  supplierIndex: number
  representativeIndex: number
  name: string
  checked: boolean
  onToggle: (supplierIndex: number, repIndex: number, checked: boolean) => void
}

export default function RepresentativeItem({
  supplierIndex,
  representativeIndex,
  name,
  checked,
  onToggle,
}: RepresentativeItemProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onToggle(supplierIndex, representativeIndex, e.target.checked)
    },
    [supplierIndex, representativeIndex, onToggle],
  )

  return (
    <FormControlLabel
      label={name}
      control={<Checkbox checked={checked} onChange={handleChange} />}
    />
  )
}

RepresentativeItem.displayName = 'RepresentativeItem'
