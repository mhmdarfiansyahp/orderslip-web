export interface Business {
  id: string
  name: string
  address: string | null
  businessType: string | null
  accentColor: string | null
  slipPrefix: string
  lastSlipNumber: number
  footerText: string | null
  hasLogo: boolean
}

export type SaveBusiness = Pick<
  Business,
  'name' | 'address' | 'businessType' | 'accentColor' | 'slipPrefix' | 'footerText'
>
