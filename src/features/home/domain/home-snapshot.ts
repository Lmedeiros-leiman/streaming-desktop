export type HomeSummaryCard = {
  id: string
  title: string
  value: string
  description: string
}

export type HomeFocusItem = {
  id: string
  title: string
  description: string
}

export type HomeSnapshot = {
  headline: string
  supportingText: string
  summaryCards: HomeSummaryCard[]
  focusItems: HomeFocusItem[]
}
