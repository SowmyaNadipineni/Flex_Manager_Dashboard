export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-muted rounded w-2/3"></div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="h-80 bg-muted rounded-lg"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-36 bg-muted rounded-lg"></div>
              <div className="h-36 bg-muted rounded-lg"></div>
              <div className="h-36 bg-muted rounded-lg"></div>
              <div className="h-36 bg-muted rounded-lg"></div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-32 bg-muted rounded-lg"></div>
              <div className="h-48 bg-muted rounded-lg"></div>
            </div>
            <div className="h-80 bg-muted rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
