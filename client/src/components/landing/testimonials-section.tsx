import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ankit',
    company: 'CEO, HALL TECHNOLOGIES, AUSTRALIA',
    quote:
      'They consistently met deadlines, communicated effectively, and delivered a high-quality automation solution.',
    rating: 5,
    image: 'A',
  },
  {
    name: 'Andrey Avetov',
    company: 'FOUNDER, HALL TECHNOLOGIES, UK',
    quote:
      'Highly recommend these guys. Extremely professional. Were able to quickly help us with a complicated workflow that several others had failed at.',
    rating: 5,
    image: 'AA',
  },
  {
    name: 'Noor Webbed',
    company: 'CMO, LOUIS FLOW, ISRAEL',
    quote:
      'Very knowledgeable around database automation using Make and GPT api integration. Works quickly and with integrity, good availability and decent communication.',
    rating: 5,
    image: 'NW',
  },
];

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-testimonials"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Here Are Some Client Reviews
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear what our clients have to say about working with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className={`card-hover-lift transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-testimonial-${index}`}
            >
              <CardContent className="p-6 lg:p-8">
                {/* Video Thumbnail Placeholder */}
                <div className="relative aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 mb-6 flex items-center justify-center group cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 group-hover:opacity-80 transition-opacity" />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="p-4 rounded-full bg-primary/90 text-primary-foreground group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8" fill="currentColor" />
                    </div>
                    <span className="mt-2 text-sm font-medium text-foreground/80">
                      Watch Testimonial
                    </span>
                  </div>
                  {/* Profile Initial */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {testimonial.image}
                  </div>
                </div>

                {/* Quote */}
                <div className="relative mb-4">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                  <p className="text-muted-foreground italic pl-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                {/* Author */}
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
