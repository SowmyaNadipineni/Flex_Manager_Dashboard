export interface Review {
  id: number
  type: "host-to-guest" | "guest-to-host"
  status: "published" | "pending" | "rejected"
  rating: number | null
  comment: string
  categories: {
    [key: string]: number
  }
  submittedAt: Date
  guestName: string
  property: string
  channel: string
  isApproved: boolean
  isSelected: boolean
}

export interface ReviewFilters {
  property?: string
  status?: string
  rating?: number
  dateRange?: {
    from: Date
    to: Date
  }
}
