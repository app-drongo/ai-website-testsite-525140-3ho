'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Target, Zap } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: "Building Tomorrow's Technology Today",
  subtitle: 'We create clean, powerful solutions that work seamlessly for everyone',
  description:
    'Our mission is simple: deliver reliable technology that enhances productivity without the complexity. We believe powerful tools should be intuitive, accessible, and built to last.',
  ctaText: 'Learn More',
  ctaHref: '/contact',
  imageUrl:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=600&q=80',
  imageAlt: 'Team collaboration in modern office',
  stats: [
    { label: 'Years of Innovation', value: '10+' },
    { label: 'Trusted Clients', value: '500+' },
    { label: 'Solutions Delivered', value: '1000+' },
  ],
  values: [
    {
      icon: 'Users',
      title: 'User-Focused Design',
      description: 'Every solution is crafted around real user needs and workflows',
    },
    {
      icon: 'Target',
      title: 'Precision Engineering',
      description: 'Reliable, efficient technology that performs consistently',
    },
    {
      icon: 'Zap',
      title: 'Streamlined Innovation',
      description: 'Powerful capabilities delivered through intuitive interfaces',
    },
  ],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return Users;
      case 'Target':
        return Target;
      case 'Zap':
        return Zap;
      default:
        return Users;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                fill
                className="object-cover transition-transform hover:scale-105 duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {config.stats.map((stat, idx) => (
            <Card key={idx} className="bg-card text-card-foreground border-border">
              <CardContent className="p-8 text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              Our Approach
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold">Technology That Works For You</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {config.values.map((value, idx) => {
              const IconComponent = getIcon(value.icon);
              return (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors"
                >
                  <CardContent className="p-8 space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`values[${idx}].title`}>{value.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`values[${idx}].description`}>{value.description}</span>
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
