import { Box, colors, styled } from '@mui/material'

export const ListContainer = styled('form')({
  maxWidth: '430px',
  margin: '12px auto',

  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '8px',
  padding: '8px',

  border: `1px solid ${colors.grey['300']}`,
  borderRadius: '8px',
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
  height: '350px',
  width: '100%',
  overflow: 'auto',
})

export const TotalSizeVirtualizerContainer = styled(Box)({
  width: '100%',
  position: 'relative',
})

export const VirtualizerStartContainer = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
})
