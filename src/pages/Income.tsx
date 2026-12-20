import { useTransactions } from '../context/TransactionContext'
import TransactionTable from '../components/TransactionTable'
import BalanceCard from '../components/BalanceCard'

function Income() {
  const { transactions, totalIncome } = useTransactions()

  const income = transactions.filter(
    t => t.type === 'income'
  )

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-semibold">
        Income
      </h1>

      <div className="max-w-sm">
        <BalanceCard
          title="Total income"
          amount={totalIncome}
          color="#145B40"
        />
      </div>

      <TransactionTable transactions={income} />

    </div>
  )
}

export default Income