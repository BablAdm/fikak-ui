import Paper from '@mui/material/Paper'
import Switch from '@mui/material/Switch'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'

const AccountsLists = ({ myBankAccounts, dictionary }) => {
  // Get table headers from the keys of the first object in the array
  //const headers = myBankAccounts.length > 0 ? Object.keys(myBankAccounts[0]) : []

  const headers = ['bank_name', 'account_description', 'currency']

  return (
    <TableContainer component={Paper}>
      <Table size='small'>
        <TableHead>
          <TableRow>
            {headers.map(header => (
              <TableCell>{dictionary['bank'][header]}</TableCell>
            ))}
            <TableCell>-</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {myBankAccounts.map(row => (
            <TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              {headers.map(header => (
                <TableCell key={header}>{row[header]}</TableCell>
              ))}
              <TableCell>
                <Switch defaultChecked color='success' disabled />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default AccountsLists
