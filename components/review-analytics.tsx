"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Star, Calendar, AlertTriangle, CheckCircle } from "lucide-react"
import type { Review } from "@/types/review"

interface ReviewAnalyticsProps {
  reviews: Review[]
}

export function ReviewAnalytics({ reviews }: ReviewAnalyticsProps) {
  // Calculate analytics
  const totalReviews = reviews.length
  const selectedReviews = reviews.filter((r) => r.isSelected).length
  const pendingReviews = reviews.filter((r) => r.status === "pending").length
  const averageRating = reviews.reduce((acc, r) => acc + (r.rating || 0), 0) / reviews.length || 0

  // Recent trends (last 30 days vs previous 30 days)
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)

  const recentReviews = reviews.filter((r) => new Date(r.submittedAt) >= thirtyDaysAgo)
  const previousReviews = reviews.filter(
    (r) => new Date(r.submittedAt) >= sixtyDaysAgo && new Date(r.submittedAt) < thirtyDaysAgo,
  )

  const recentAverage = recentReviews.reduce((acc, r) => acc + (r.rating || 0), 0) / recentReviews.length || 0
  const previousAverage = previousReviews.reduce((acc, r) => acc + (r.rating || 0), 0) / previousReviews.length || 0
  const ratingTrend = recentAverage - previousAverage

  // Category breakdown
  const categoryStats = reviews.reduce(
    (acc, review) => {
      Object.entries(review.categories).forEach(([category, rating]) => {
        if (!acc[category]) {
          acc[category] = { total: 0, count: 0 }
        }
        acc[category].total += rating
        acc[category].count += 1
      })
      return acc
    },
    {} as Record<string, { total: number; count: number }>,
  )

  const categoryAverages = Object.entries(categoryStats)
    .map(([category, stats]) => ({
      category: category.replace("_", " "),
      average: stats.total / stats.count,
      count: stats.count,
    }))
    .sort((a, b) => b.average - a.average)

  // Property performance
  const propertyStats = reviews.reduce(
    (acc, review) => {
      if (!acc[review.property]) {
        acc[review.property] = { ratings: [], count: 0, selected: 0 }
      }
      if (review.rating) acc[review.property].ratings.push(review.rating)
      acc[review.property].count += 1
      if (review.isSelected) acc[review.property].selected += 1
      return acc
    },
    {} as Record<string, { ratings: number[]; count: number; selected: number }>,
  )

  const propertyPerformance = Object.entries(propertyStats)
    .map(([property, stats]) => ({
      property: property.split(" - ")[0] || property,
      average: stats.ratings.reduce((acc, r) => acc + r, 0) / stats.ratings.length || 0,
      count: stats.count,
      selectionRate: (stats.selected / stats.count) * 100,
    }))
    .sort((a, b) => b.average - a.average)

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selection Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalReviews > 0 ? Math.round((selectedReviews / totalReviews) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              {selectedReviews} of {totalReviews} reviews selected
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
              <div className="flex items-center gap-1">
                {ratingTrend > 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : ratingTrend < 0 ? (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                ) : null}
                {ratingTrend !== 0 && (
                  <span className={`text-xs ${ratingTrend > 0 ? "text-green-500" : "text-red-500"}`}>
                    {Math.abs(ratingTrend).toFixed(1)}
                  </span>
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">vs previous 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingReviews}</div>
            <p className="text-xs text-muted-foreground">Need moderation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentReviews.length}</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Category Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categoryAverages.slice(0, 6).map((category) => (
              <div key={category.category} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-sm font-medium capitalize min-w-24">{category.category}</span>
                  <Progress value={(category.average / 10) * 100} className="flex-1" />
                </div>
                <div className="flex items-center gap-2 min-w-16 justify-end">
                  <span className="text-sm font-bold">{category.average.toFixed(1)}</span>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Property Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Property Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {propertyPerformance.slice(0, 5).map((property) => (
              <div
                key={property.property}
                className="flex items-center justify-between p-3 border border-border rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-medium text-foreground">{property.property}</div>
                  <div className="text-sm text-muted-foreground">
                    {property.count} reviews • {property.selectionRate.toFixed(0)}% selected
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{property.average.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
