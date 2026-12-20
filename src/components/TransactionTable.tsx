import type { Transaction } from '../types/Transaction'

type TransactionTableProps = {
  transactions: Transaction[]
}

function TransactionTable({
  transactions
}: TransactionTableProps) {

  const sortedTransactions = [...transactions].sort(
    (a, b) => b.date.localeCompare(a.date)
  )

  return (
    <div className="bg-[#D6D6D6] rounded-2xl p-6 overflow-x-auto">

      {transactions.length === 0 ? (
        <p className="text-center text-gray-500 py-10">
          No transactions yet
        </p>
      ) : (
        <table className="w-full text-left">

          <thead>
            <tr className="border-b border-gray-400">
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Notes</th>
            </tr>
          </thead>

          <tbody>
            {sortedTransactions.map(transaction => (
              <tr
                key={transaction.id}
                className="border-b border-gray-300 hover:bg-white/30"
              >
                <td className="p-3">
                  {transaction.title}
                </td>

                <td className="p-3">
                  {transaction.category}
                </td>

                <td className="p-3">
                  {transaction.date}
                </td>

                <td
                  className="p-3 font-semibold whitespace-nowrap"
                  style={{
                    color: transaction.type === 'income'
                      ? '#145B40'
                      : '#661C1C'
                  }}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {transaction.amount.toLocaleString('pl-PL', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })} PLN
                </td>

                <td className="p-3">
                  {transaction.notes || '—'}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  )
}

export default TransactionTable