import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Shield, 
  ShoppingCart, 
  Heart, 
  Home, 
  Truck, 
  Landmark,
  Check
} from 'lucide-react';

import insuranceImage from '@assets/generated_images/insurance_tech_shield_visualization.png';
import ecommerceImage from '@assets/generated_images/ecommerce_shopping_visualization.png';
import healthcareImage from '@assets/generated_images/healthcare_medical_heart_visualization.png';
import realEstateImage from '@assets/generated_images/real_estate_property_visualization.png';
import supplyChainImage from '@assets/generated_images/supply_chain_logistics_visualization.png';
import fintechImage from '@assets/generated_images/fintech_banking_visualization.png';

const industries = [
  {
    title: 'Insurance',
    icon: Shield,
    iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
    iconBorder: 'border-blue-500/30',
    iconColor: 'text-blue-500',
    accentColor: 'bg-blue-500',
    backgroundImage: insuranceImage,
    features: [
      'Policy Issuance Automation',
      'Claims Processing Triage',
      'Regulatory Compliance Tracking',
      'Agent Productivity Workflows',
    ],
  },
  {
    title: 'eCommerce',
    icon: ShoppingCart,
    iconBg: 'bg-orange-500/10 dark:bg-orange-500/20',
    iconBorder: 'border-orange-500/30',
    iconColor: 'text-orange-500',
    accentColor: 'bg-orange-500',
    backgroundImage: ecommerceImage,
    features: [
      'Order Fulfillment Coordination',
      'Inventory Stock Synchronization',
      'Personalized Offer Generation',
      'Customer Review Management',
    ],
  },
  {
    title: 'Healthcare',
    icon: Heart,
    iconBg: 'bg-red-500/10 dark:bg-red-500/20',
    iconBorder: 'border-red-500/30',
    iconColor: 'text-red-500',
    accentColor: 'bg-red-500',
    backgroundImage: healthcareImage,
    features: [
      'Patient Intake Scheduling',
      'Medical Records Processing',
      'Insurance Pre-Authorization',
      'Billing & Coding Accuracy',
    ],
  },
  {
    title: 'Real Estate',
    icon: Home,
    iconBg: 'bg-green-500/10 dark:bg-green-500/20',
    iconBorder: 'border-green-500/30',
    iconColor: 'text-green-500',
    accentColor: 'bg-green-500',
    backgroundImage: realEstateImage,
    features: [
      'Property Listing Syndication',
      'Lead-to-Showing Scheduling',
      'Lease Agreement Generation',
      'Maintenance Request Triage',
    ],
  },
  {
    title: 'Supply Chain & Logistics',
    icon: Truck,
    iconBg: 'bg-purple-500/10 dark:bg-purple-500/20',
    iconBorder: 'border-purple-500/30',
    iconColor: 'text-purple-500',
    accentColor: 'bg-purple-500',
    backgroundImage: supplyChainImage,
    features: [
      'Shipping Documentation',
      'Freight Capacity Matching',
      'Warehouse Robotics Integration',
      'Delivery Status Updates',
    ],
  },
  {
    title: 'Fintech & Banking',
    icon: Landmark,
    iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    iconBorder: 'border-emerald-500/30',
    iconColor: 'text-emerald-500',
    accentColor: 'bg-emerald-500',
    backgroundImage: fintechImage,
    features: [
      'Loan Origination Workflow',
      'Fraud Detection Triggers',
      'KYC and AML Compliance',
      'Transaction Reconciliation',
    ],
  },
];

export function IndustriesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="industries"
      className="py-20 lg:py-28 bg-background"
      data-testid="section-industries"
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
            Industry-Focused Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized automation workflows designed for your industry's unique needs
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {industries.map((industry, index) => (
            <Card
              key={industry.title}
              className={`relative overflow-hidden card-hover-lift transition-all duration-500 bg-card dark:bg-slate-900/80 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-industry-${industry.title.toLowerCase().replace(/[&\s]+/g, '-')}`}
            >
              {/* Background image header */}
              <div className="relative h-28 overflow-hidden">
                <img 
                  src={industry.backgroundImage} 
                  alt={`${industry.title} background`}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card dark:from-slate-900/80 via-transparent to-transparent" />
              </div>
              
              <CardHeader className="flex flex-row items-center gap-3 pb-4 pt-3">
                <div className={`p-2.5 rounded-xl border ${industry.iconBg} ${industry.iconBorder}`}>
                  <industry.icon className={`h-5 w-5 ${industry.iconColor}`} />
                </div>
                <CardTitle className="text-lg">{industry.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {industry.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${industry.iconColor}`} />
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
