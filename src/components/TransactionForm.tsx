import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  incomeCategories,
  expenseCategories
} from '../constants/categories'

import type {
  Transaction,
  TransactionType
} from '../types/Transaction'
import { useTransactions } from '../context/TransactionContext'
type TransactionFormProps = {
  type: TransactionType
  onClose: () => void
}

function TransactionForm({
  type,
  onClose
}: TransactionFormProps) {
  const { addTransaction } = useTransactions()
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  const [date, setDate] = useState(
    new Date().toLocaleDateString('sv-SE')
  )

  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  const isIncome = type === 'income'

  const categories = isIncome
    ? incomeCategories
    : expenseCategories

  const color = isIncome
    ? '#145B40'
    : '#661C1C'

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required.')
      return
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError('Amount must be greater than zero.')
      return
    }

    if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
      setError('Enter an amount with up to two decimal places.')
      return
    }

    if (!category) {
      setError('Please select a category.')
      return
    }

    if (!date) {
      setError('Please select a date.')
      return
    }

    const transaction: Transaction = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
      notes: notes.trim()
    }

    const success = addTransaction(transaction)

    if (!success) {
      setError('Insufficient available funds.')
      return
    }

onClose()
  }

  const inputStyle =
    'w-full bg-white rounded-lg p-3 border border-gray-300 focus:outline-none focus:border-[#101632]'

  return (
    <div className="p-6 w-full">

      <h2
        className="text-2xl font-semibold mb-6"
        style={{ color }}
      >
        Add {type}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
        noValidate
      >

        <div>
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            className={inputStyle}
            type="text"
            placeholder={
              isIncome
                ? 'e.g. Monthly salary'
                : 'e.g. Grocery shopping'
            }
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="amount">Amount (PLN) *</label>
          <input
            id="amount"
            className={inputStyle}
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="category">Category *</label>

          <select
            id="category"
            className={inputStyle}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date">Date *</label>
          <input
            id="date"
            className={inputStyle}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            className={inputStyle}
            rows={3}
            placeholder="Add a note..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="bg-red-100 text-red-800
                       rounded-lg p-3"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{ backgroundColor: color }}
          className="text-white rounded-xl p-3
                     hover:opacity-80 cursor-pointer"
        >
          Save {type}
        </button>

      </form>
    </div>
  )
}

export default TransactionForm