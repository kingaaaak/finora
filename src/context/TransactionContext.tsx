import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Transaction } from '../types/Transaction'

type TransactionContextType = {
  transactions: Transaction[]
  totalIncome: number
  totalExpenses: number
  totalBalance: number
  savings: number
  availableBalance: number
  addTransaction: (transaction: Transaction) => boolean
}

const TransactionContext =
  createContext<TransactionContextType | undefined>(undefined)

export function TransactionProvider({
  children
}: {
  children: ReactNode
}) {
  const [transactions, setTransactions] =
    useState<Transaction[]>([])

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Math.round(t.amount * 100), 0) / 100

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.round(t.amount * 100), 0) / 100

  const totalBalance =
    Math.round((totalIncome - totalExpenses) * 100) / 100

  const savings = 0

  const availableBalance =
    Math.round((totalBalance - savings) * 100) / 100

  function addTransaction(transaction: Transaction): boolean {
    if (
      !Number.isFinite(transaction.amount) ||
      transaction.amount <= 0
    ) {
      return false
    }

    if (
      transaction.type === 'expense' &&
      transaction.amount > availableBalance
    ) {
      return false
    }

    setTransactions(prev => [...prev, transaction])

    return true
  }

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        totalIncome,
        totalExpenses,
        totalBalance,
        savings,
        availableBalance,
        addTransaction
      }}
    >
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionContext)

  if (!context) {
    throw new Error(
      'useTransactions must be used within TransactionProvider'
    )
  }

  return context
}