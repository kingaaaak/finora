import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

import { useTransactions } from '../context/TransactionContext'

const COLORS = [
  '#258E77',
  '#94B8B1',
  '#E5B35B',
  '#7196C9',
  '#A18BC9',
  '#DB827B',
  '#587C99'
]

function SpendingChart() {
  const { transactions } = useTransactions()

  const expenses = transactions.filter(
    t => t.type === 'expense'
  )

  const groupedExpenses = expenses.reduce(
    (result, transaction) => {
      const category = transaction.category

      result[category] =
        (result[category] || 0) +
        Math.round(transaction.amount * 100)

      return result
    },
    Object.create(null) as Record<string, number>
  )

  const data = Object.entries(groupedExpenses).map(
    ([name, value]) => ({
      name,
      value: value / 100
    })
  )

  return (
    <div className="bg-[#D6D6D6] rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">
        Spending by Category
      </h2>

      {data.length === 0 ? (
        <div className="h-[300px] flex items-center
                        justify-center text-gray-500">
          No expenses yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default SpendingChart