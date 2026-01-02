'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'Trusted by Industry Leaders',
  subtitle: 'See what our clients say about our reliable technology solutions',
  testimonials: [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'CTO',
      company: 'TechFlow Solutions',
      content:
        'The platform delivered exactly what we needed - clean, powerful functionality without unnecessary complexity. Our team was productive from day one.',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      avatarAlt: 'Sarah Chen profile photo',
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      role: 'Engineering Director',
      company: 'DataCore Systems',
      content:
        'Exceptional reliability and intuitive design. The solution seamlessly integrated with our existing workflow and has been rock-solid for months.',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      avatarAlt: 'Marcus Rodriguez profile photo',
    },
    {
      id: '3',
      name: 'Emily Watson',
      role: 'Product Manager',
      company: 'InnovateLab',
      content:
        'Finally, technology that just works. The streamlined interface and powerful features helped us ship faster while maintaining quality.',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      avatarAlt: 'Emily Watson profile photo',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className={`bg-card text-card-foreground border-border transition-all duration-500 hover:shadow-lg ${
                idx === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <Image
                      src={testimonial.avatarUrl}
                      alt={testimonial.avatarAlt}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                      data-editable-src={`testimonials[${idx}].avatarUrl`}
                    />
                  </Avatar>

                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                      {' at '}
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-8 gap-2">
          {config.testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentIndex ? 'bg-primary' : 'bg-muted hover:bg-muted-foreground'
              }`}
              aria-label={`View testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
