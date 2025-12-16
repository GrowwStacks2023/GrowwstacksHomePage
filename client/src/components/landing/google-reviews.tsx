import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiGoogle } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";

interface GoogleReview {
  author_name: string;
  rating: number;
  relative_time_description: string;
  text: string;
  profile_photo_url?: string | null;
}

interface GoogleReviewsData {
  rating: number;
  totalReviews: number;
  reviews: GoogleReview[];
}

const avatarColors = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-cyan-500",
  "bg-indigo-500",
  "bg-pink-500",
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export function GoogleReviews() {
  const { ref, isVisible } = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  const { data: reviewsData, isLoading } = useQuery<GoogleReviewsData>({
    queryKey: ["/api/google-reviews"],
  });

  const reviews = reviewsData?.reviews || [];
  const rating = reviewsData?.rating || 5.0;
  const totalReviews = reviewsData?.totalReviews || 10;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + visibleCount >= reviews.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, reviews.length - visibleCount) : prev - 1
    );
  };

  const visibleReviews = reviews.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  return (
    <section
      ref={ref}
      className="py-20 bg-background relative overflow-hidden"
      data-testid="section-google-reviews"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white shadow-md border border-border/50">
                <SiGoogle className="h-6 w-6 text-[#4285F4]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">{rating.toFixed(1)}</span>
                  <StarRating rating={Math.round(rating)} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {totalReviews} Google Reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                size="icon"
                variant="outline"
                onClick={prevSlide}
                aria-label="Previous reviews"
                data-testid="button-reviews-prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={nextSlide}
                aria-label="Next reviews"
                data-testid="button-reviews-next"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <a
                href="https://g.page/r/growwstacks/review"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2"
              >
                <Button variant="default" data-testid="button-write-review">
                  Write a Review
                </Button>
              </a>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((review, index) => (
              <div
                key={index}
                className={`bg-card border border-border/50 rounded-xl p-6 shadow-sm transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-review-${index}`}
              >
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-semibold text-sm`}
                    >
                      {getInitials(review.author_name)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {review.author_name}
                      </p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-muted-foreground">
                          {review.relative_time_description}
                        </span>
                      </div>
                    </div>
                  </div>
                  <SiGoogle className="h-5 w-5 text-muted-foreground/50" />
                </div>

                {/* Review Text */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {review.text}
                </p>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({
              length: Math.ceil(reviews.length / visibleCount),
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * visibleCount)}
                className={`w-2 h-2 rounded-full transition-all ${
                  Math.floor(currentIndex / visibleCount) === index
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to page ${index + 1}`}
                data-testid={`button-reviews-page-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
