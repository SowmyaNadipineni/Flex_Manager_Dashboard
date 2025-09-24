import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Star, Calendar, MapPin, User } from "lucide-react"
import type { Review } from "@/types/review"
import { format } from "date-fns"

interface ReviewCardProps {
  review: Review
  onSelectionChange?: (isSelected: boolean) => void
  showControls?: boolean
}

export function ReviewCard({ review, onSelectionChange, showControls = false }: ReviewCardProps) {
  const renderStars = (rating: number | null) => {
    if (!rating) return <span className="text-muted-foreground">No rating</span>

    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : i < rating
                  ? "fill-yellow-200 text-yellow-400"
                  : "text-gray-300"
            }`}
          />
        ))}
        <span className="text-sm font-medium ml-1">{rating.toFixed(1)}</span>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className={`transition-all ${review.isSelected ? "ring-2 ring-primary" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium text-foreground">{review.guestName}</span>
            </div>
            <Badge variant="outline" className={getStatusColor(review.status)}>
              {review.status}
            </Badge>
            <Badge variant="secondary">{review.channel}</Badge>
          </div>

          {showControls && onSelectionChange && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Display on website</span>
              <Switch checked={review.isSelected} onCheckedChange={onSelectionChange} />
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{review.property}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(review.submittedAt), "MMM dd, yyyy")}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            {renderStars(review.rating)}
            <Badge variant={review.type === "guest-to-host" ? "default" : "secondary"}>
              {review.type === "guest-to-host" ? "Guest Review" : "Host Review"}
            </Badge>
          </div>

          <p className="text-foreground leading-relaxed">{review.comment}</p>

          {Object.keys(review.categories).length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">Category Ratings</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(review.categories).map(([category, rating]) => (
                  <div key={category} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{category.replace("_", " ")}</span>
                    <span className="font-medium text-foreground">{rating}/10</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
