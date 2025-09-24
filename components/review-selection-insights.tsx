"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Eye, Star, AlertTriangle, CheckCircle2 } from "lucide-react"
import type { Review } from "@/types/review"

interface ReviewSelectionInsightsProps {
  reviews: Review[]
}

export function ReviewSelectionInsights({ reviews }: ReviewSelectionInsightsProps) {
  // Calculate insights
  const totalReviews = reviews.length
  const selectedForDisplay = reviews.filter((r) => r.isSelected).length
  const highRatingSelected = reviews.filter((r) => r.isSelected && (r.rating || 0) >= 8).length
  const pendingReviews = reviews.filter((r) => r.status === "pending").length

  // Property-specific insights
  const propertyInsights = reviews.reduce(
    (acc, review) => {
      const property = review.property.split(" - ")[0] || review.property
      if (!acc[property]) {
        acc[property] = {
          total: 0,
          selected: 0,
          avgRating: 0,
          ratings: [],
        }
      }
      acc[property].total += 1
      if (review.isSelected) acc[property].selected += 1
      if (review.rating) acc[property].ratings.push(review.rating)
      return acc
    },
    {} as Record<string, { total: number; selected: number; avgRating: number; ratings: number[] }>,
  )

  // Calculate averages
  Object.keys(propertyInsights).forEach((property) => {
    const ratings = propertyInsights[property].ratings
    propertyInsights[property].avgRating =
      ratings.length > 0 ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length : 0
  })

  const selectionRate = totalReviews > 0 ? (selectedForDisplay / totalReviews) * 100 : 0
  const qualityScore = selectedForDisplay > 0 ? (highRatingSelected / selectedForDisplay) * 100 : 0

  // Recommendations
  const getRecommendations = () => {
    const recommendations = []

    if (selectionRate < 30) {
      recommendations.push({
        type: "low-selection",
        message: "Consider selecting more reviews to showcase guest experiences",
        action: "Increase selection rate",
      })
    }

    if (pendingReviews > 0) {
      recommendations.push({
        type: "pending",
        message: `${pendingReviews} reviews need your attention`,
        action: "Review pending items",
      })
    }

    if (qualityScore < 70) {
      recommendations.push({
        type: "quality",
        message: "Focus on selecting higher-rated reviews for better impression",
        action: "Improve quality score",
      })
    }

    return recommendations
  }

  const recommendations = getRecommendations()

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selection Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectionRate.toFixed(1)}%</div>
            <Progress value={selectionRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {selectedForDisplay} of {totalReviews} reviews
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{qualityScore.toFixed(1)}%</div>
            <Progress value={qualityScore} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">High-rated selections</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Actions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingReviews}</div>
            <p className="text-xs text-muted-foreground">Reviews need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Public Display</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectedForDisplay}</div>
            <p className="text-xs text-muted-foreground">Reviews visible to guests</p>
          </CardContent>
        </Card>
      </div>

      {/* Property Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Property Selection Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(propertyInsights).map(([property, insights]) => {
              const selectionRate = (insights.selected / insights.total) * 100
              return (
                <div key={property} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{property}</div>
                    <div className="text-sm text-muted-foreground">
                      {insights.selected} / {insights.total} selected ({selectionRate.toFixed(0)}%)
                    </div>
                    <Progress value={selectionRate} className="mt-2 w-32" />
                  </div>
                  <div className="flex items-center gap-2">
                    {insights.avgRating > 0 && (
                      <>
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold">{insights.avgRating.toFixed(1)}</span>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{rec.message}</p>
                    <Badge variant="secondary" className="mt-1">
                      {rec.action}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
