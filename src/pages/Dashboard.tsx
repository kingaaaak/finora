import { useState } from 'react'
import {
  Wallet,
  Banknote,
  PiggyBank,
  Plus
} from 'lucide-react'

import BalanceCard from '../components/BalanceCard'
import SpendingChart from '../components/SpendingChart'
import FinancialChart from '../components/FinancialChart'
import TransactionForm from '../components/TransactionForm'
import Modal from '../components/Modal'

import type { TransactionType } from '../types/Transaction'
import { useTransactions } from '../context/TransactionContext'
function Dashboard() {

  const [modalType, setModalType] =
    useState<TransactionType | null>(null)

  const {
  totalBalance,
  savings,
  availableBalance
} = useTransactions()

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-semibold">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <BalanceCard
          title="Total balance"
          amount={totalBalance}
        />

        <BalanceCard
          title="Available balance"
          amount={availableBalance}
          color="#145B40"
        />

        <BalanceCard
          title="Savings"
          amount={savings}
          color="#345D85"
        />

      </div>

      <div className="flex flex-wrap justify-center gap-6">

        <button
          onClick={() => setModalType('income')}
          className="flex items-center gap-2
                     bg-[#D6D6D6] text-[#145B40]
                     px-6 py-3 rounded-xl
                     hover:bg-white/70 cursor-pointer"
        >
          <Plus size={20} />
          Add income
        </button>

        <button
          onClick={() => setModalType('expense')}
          className="flex items-center gap-2
                     bg-[#D6D6D6] text-[#661C1C]
                     px-6 py-3 rounded-xl
                     hover:bg-white/70 cursor-pointer"
        >
          <Plus size={20} />
          Add expense
        </button>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SpendingChart />
        <FinancialChart />
      </div>

      {modalType !== null && (
        <Modal onClose={() => setModalType(null)}>

          <TransactionForm
            type={modalType}
            onClose={() => setModalType(null)}
          />

        </Modal>
      )}

    </div>
  )
}

export default Dashboard