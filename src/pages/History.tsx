import { useTransactions } from '../context/TransactionContext'
import TransactionTable from '../components/TransactionTable'

function History() {
  const { transactions } = useTransactions()

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-semibold">
        Transaction History
      </h1>

      <p className="text-sm">
        Total transactions: {transactions.length}
      </p>

      <TransactionTable transactions={transactions} />

    </div>
  )
}

export default History