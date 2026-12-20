import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts'

import { useTransactions } from '../context/TransactionContext'

function FinancialChart() {
  const {
    totalIncome,
    totalExpenses,
    savings
  } = useTransactions()

  const data = [
    {
      name: 'Income',
      amount: totalIncome,
      color: '#258E77'
    },
    {
      name: 'Expenses',
      amount: totalExpenses,
      color: '#DB827B'
    },
    {
      name: 'Savings',
      amount: savings,
      color: '#7196C9'
    }
  ]

  return (
    <div className="bg-[#D6D6D6] rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">
        Financial Overview
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="amount"
            radius={[8, 8, 0, 0]}
            barSize={50}
          >
            {data.map(entry => (
              <Cell
                key={entry.name}
                fill={entry.color}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FinancialChart