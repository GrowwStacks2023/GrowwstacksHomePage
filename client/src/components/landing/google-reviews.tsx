import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiGoogle } from "react-icons/si";

const reviews = [
  {
    id: 1,
    author: "Paris Picard",
    initials: "PP",
    rating: 5,
    date: "11-22-2024",
    text: "Manish has helped us implement several different integrations successfully with HubSpot, AirParser, Zapier, and more. Thank you!",
    color: "bg-violet-500",
  },
  {
    id: 2,
    author: "Rhys Jones",
    initials: "RJ",
    rating: 5,
    date: "11-22-2024",
    text: "Manish and the Growwstacks team are complete experts at what they do! I'd highly recommend them to any business, they were professional, fast, and real...",
    color: "bg-blue-500",
  },
  {
    id: 3,
    author: "Michael Chen",
    initials: "MC",
    rating: 5,
    date: "10-15-2024",
    text: "Outstanding automation solutions! The team delivered exactly what we needed and exceeded our expectations. Our workflow efficiency improved by 300%.",
    color: "bg-emerald-500",
  },
  {
    id: 4,
    author: "Sarah Williams",
    initials: "SW",
    rating: 5,
    date: "09-28-2024",
    text: "Best automation partner we've worked with. They understood our complex requirements and built a seamless Make.com integration that saved us 20+ hours weekly.",
    color: "bg-rose-500",
  },
  {
    id: 5,
    author: "David Kumar",
    initials: "DK",
    rating: 5,
    date: "08-10-2024",
    text: "Exceptional service and deep technical expertise. The AI chatbot they built for us has transformed our customer support operations completely.",
    color: "bg-amber-500",
  },
];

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
                  <span className="text-2xl font-bold text-foreground">5.0</span>
                  <StarRating rating={5} />
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {reviews.length * 2} Google Reviews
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
                key={review.id}
                className={`bg-card border border-border/50 rounded-xl p-6 shadow-sm transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-review-${review.id}`}
              >
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-semibold text-sm`}
                    >
                      {review.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {review.author}
                      </p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-muted-foreground">
                          {review.date}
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
