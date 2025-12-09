import { useState } from 'react';
import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { insertContactSchema } from '@shared/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { 
  Mail, Phone, MapPin, Clock, MessageSquare, ArrowRight,
  ChevronDown, Sparkles, Send, Calendar
} from 'lucide-react';
import { SiLinkedin, SiYoutube } from 'react-icons/si';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { z } from 'zod';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'contact@growwstacks.com', href: 'mailto:contact@growwstacks.com' },
  { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
  { icon: MapPin, label: 'Global Service', value: '40+ Countries Served' },
];

const faqs = [
  {
    question: 'How long does a typical automation project take?',
    answer: 'Project timelines vary based on complexity. Simple integrations can be completed in 1-2 weeks, while comprehensive automation frameworks typically take 4-8 weeks. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'What platforms do you work with?',
    answer: 'We are certified experts in Make.com (Platinum Partner), Zapier, n8n, and work with 50+ integration platforms including CRMs (HubSpot, Pipedrive, GoHighLevel), e-commerce platforms (Shopify, Amazon), and AI tools (OpenAI, VAPI, ElevenLabs).',
  },
  {
    question: 'Do you offer ongoing support and maintenance?',
    answer: 'Yes! We offer various support packages including monitoring, maintenance, optimization, and feature additions. Many clients choose our managed services for hands-off automation management.',
  },
  {
    question: 'How do you handle data security?',
    answer: 'Security is paramount. We follow enterprise-grade security practices, use encrypted connections, implement proper access controls, and comply with GDPR and other relevant regulations.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer project-based pricing for implementations and monthly retainers for ongoing services. Pricing depends on project scope, complexity, and support requirements. Contact us for a custom quote.',
  },
  {
    question: 'Can you work with our existing systems?',
    answer: 'Absolutely. We specialize in integrating with existing tools and workflows. Our team assesses your current tech stack and designs solutions that enhance rather than replace your investments.',
  },
];

const formSchema = insertContactSchema.extend({
  name: insertContactSchema.shape.name.min(2, 'Name must be at least 2 characters'),
  email: insertContactSchema.shape.email.email('Please enter a valid email'),
  message: insertContactSchema.shape.message.min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: 'Message sent successfully!',
        description: 'We will get back to you within 24 hours.',
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: 'Failed to send message',
        description: 'Please try again or email us directly.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20" data-testid="page-contact">
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Badge variant="outline" className="mb-4">
                <MessageSquare className="w-3 h-3 mr-1" />
                Get in Touch
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="heading-contact">
                Let's Build Something Amazing Together
              </h1>
              <p className="text-xl text-muted-foreground">
                Ready to transform your business with AI and automation? 
                Get in touch for a free consultation.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-20">
              <Card className="p-8" data-testid="form-contact">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we will respond within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="John Smith" 
                                {...field} 
                                data-testid="input-contact-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="john@company.com" 
                                {...field} 
                                data-testid="input-contact-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company (Optional)</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Company Name" 
                                {...field}
                                value={field.value ?? ''}
                                data-testid="input-contact-company"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>How Can We Help?</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your project or automation needs..."
                                className="min-h-[120px]"
                                {...field} 
                                data-testid="input-contact-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full"
                        disabled={mutation.isPending}
                        data-testid="button-contact-submit"
                      >
                        {mutation.isPending ? (
                          'Sending...'
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    {contactInfo.map((info) => (
                      <div key={info.label} className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <info.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">{info.label}</div>
                          {info.href ? (
                            <a 
                              href={info.href} 
                              className="font-medium hover:text-primary transition-colors"
                              data-testid={`link-contact-${info.label.toLowerCase().replace(' ', '-')}`}
                            >
                              {info.value}
                            </a>
                          ) : (
                            <div className="font-medium">{info.value}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Card className="p-6 bg-primary/5 border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shrink-0">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Schedule a Free Consultation</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Book a 30-minute call with our automation experts to discuss your needs.
                      </p>
                      <Button variant="outline" size="sm" data-testid="button-schedule-call">
                        Book a Call
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>

                <div>
                  <h4 className="font-bold mb-4">Connect With Us</h4>
                  <div className="flex gap-3">
                    <Button size="icon" variant="outline" data-testid="button-social-linkedin">
                      <SiLinkedin className="w-5 h-5" />
                    </Button>
                    <Button size="icon" variant="outline" data-testid="button-social-youtube">
                      <SiYoutube className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
                <p className="text-muted-foreground">
                  Quick answers to common questions about our services
                </p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
