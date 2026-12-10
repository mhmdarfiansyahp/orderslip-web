export interface MonthlyTotal {
  year: number
  month: number
  total: number
  slipCount: number
}

export interface TopItem {
  itemName: string
  unitName: string
  quantity: number
  amount: number
}

export interface UnpaidSlip {
  id: string
  number: string
  slipDate: string
  contactName: string
  total: number
}

export interface DashboardSummary {
  year: number
  month: number
  unpaidTotal: number
  unpaidCount: number
  monthTotal: number
  monthSlipCount: number
  monthItemQuantity: number
  prevMonthItemQuantity: number
  last6Months: MonthlyTotal[]
  topItems: TopItem[]
  unpaidSlips: UnpaidSlip[]
}
