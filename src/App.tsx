import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Income from './pages/Income'
import Expenses from './pages/Expenses'
import History from './pages/History'
import AnnualOverview from './pages/AnnualOverview'
import SavingsGoals from './pages/SavingsGoals'
import AchievedGoals from './pages/AchievedGoals'

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-[#ACB9BF]">
        <Sidebar />

        <main className="flex-1 min-w-0 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/income" element={<Income />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/history" element={<History />} />
            <Route path="/annual-overview" element={<AnnualOverview />} />
            <Route path="/savings-goals" element={<SavingsGoals />} />
            <Route path="/achieved-goals" element={<AchievedGoals />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App