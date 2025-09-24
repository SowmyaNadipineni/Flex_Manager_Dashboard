"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, XCircle, Star, Eye, EyeOff, MoreHorizontal } from "lucide-react"
import type { Review } from "@/types/review"

interface BulkActionsProps {
  reviews: Review[]
  selectedReviewIds: number[]
  onSelectionChange: (reviewIds: number[]) => void
  onBulkUpdate: (reviewIds: number[], updates: Partial<Review>) => void
}

export function BulkActions({ reviews, selectedReviewIds, onSelectionChange, onBulkUpdate }: BulkActionsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const selectedReviews = reviews.filter((r) => selectedReviewIds.includes(r.id))
  const allSelected = selectedReviewIds.length === reviews.length
  const someSelected = selectedReviewIds.length > 0 && selectedReviewIds.length < reviews.length

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange([])
    } else {
      onSelectionChange(reviews.map((r) => r.id))
    }
  }

  const handleBulkAction = (action: string) => {
    if (selectedReviewIds.length === 0) return

    switch (action) {
      case "approve":
        onBulkUpdate(selectedReviewIds, { status: "published", isApproved: true })
        break
      case "reject":
        onBulkUpdate(selectedReviewIds, { status: "rejected", isApproved: false })
        break
      case "select-display":
        onBulkUpdate(selectedReviewIds, { isSelected: true })
        break
      case "unselect-display":
        onBulkUpdate(selectedReviewIds, { isSelected: false })
        break
      case "pending":
        onBulkUpdate(selectedReviewIds, { status: "pending" })
        break
    }

    // Clear selection after action
    onSelectionChange([])
  }

  const getSelectionStats = () => {
    const selected = selectedReviews.filter((r) => r.isSelected).length
    const approved = selectedReviews.filter((r) => r.isApproved).length
    const pending = selectedReviews.filter((r) => r.status === "pending").length

    return { selected, approved, pending }
  }

  const stats = getSelectionStats()

  if (selectedReviewIds.length === 0 && !isExpanded) {
    return (
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected
                }}
                onCheckedChange={handleSelectAll}
              />
              <span className="text-sm text-muted-foreground">Select reviews for bulk actions</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="py-4">
        <div className="space-y-4">
          {/* Selection Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected
                }}
                onCheckedChange={handleSelectAll}
              />
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{selectedReviewIds.length} selected</span>
                <Badge variant="secondary">{stats.selected} displaying</Badge>
                <Badge variant="outline">{stats.approved} approved</Badge>
                {stats.pending > 0 && <Badge variant="destructive">{stats.pending} pending</Badge>}
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => onSelectionChange([])}>
              Clear Selection
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="outline" onClick={() => handleBulkAction("select-display")} className="gap-2">
              <Eye className="h-4 w-4" />
              Show on Website
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkAction("unselect-display")}
              className="gap-2 bg-transparent"
            >
              <EyeOff className="h-4 w-4" />
              Hide from Website
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkAction("approve")}
              className="gap-2 bg-transparent"
            >
              <CheckCircle className="h-4 w-4" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkAction("reject")}
              className="gap-2 bg-transparent"
            >
              <XCircle className="h-4 w-4" />
              Reject
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkAction("pending")}
              className="gap-2 bg-transparent"
            >
              <Star className="h-4 w-4" />
              Mark Pending
            </Button>
          </div>

          {/* Advanced Actions */}
          {isExpanded && (
            <div className="border-t border-border pt-4 space-y-3">
              <h4 className="text-sm font-medium text-foreground">Advanced Actions</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground">Change Status</label>
                  <Select onValueChange={(value) => handleBulkAction(value)}>
                    <SelectTrigger className="h-8">
                      <SelectValue placeholder="Select status..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="approve">Published</SelectItem>
                      <SelectItem value="pending">Pending Review</SelectItem>
                      <SelectItem value="reject">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
