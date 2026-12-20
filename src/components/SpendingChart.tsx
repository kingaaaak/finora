import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Food', value: 1200 },
  { name: 'Shopping', value: 800 },
  { name: 'Transport', value: 400 },
  { name: 'Entertainment', value: 350 },
  { name: 'Other', value: 250 }
]

const COLORS = [
  '#258E77',
  '#94B8B1',
  '#E5B35B',
  '#7196C9',
  '#A18BC9'
]

function SpendingChart() {
  return (
    <div className="bg-[#D6D6D6] rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">
        Spending by Category
      </h2>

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
    </div>
  )
}

export default SpendingChart