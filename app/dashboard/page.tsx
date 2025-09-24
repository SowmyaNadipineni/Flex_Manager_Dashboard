"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, Search, ArrowUpDown, BarChart3, CheckSquare } from "lucide-react"
import type { Review, ReviewFilters } from "@/types/review"
import { ReviewCard } from "@/components/review-card"
import { AdvancedFilters } from "@/components/advanced-filters"
import { ReviewAnalytics } from "@/components/review-analytics"
import { BulkActions } from "@/components/bulk-actions"
import { ReviewSelectionInsights } from "@/components/review-selection-insights"
import Link from "next/link"

export default function DashboardPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<ReviewFilters>({})
  const [sortBy, setSortBy] = useState<"date" | "rating" | "property">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [activeTab, setActiveTab] = useState<"reviews" | "analytics" | "insights">("reviews")
  const [selectedReviewIds, setSelectedReviewIds] = useState<number[]>([])

  useEffect(() => {
    fetchReviews()
  }, [filters])

  const fetchReviews = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.property) params.append("property", filters.property)
      if (filters.status) params.append("status", filters.status)
      if (filters.rating) params.append("rating", filters.rating.toString())

      const response = await fetch(`/api/reviews/hostaway?${params}`)
      const data = await response.json()

      if (data.status === "success") {
        setReviews(data.result)
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateReviewSelection = async (reviewId: number, isSelected: boolean) => {
    try {
      await fetch("/api/reviews/hostaway", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, isSelected }),
      })

      setReviews((prev) => prev.map((review) => (review.id === reviewId ? { ...review, isSelected } : review)))
    } catch (error) {
      console.error("Error updating review:", error)
    }
  }

  const handleBulkUpdate = async (reviewIds: number[], updates: Partial<Review>) => {
    try {
      // In a real app, you'd make API calls for each review
      await Promise.all(
        reviewIds.map((id) =>
          fetch("/api/reviews/hostaway", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reviewId: id, ...updates }),
          }),
        ),
      )

      setReviews((prev) => prev.map((review) => (reviewIds.includes(review.id) ? { ...review, ...updates } : review)))
    } catch (error) {
      console.error("Error updating reviews:", error)
    }
  }

  const resetFilters = () => {
    setFilters({})
    setSearchQuery("")
    setSelectedReviewIds([])
  }

  const filteredAndSortedReviews = reviews
    .filter((review) => {
      // Apply search filter
      if (
        searchQuery &&
        !review.comment.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !review.guestName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !review.property.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }

      // Apply date range filter
      if (filters.dateRange) {
        const reviewDate = new Date(review.submittedAt)
        if (filters.dateRange.from && reviewDate < filters.dateRange.from) return false
        if (filters.dateRange.to && reviewDate > filters.dateRange.to) return false
      }

      return true
    })
    .sort((a, b) => {
      let comparison = 0
      switch (sortBy) {
        case "date":
          comparison = new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
          break
        case "rating":
          comparison = (a.rating || 0) - (b.rating || 0)
          break
        case "property":
          comparison = a.property.localeCompare(b.property)
          break
      }
      return sortOrder === "asc" ? comparison : -comparison
    })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Manager Dashboard</h1>
                <p className="text-sm text-muted-foreground">Review performance and content management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-muted rounded-lg p-1">
                <Button
                  variant={activeTab === "reviews" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("reviews")}
                >
                  Reviews
                </Button>
                <Button
                  variant={activeTab === "analytics" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("analytics")}
                  className="gap-2"
                >
                  <BarChart3 className="h-4 w-4" />
                  Analytics
                </Button>
                <Button
                  variant={activeTab === "insights" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("insights")}
                  className="gap-2"
                >
                  <CheckSquare className="h-4 w-4" />
                  Selection
                </Button>
              </div>
              <Link href="/">
                <Button variant="outline">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {activeTab === "analytics" ? (
          <ReviewAnalytics reviews={reviews} />
        ) : activeTab === "insights" ? (
          <ReviewSelectionInsights reviews={reviews} />
        ) : (
          <div className="space-y-8">
            {/* Advanced Filters */}
            <AdvancedFilters filters={filters} onFiltersChange={setFilters} onReset={resetFilters} />

            {/* Bulk Actions */}
            <BulkActions
              reviews={filteredAndSortedReviews}
              selectedReviewIds={selectedReviewIds}
              onSelectionChange={setSelectedReviewIds}
              onBulkUpdate={handleBulkUpdate}
            />

            {/* Search and Sort Controls */}
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search reviews, guests, or properties..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
                      className="gap-2"
                    >
                      <ArrowUpDown className="h-4 w-4" />
                      {sortOrder === "asc" ? "Asc" : "Desc"}
                    </Button>
                    <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="rating">Rating</SelectItem>
                        <SelectItem value="property">Property</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Reviews ({filteredAndSortedReviews.length})</h2>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="text-muted-foreground mt-2">Loading reviews...</p>
                </div>
              ) : filteredAndSortedReviews.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">No reviews match your current filters.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredAndSortedReviews.map((review) => (
                    <div key={review.id} className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={selectedReviewIds.includes(review.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedReviewIds([...selectedReviewIds, review.id])
                          } else {
                            setSelectedReviewIds(selectedReviewIds.filter((id) => id !== review.id))
                          }
                        }}
                        className="mt-4"
                      />
                      <div className="flex-1">
                        <ReviewCard
                          review={review}
                          onSelectionChange={(isSelected) => updateReviewSelection(review.id, isSelected)}
                          showControls={true}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
