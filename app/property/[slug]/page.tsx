"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  MapPin,
  Star,
  Wifi,
  Car,
  Utensils,
  Waves,
  Dumbbell,
  ShieldCheck,
  ArrowLeft,
  Users,
  Bed,
  Bath,
} from "lucide-react"
import Link from "next/link"
import { ReviewCard } from "@/components/review-card"
import type { Review } from "@/types/review"

interface PropertyPageProps {
  params: { slug: string }
}

// Mock property data
const propertyData = {
  "shoreditch-heights": {
    name: "2B N1 A - 29 Shoreditch Heights",
    address: "29 Shoreditch High Street, London E1 6PH",
    rating: 4.8,
    reviewCount: 127,
    price: 245,
    description:
      "Modern two-bedroom apartment in the heart of trendy Shoreditch. Perfect for business travelers and city explorers looking for a premium stay with easy access to London's vibrant nightlife and cultural attractions.",
    features: {
      bedrooms: 2,
      bathrooms: 1,
      maxGuests: 4,
    },
    amenities: [
      { icon: Wifi, label: "High-speed WiFi" },
      { icon: Utensils, label: "Full Kitchen" },
      { icon: Car, label: "Parking Available" },
      { icon: Dumbbell, label: "Gym Access" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: Waves, label: "Air Conditioning" },
    ],
    images: [
      "/modern-city-living.png",
      "/stylish-bedroom-with-natural-light.jpg",
      "/contemporary-kitchen-with-modern-appliances.jpg",
      "/bathroom-with-premium-fixtures.jpg",
    ],
  },
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  const property = propertyData[params.slug as keyof typeof propertyData]

  useEffect(() => {
    fetchSelectedReviews()
  }, [])

  const fetchSelectedReviews = async () => {
    try {
      const response = await fetch(`/api/reviews/hostaway?property=${params.slug}`)
      const data = await response.json()

      if (data.status === "success") {
        // Only show selected reviews for public display
        const selectedReviews = data.result.filter((review: Review) => review.isSelected)
        setReviews(selectedReviews)
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
          <Link href="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-5 w-5" />
              <Building2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">Flex Living</span>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline">Manager View</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Property Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{property.name}</h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{property.address}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">{property.rating}</span>
                  <span>({property.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-foreground">£{property.price}</div>
              <div className="text-sm text-muted-foreground">per night</div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.features.bedrooms} bedrooms</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.features.bathrooms} bathroom</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>Up to {property.features.maxGuests} guests</span>
            </div>
          </div>
        </div>

        {/* Property Images */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <img
              src={property.images[0] || "/placeholder.svg"}
              alt={property.name}
              className="w-full h-80 object-cover rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {property.images.slice(1).map((image, index) => (
              <img
                key={index}
                src={image || "/placeholder.svg"}
                alt={`Property view ${index + 2}`}
                className="w-full h-36 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About this property</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{property.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <amenity.icon className="h-5 w-5 text-primary" />
                      <span className="text-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Guest Reviews
                  <Badge variant="secondary">{reviews.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="text-muted-foreground mt-2">Loading reviews...</p>
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-8">
                    <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No reviews available yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <ReviewCard key={review.id} review={review} showControls={false} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Book this property</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">£{property.price}</div>
                  <div className="text-sm text-muted-foreground">per night</div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    Check Availability
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Contact Host
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>No booking fees • Free cancellation</p>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Property rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-foreground">{property.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Total reviews</span>
                    <span className="font-medium text-foreground">{property.reviewCount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
