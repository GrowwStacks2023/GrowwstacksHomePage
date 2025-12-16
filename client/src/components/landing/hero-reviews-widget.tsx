import { useState, useEffect } from "react";
import { Star, ChevronDown, ChevronUp, X } from "lucide-react";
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

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const starSize = size === "sm" ? "h-3 w-3" : "h-4 w-4";
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`${starSize} ${
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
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

export function HeroReviewsWidget({ mounted }: { mounted: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const { data: reviewsData } = useQuery<GoogleReviewsData>({
    queryKey: ["/api/google-reviews"],
  });

  useEffect(() => {
    if (mounted) {
      const timer = setTimeout(() => setIsVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, [mounted]);

  const reviews = reviewsData?.reviews || [];
  const rating = reviewsData?.rating || 5.0;
  const totalReviews = reviewsData?.totalReviews || 10;

  return (
    <div
      className={`absolute left-4 top-24 z-20 transition-all duration-700 ease-out hidden lg:block ${
        isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-10"
      }`}
      data-testid="hero-reviews-widget"
    >
      {/* Collapsed State - Rating Badge */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className={`cursor-pointer transition-all duration-500 ${
          isExpanded ? "scale-0 opacity-0 pointer-events-none absolute" : "scale-100 opacity-100"
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card/95 border border-border/50 backdrop-blur-md shadow-xl hover:shadow-2xl transition-shadow">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white shadow-sm">
            <SiGoogle className="h-4 w-4 text-[#4285F4]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-foreground">{rating.toFixed(1)}</span>
              <StarRating rating={Math.round(rating)} />
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
              {totalReviews} Reviews
            </p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground ml-1" />
        </div>
      </div>

      {/* Expanded State - Reviews Panel */}
      <div
        className={`transition-all duration-500 origin-top-left ${
          isExpanded
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none absolute"
        }`}
      >
        <div className="w-80 bg-card/95 border border-border/50 backdrop-blur-md shadow-2xl rounded-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/30">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white shadow-sm">
                <SiGoogle className="h-5 w-5 text-[#4285F4]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-foreground">{rating.toFixed(1)}</span>
                  <StarRating rating={Math.round(rating)} size="md" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {totalReviews} Reviews
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
              aria-label="Close reviews"
              data-testid="button-close-reviews"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>

          {/* Reviews List */}
          <div className="max-h-80 overflow-y-auto">
            {reviews.slice(0, 5).map((review, index) => (
              <div
                key={index}
                className={`p-4 border-b border-border/20 last:border-b-0 transition-all duration-300 ${
                  isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`review-item-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-full ${
                      avatarColors[index % avatarColors.length]
                    } flex items-center justify-center text-white font-semibold text-xs flex-shrink-0`}
                  >
                    {getInitials(review.author_name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm text-foreground truncate">
                        {review.author_name}
                      </span>
                      <SiGoogle className="h-3 w-3 text-muted-foreground/50 flex-shrink-0" />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <StarRating rating={review.rating} />
                      <span className="text-[10px] text-muted-foreground">
                        {review.relative_time_description}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {review.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-3 bg-muted/30 border-t border-border/30">
            <a
              href="https://g.page/r/growwstacks/review"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-xs font-medium text-primary hover:underline"
              data-testid="link-write-review"
            >
              Write a Review on Google
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
