import { NextResponse } from "next/server"

// Mock data based on the Hostaway API structure
const mockReviews = [
  {
    id: 7453,
    type: "host-to-guest",
    status: "published",
    rating: null,
    publicReview: "Shane and family are wonderful! Would definitely host again :)",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "respect_house_rules", rating: 10 },
    ],
    submittedAt: "2020-08-21 22:45:14",
    guestName: "Shane Finkelstein",
    listingName: "2B N1 A - 29 Shoreditch Heights",
  },
  {
    id: 7454,
    type: "guest-to-host",
    status: "published",
    rating: 9.5,
    publicReview:
      "Amazing stay in the heart of Shoreditch. The apartment was spotless and the host was incredibly responsive. Perfect location for exploring London!",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 9 },
      { category: "location", rating: 10 },
      { category: "value", rating: 9 },
    ],
    submittedAt: "2024-01-15 14:30:22",
    guestName: "Emma Thompson",
    listingName: "2B N1 A - 29 Shoreditch Heights",
  },
  {
    id: 7455,
    type: "guest-to-host",
    status: "published",
    rating: 8.5,
    publicReview:
      "Great apartment with modern amenities. Only minor issue was the noise from the street, but overall a fantastic experience.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 8 },
      { category: "location", rating: 9 },
      { category: "value", rating: 8 },
    ],
    submittedAt: "2024-01-20 09:15:33",
    guestName: "Marcus Johnson",
    listingName: "1B E2 B - 45 Brick Lane Loft",
  },
  {
    id: 7456,
    type: "guest-to-host",
    status: "pending",
    rating: 7.0,
    publicReview: "Decent place but could use some updates. WiFi was slow and the shower pressure was weak.",
    reviewCategory: [
      { category: "cleanliness", rating: 7 },
      { category: "communication", rating: 8 },
      { category: "location", rating: 8 },
      { category: "value", rating: 6 },
    ],
    submittedAt: "2024-01-22 16:45:11",
    guestName: "Sarah Chen",
    listingName: "Studio W1C - 12 Oxford Street",
  },
]

// Normalize review data
function normalizeReview(review: any) {
  return {
    id: review.id,
    type: review.type,
    status: review.status,
    rating: review.rating,
    comment: review.publicReview,
    categories: review.reviewCategory.reduce((acc: any, cat: any) => {
      acc[cat.category] = cat.rating
      return acc
    }, {}),
    submittedAt: new Date(review.submittedAt),
    guestName: review.guestName,
    property: review.listingName,
    channel: "Hostaway",
    isApproved: review.status === "published",
    isSelected: Math.random() > 0.5, // Random selection for demo
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const property = searchParams.get("property")
    const status = searchParams.get("status")
    const rating = searchParams.get("rating")

    // In a real implementation, you would call the Hostaway API here
    // const response = await fetch(`https://api.hostaway.com/v1/reviews?accountId=61148`, {
    //   headers: {
    //     'Authorization': `Bearer f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152`,
    //     'Content-Type': 'application/json'
    //   }
    // })

    let filteredReviews = mockReviews

    // Apply filters
    if (property) {
      filteredReviews = filteredReviews.filter((review) =>
        review.listingName.toLowerCase().includes(property.toLowerCase()),
      )
    }

    if (status) {
      filteredReviews = filteredReviews.filter((review) => review.status === status)
    }

    if (rating) {
      const minRating = Number.parseFloat(rating)
      filteredReviews = filteredReviews.filter((review) => review.rating && review.rating >= minRating)
    }

    const normalizedReviews = filteredReviews.map(normalizeReview)

    return NextResponse.json({
      status: "success",
      result: normalizedReviews,
      total: normalizedReviews.length,
    })
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ status: "error", message: "Failed to fetch reviews" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { reviewId, isSelected, isApproved } = await request.json()

    // In a real implementation, you would update the review status in your database
    console.log(`Updating review ${reviewId}:`, { isSelected, isApproved })

    return NextResponse.json({
      status: "success",
      message: "Review updated successfully",
    })
  } catch (error) {
    console.error("Error updating review:", error)
    return NextResponse.json({ status: "error", message: "Failed to update review" }, { status: 500 })
  }
}
