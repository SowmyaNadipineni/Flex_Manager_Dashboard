"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { Filter, X, CalendarIcon, Star, MessageCircle, TrendingUp, RotateCcw } from "lucide-react"
import { format } from "date-fns"
import type { ReviewFilters } from "@/types/review"

interface AdvancedFiltersProps {
  filters: ReviewFilters
  onFiltersChange: (filters: ReviewFilters) => void
  onReset: () => void
}

export function AdvancedFilters({ filters, onFiltersChange, onReset }: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({
    from: filters.dateRange?.from,
    to: filters.dateRange?.to,
  })

  const updateFilter = (key: keyof ReviewFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearDateRange = () => {
    setDateRange({ from: undefined, to: undefined })
    updateFilter("dateRange", undefined)
  }

  const applyDateRange = () => {
    if (dateRange.from) {
      updateFilter("dateRange", dateRange)
    }
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filters.property) count++
    if (filters.status) count++
    if (filters.rating) count++
    if (filters.dateRange) count++
    return count
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Advanced Filters
            {getActiveFilterCount() > 0 && (
              <Badge variant="secondary" className="ml-2">
                {getActiveFilterCount()} active
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onReset}
              className="gap-2 bg-transparent"
              disabled={getActiveFilterCount() === 0}
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? "Collapse" : "Expand"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Basic Filters - Always Visible */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Property</label>
            <Select
              value={filters.property || "all"}
              onValueChange={(value) => updateFilter("property", value === "all" ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Properties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Properties</SelectItem>
                <SelectItem value="shoreditch">Shoreditch Heights</SelectItem>
                <SelectItem value="brick">Brick Lane Loft</SelectItem>
                <SelectItem value="oxford">Oxford Street Studio</SelectItem>
                <SelectItem value="camden">Camden Market Flat</SelectItem>
                <SelectItem value="covent">Covent Garden Suite</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Status</label>
            <Select
              value={filters.status || "all"}
              onValueChange={(value) => updateFilter("status", value === "all" ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Minimum Rating</label>
            <Select
              value={filters.rating?.toString() || "any"}
              onValueChange={(value) => updateFilter("rating", value === "any" ? undefined : Number.parseFloat(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Rating</SelectItem>
                <SelectItem value="9">9+ Excellent</SelectItem>
                <SelectItem value="8">8+ Very Good</SelectItem>
                <SelectItem value="7">7+ Good</SelectItem>
                <SelectItem value="6">6+ Fair</SelectItem>
                <SelectItem value="5">5+ Average</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Advanced Filters - Expandable */}
        {isExpanded && (
          <div className="space-y-6 border-t border-border pt-6">
            {/* Date Range Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Date Range</label>
              <div className="flex items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="gap-2 bg-transparent">
                      <CalendarIcon className="h-4 w-4" />
                      {dateRange.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(dateRange.from, "LLL dd, y")
                        )
                      ) : (
                        "Select date range"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange.from}
                      selected={{ from: dateRange.from, to: dateRange.to }}
                      onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                      numberOfMonths={2}
                    />
                    <div className="flex items-center justify-between p-3 border-t border-border">
                      <Button variant="ghost" size="sm" onClick={clearDateRange}>
                        Clear
                      </Button>
                      <Button size="sm" onClick={applyDateRange}>
                        Apply
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

                {filters.dateRange && (
                  <Button variant="ghost" size="sm" onClick={clearDateRange}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Quick Filter Buttons */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Quick Filters</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={filters.rating === 9 ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateFilter("rating", filters.rating === 9 ? undefined : 9)}
                  className="gap-2"
                >
                  <Star className="h-4 w-4" />
                  Excellent (9+)
                </Button>

                <Button
                  variant={filters.status === "pending" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateFilter("status", filters.status === "pending" ? undefined : "pending")}
                  className="gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Needs Review
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date()
                    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
                    updateFilter("dateRange", { from: lastWeek, to: today })
                    setDateRange({ from: lastWeek, to: today })
                  }}
                  className="gap-2"
                >
                  <TrendingUp className="h-4 w-4" />
                  Last 7 Days
                </Button>
              </div>
            </div>

            {/* Category Filters */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Categories to Highlight</label>
              <div className="grid md:grid-cols-2 gap-3">
                {["cleanliness", "communication", "location", "value", "respect_house_rules", "accuracy"].map(
                  (category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox id={category} />
                      <label htmlFor={category} className="text-sm text-foreground capitalize cursor-pointer">
                        {category.replace("_", " ")}
                      </label>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
