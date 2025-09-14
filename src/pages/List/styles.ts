import { Box, colors, styled } from '@mui/material'

export const ListContainer = styled(Box)({
  maxWidth: '430px',
  margin: '12px auto',

  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '8px',
  padding: '8px',

  border: `1px solid ${colors.grey['300']}`,
})

export const Card = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '8px',

  border: `1px solid ${colors.grey['400']}`,
  borderRadius: '8px',
})

export const OverflowContainer = styled(Card)({
  maxHeight: '350px',
  overflowY: 'auto',
})
