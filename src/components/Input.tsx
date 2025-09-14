import { Close, Search } from '@mui/icons-material'
import {
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  type FormControlProps,
  type SxProps,
} from '@mui/material'
import { type ChangeEvent, type Dispatch, type SetStateAction } from 'react'

type VariantType = FormControlProps['variant']
type SizeType = FormControlProps['size']

interface InputProps {
  variant: VariantType
  size: SizeType
  htmlFor: string
  label: string
  value: string
  onChange: Dispatch<SetStateAction<string>>
  sx?: SxProps
}

export function Input(props: InputProps) {
  const handleCleanValue = () => props.onChange('')
  const handleEnterValue = (e: ChangeEvent<HTMLInputElement>) =>
    props.onChange(e.target.value)

  return (
    <FormControl variant={props.variant} size={props.size} fullWidth>
      <InputLabel htmlFor={props.htmlFor}>{props.label}</InputLabel>
      <OutlinedInput
        fullWidth
        value={props.value}
        onChange={handleEnterValue}
        id={props.htmlFor}
        startAdornment={
          <InputAdornment position="start">
            <Search />
          </InputAdornment>
        }
        endAdornment={
          props.value && (
            <InputAdornment position="end">
              <IconButton onClick={handleCleanValue} edge="end">
                <Close />
              </IconButton>
            </InputAdornment>
          )
        }
        label={props.label}
      />
    </FormControl>
  )
}
