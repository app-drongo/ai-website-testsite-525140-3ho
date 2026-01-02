'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Get in Touch',
  subtitle: "Ready to streamline your technology? Let's build something reliable together.",
  description:
    'We respond to all inquiries within 24 hours. Our team is here to help you find the perfect solution.',
  formTitle: 'Send us a message',
  nameLabel: 'Full Name',
  namePlaceholder: 'Enter your name',
  emailLabel: 'Email Address',
  emailPlaceholder: 'Enter your email',
  messageLabel: 'Message',
  messagePlaceholder: 'Tell us about your project or questions',
  submitText: 'Send Message',
  contactInfo: [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'hello@company.com',
      description: "We'll respond within 24 hours",
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9AM-6PM EST',
    },
    {
      icon: 'MapPin',
      label: 'Office',
      value: 'San Francisco, CA',
      description: 'Available for in-person meetings',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Implement form submission logic
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mail':
        return <Mail className="h-6 w-6" />;
      case 'Phone':
        return <Phone className="h-6 w-6" />;
      case 'MapPin':
        return <MapPin className="h-6 w-6" />;
      default:
        return <Mail className="h-6 w-6" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="69572bb2ab6592cb1d7817fb"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    <span data-editable="nameLabel">{config.nameLabel}</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    placeholder={config.namePlaceholder}
                    required
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">
                    <span data-editable="emailLabel">{config.emailLabel}</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={e => handleInputChange('email', e.target.value)}
                    placeholder={config.emailPlaceholder}
                    required
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    placeholder={config.messagePlaceholder}
                    required
                    rows={5}
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-ring resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  <Send className="h-4 w-4 mr-2" />
                  <span data-editable="submitText">
                    {isSubmitting ? 'Sending...' : config.submitText}
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {config.contactInfo.map((info, idx) => (
              <Card
                key={idx}
                className="bg-muted/50 text-foreground border-border hover:bg-muted/70 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                      {getIcon(info.icon)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1">
                        <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                      </h4>
                      <p className="text-foreground font-medium mb-2">
                        <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                      </p>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable={`contactInfo[${idx}].description`}>
                          {info.description}
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
