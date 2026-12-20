import {
  LayoutDashboard,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  ChartColumn,
  Target,
  Award
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen shrink-0 p-4 flex flex-col">
      <SidebarLogo />

      <nav className="bg-[#D6D6D6] rounded-2xl p-4 flex-1">
        <SidebarHeader title="OVERVIEW" />

        <SidebarTab title="Dashboard" icon={LayoutDashboard} path="/" />
        <SidebarTab title="Income" icon={ArrowDownLeft} color="#145B40" path="/income" />
        <SidebarTab title="Expenses" icon={ArrowUpRight} color="#661C1C" path="/expenses" />
        <SidebarTab title="History" icon={History} path="/history" />
        <SidebarTab title="Annual Overview" icon={ChartColumn} path="/annual-overview" />

        <div className="mt-10">
          <SidebarHeader title="SAVINGS" />

          <SidebarTab title="Savings Goals" icon={Target} path="/savings-goals" />
          <SidebarTab title="Achieved Goals" icon={Award} path="/achieved-goals" />
        </div>
      </nav>
    </aside>
  )
}

function SidebarLogo() {
  return (
    <h1 className="font-serif text-4xl text-[#101632] px-4 mb-4">
      FINORA
    </h1>
  )
}

type SidebarHeaderProps = {
  title: string
}

function SidebarHeader({ title }: SidebarHeaderProps) {
  return (
    <h2 className="text-sm font-semibold text-[#101632] mb-3">
      {title}
    </h2>
  )
}

type SidebarTabProps = {
  title: string
  icon: LucideIcon
  color?: string
  path: string
}

function SidebarTab({
  title,
  icon: Icon,
  color = '#101632',
  path
}: SidebarTabProps) {
  return (
    <NavLink
      to={path}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 w-full px-3 py-3
        rounded-xl text-sm transition-colors
        hover:bg-white/50
        ${isActive ? 'bg-white/70 font-semibold' : ''}`
      }
      style={{ color }}
    >
      <Icon size={20} />
      <span>{title}</span>
    </NavLink>
  )
}
export default Sidebar