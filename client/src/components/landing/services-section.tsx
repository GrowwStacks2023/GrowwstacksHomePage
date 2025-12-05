import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Megaphone, 
  HeadphonesIcon, 
  Users, 
  DollarSign, 
  Settings, 
  Shield,
  Check
} from 'lucide-react';

const services = [
  {
    title: 'Sales & Marketing',
    icon: Megaphone,
    iconBg: 'bg-red-500/10',
    iconColor: 'text-red-500',
    accentColor: 'bg-red-500',
    features: [
      'Lead-to-Opportunity Funnel',
      'Customer Journey Mapping',
      'Personalized Campaign Delivery',
      'Content Performance Tracking',
    ],
  },
  {
    title: 'Customer Support',
    icon: HeadphonesIcon,
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
    accentColor: 'bg-blue-500',
    features: [
      'Ticket Routing & Prioritization',
      'Knowledge Base Deployment',
      'Automated First Response',
      'Feedback Collection & Analysis',
    ],
  },
  {
    title: 'HR (Human Resources)',
    icon: Users,
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-500',
    accentColor: 'bg-orange-500',
    features: [
      'New Hire Onboarding',
      'Recruitment Workflow Management',
      'Payroll & Benefits Processing',
      'Employee Performance Reviews',
    ],
  },
  {
    title: 'Financial Management',
    icon: DollarSign,
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-500',
    accentColor: 'bg-green-500',
    features: [
      'Invoice Processing & Matching',
      'Expense Report Approval',
      'Automated Budget Tracking',
      'Financial Compliance Reporting',
    ],
  },
  {
    title: 'Operations Management',
    icon: Settings,
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
    accentColor: 'bg-purple-500',
    features: [
      'Supply Chain Optimization',
      'Inventory Level Monitoring',
      'SOP Enforcement',
      'Resource Allocation Planning',
    ],
  },
  {
    title: 'Security & Risk Management',
    icon: Shield,
    iconBg: 'bg-gray-500/10',
    iconColor: 'text-gray-500',
    accentColor: 'bg-gray-500',
    features: [
      'Access Provisioning & Revocation',
      'Threat Detection & Alerting',
      'Compliance Audit Preparation',
      'Vulnerability Scan Scheduling',
    ],
  },
];

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="services"
      className="py-20 lg:py-28 section-light-gray"
      data-testid="section-services"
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
            Department-Focused Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored automation solutions for every department in your organization
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`relative overflow-hidden card-hover-lift transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-service-${service.title.toLowerCase().replace(/[&\s]+/g, '-')}`}
            >
              {/* Top accent bar instead of left border */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${service.accentColor}`} />
              
              <CardHeader className="flex flex-row items-center gap-4 pb-4 pt-6">
                <div className={`p-3 rounded-xl ${service.iconBg}`}>
                  <service.icon className={`h-6 w-6 ${service.iconColor}`} />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${service.iconColor}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
