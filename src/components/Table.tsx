import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import Paper from '@mui/material/Paper'

const paginationModel = { page: 0, pageSize: 5 }

interface TableProps {
  rows: unknown[]
  columns: GridColDef[]
}

export function Table({ rows, columns }: TableProps) {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
      />
    </Paper>
  )
}
