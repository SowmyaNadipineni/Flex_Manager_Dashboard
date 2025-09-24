# Flex Living Reviews Dashboard

A comprehensive review management system for Flex Living properties, built with Next.js and featuring Hostaway API integration.

## Features

### Core Functionality
- **Hostaway API Integration**: Fetches and normalizes review data from sandbox environment
- **Manager Dashboard**: Full-featured interface for review management and moderation
- **Property Display**: Public-facing property pages with curated review sections
- **Review Selection System**: Advanced controls for choosing which reviews appear publicly

### Advanced Features
- **Smart Filtering**: Filter by property, status, rating, date range, and categories
- **Bulk Operations**: Select and update multiple reviews simultaneously
- **Analytics Dashboard**: Performance insights and trend analysis
- **Selection Insights**: Recommendations for optimizing review display strategy

## Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui component library
- **API Integration**: RESTful endpoints with normalization layer
- **Styling**: Custom design tokens matching hospitality brand aesthetics

## API Implementation

### GET /api/reviews/hostaway
Fetches and filters reviews from Hostaway API (mocked for demo)
- Query parameters: `property`, `status`, `rating`
- Returns normalized review data with selection status

### PATCH /api/reviews/hostaway  
Updates review selection and approval status
- Body: `{ reviewId, isSelected, isApproved }`
- Handles bulk operations for manager workflow

### GET /api/reviews/google
Exploration endpoint for Google Reviews integration
- Returns feasibility analysis and implementation recommendations
- Demonstrates API research capabilities

## Key Design Decisions

### Data Normalization
- Converts Hostaway API format to consistent internal schema
- Adds computed fields for selection and approval status
- Maintains category-based rating breakdown

### Manager Workflow
- Separate approval and selection states for flexible content management
- Bulk operations for efficient review processing
- Analytics provide data-driven insights for selection optimization

### Public Display Logic
- Only shows manager-selected AND approved reviews
- Maintains brand quality while showcasing guest experiences
- Property-specific filtering ensures relevant content

## Google Reviews Integration Findings

**Feasibility**: Possible but with limitations
- Google Places API requires business verification for property listings
- Residential properties may have limited review data coverage
- API rate limiting affects real-time integration capabilities

**Recommendation**: Focus on existing Hostaway integration as primary source, with Google Reviews as supplementary data when available.

## Installation & Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Access dashboard at `http://localhost:3000/dashboard`

## Environment Variables

\`\`\`env
# Hostaway API (demo values)
HOSTAWAY_ACCOUNT_ID=61148
HOSTAWAY_API_KEY=f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152
\`\`\`

## Project Structure

- `/app` - Next.js app router pages and API routes
- `/components` - Reusable UI components and review management features  
- `/types` - TypeScript interfaces and data models
- `/public` - Static assets and property images
# Flex_Manager_Dashboard
