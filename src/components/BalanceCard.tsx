type BalanceCardProps = {
  title: string
  amount: number
  color?: string
}

function BalanceCard({
  title,
  amount,
  color = '#101632'
}: BalanceCardProps) {
  return (
    <div className="bg-[#D6D6D6] rounded-2xl p-6">

      <h2 className="text-sm mt-3">
        {title}
      </h2>

      <p className="text-2xl font-semibold mt-2"
         style={{ color }}>
        {amount.toLocaleString('pl-PL')} PLN
      </p>
    </div>
  )
}

export default BalanceCard