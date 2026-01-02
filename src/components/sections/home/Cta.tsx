'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Shield, Zap, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CTA = {
  title: 'Ready to streamline your workflow?',
  subtitle:
    'Join thousands of teams who trust our reliable technology solutions to power their success.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Schedule Demo',
  secondaryCtaHref: '/demo',
  features: ['30-day free trial', 'No setup fees', '24/7 support'],
  trustIndicators: [
    { icon: 'Shield', text: 'Enterprise Security' },
    { icon: 'Zap', text: '99.9% Uptime' },
    { icon: 'Users', text: '50k+ Teams' },
  ],
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Users':
        return <Users className="h-5 w-5" />;
      default:
        return <Shield className="h-5 w-5" />;
    }
  };

  return (
    <section id="cta" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-primary text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-8 sm:p-12 lg:p-16">
            <div className="max-w-4xl mx-auto text-center">
              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                <span data-editable="title">{config.title}</span>
              </h2>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              {/* Feature List */}
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10">
                {config.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-primary-foreground/90">
                    <div className="w-2 h-2 bg-primary-foreground/60 rounded-full"></div>
                    <span
                      className="text-sm sm:text-base font-medium"
                      data-editable={`features[${idx}]`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-background text-foreground hover:bg-background/90 px-8 py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight
                    className={`ml-2 h-5 w-5 transition-transform duration-300 ${
                      isHovered ? 'translate-x-1' : ''
                    }`}
                  />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg font-semibold transition-all duration-300"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 pt-8 border-t border-primary-foreground/20">
                {config.trustIndicators.map((indicator, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-primary-foreground/80">
                    <div className="text-primary-foreground/60">{getIcon(indicator.icon)}</div>
                    <span
                      className="text-sm font-medium"
                      data-editable={`trustIndicators[${idx}].text`}
                    >
                      {indicator.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
