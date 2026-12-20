import { useTransactions } from '../context/TransactionContext'
import TransactionTable from '../components/TransactionTable'
import BalanceCard from '../components/BalanceCard'

function Expenses() {
  const { transactions, totalExpenses } = useTransactions()

  const expenses = transactions.filter(
    t => t.type === 'expense'
  )

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-semibold">
        Expenses
      </h1>

      <div className="max-w-sm">
        <BalanceCard
          title="Total expenses"
          amount={totalExpenses}
          color="#661C1C"
        />
      </div>

      <TransactionTable transactions={expenses} />

    </div>
  )
}

export default Expenses