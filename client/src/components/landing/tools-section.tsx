import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'agentic-ai', label: 'Agentic AI' },
  { id: 'voice-ai', label: 'Voice AI' },
  { id: 'crm', label: 'CRM' },
  { id: 'payment', label: 'Payment Gateways' },
  { id: 'ecommerce', label: 'eCommerce' },
  { id: 'project', label: 'Project Management' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'ops', label: 'Ops Management' },
];

const tools = [
  // CRM (6)
  { name: 'Salesforce', category: 'crm', color: 'bg-sky-500' },
  { name: 'HighLevel', category: 'crm', color: 'bg-emerald-500' },
  { name: 'Pipedrive', category: 'crm', color: 'bg-green-600' },
  { name: 'Keap', category: 'crm', color: 'bg-blue-600' },
  { name: 'Zoho CRM', category: 'crm', color: 'bg-red-500' },
  { name: 'HubSpot', category: 'crm', color: 'bg-orange-500' },
  // Marketing (7)
  { name: 'Google Ads', category: 'marketing', color: 'bg-blue-500' },
  { name: 'Facebook Ads', category: 'marketing', color: 'bg-blue-600' },
  { name: 'LinkedIn Ads', category: 'marketing', color: 'bg-blue-700' },
  { name: 'Apollo.io', category: 'marketing', color: 'bg-purple-500' },
  { name: 'Clay', category: 'marketing', color: 'bg-orange-500' },
  { name: 'Hunter.io', category: 'marketing', color: 'bg-orange-600' },
  { name: 'Typeform', category: 'marketing', color: 'bg-neutral-700' },
  { name: 'Mailchimp', category: 'marketing', color: 'bg-amber-400' },
  // Project Management (6)
  { name: 'Airtable', category: 'project', color: 'bg-teal-500' },
  { name: 'Monday.com', category: 'project', color: 'bg-pink-500' },
  { name: 'Notion', category: 'project', color: 'bg-neutral-700' },
  { name: 'Asana', category: 'project', color: 'bg-rose-500' },
  { name: 'Trello', category: 'project', color: 'bg-sky-500' },
  { name: 'ClickUp', category: 'project', color: 'bg-violet-600' },
  // Ops Management (8)
  { name: 'Slack', category: 'ops', color: 'bg-purple-700' },
  { name: 'Google Workspace', category: 'ops', color: 'bg-blue-500' },
  { name: 'Microsoft Teams', category: 'ops', color: 'bg-indigo-600' },
  { name: 'Gmail', category: 'ops', color: 'bg-red-500' },
  { name: 'Power BI', category: 'ops', color: 'bg-amber-500' },
  { name: 'Apify', category: 'ops', color: 'bg-teal-600' },
  { name: 'Telegram', category: 'ops', color: 'bg-sky-400' },
  { name: 'Supabase', category: 'ops', color: 'bg-emerald-500' },
  // Payment Gateways (4)
  { name: 'Stripe', category: 'payment', color: 'bg-indigo-500' },
  { name: 'PayPal', category: 'payment', color: 'bg-blue-600' },
  { name: 'Square', category: 'payment', color: 'bg-neutral-800' },
  { name: 'Razorpay', category: 'payment', color: 'bg-blue-500' },
  // eCommerce (5)
  { name: 'WordPress', category: 'ecommerce', color: 'bg-blue-800' },
  { name: 'Shopify', category: 'ecommerce', color: 'bg-green-600' },
  { name: 'WooCommerce', category: 'ecommerce', color: 'bg-purple-600' },
  { name: 'Magento', category: 'ecommerce', color: 'bg-orange-600' },
  { name: 'BigCommerce', category: 'ecommerce', color: 'bg-neutral-700' },
  // Agentic AI (6)
  { name: 'ChatGPT', category: 'agentic-ai', color: 'bg-emerald-600' },
  { name: 'Claude', category: 'agentic-ai', color: 'bg-orange-600' },
  { name: 'Bolt', category: 'agentic-ai', color: 'bg-amber-500' },
  { name: 'Lovable', category: 'agentic-ai', color: 'bg-pink-500' },
  { name: 'Gemini', category: 'agentic-ai', color: 'bg-blue-500' },
  { name: 'Perplexity', category: 'agentic-ai', color: 'bg-teal-500' },
  // Voice AI (5)
  { name: 'Vapi', category: 'voice-ai', color: 'bg-violet-500' },
  { name: 'Twilio', category: 'voice-ai', color: 'bg-red-600' },
  { name: 'ElevenLabs', category: 'voice-ai', color: 'bg-neutral-800' },
  { name: 'Bland AI', category: 'voice-ai', color: 'bg-indigo-500' },
  { name: 'Deepgram', category: 'voice-ai', color: 'bg-green-600' },
];

export function ToolsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredTools = activeCategory === 'all'
    ? tools
    : tools.filter((tool) => tool.category === activeCategory);

  return (
    <section
      id="tools"
      className="py-20 lg:py-28 section-mint"
      data-testid="section-tools"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tools & Platforms We Work With
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Almost any tool which has APIs available
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '200ms' }}
          role="group"
          aria-label="Filter tools by category"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card text-muted-foreground hover:bg-card/80 border border-card-border'
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div
          aria-live="polite"
          aria-atomic="false"
          className={`grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 lg:gap-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          {filteredTools.map((tool) => (
            <div
              key={`${tool.name}-${tool.category}`}
              className="group flex flex-col items-center p-4 rounded-xl bg-card border border-card-border shadow-sm card-hover-lift transition-all duration-300"
              data-testid={`tool-${tool.name.toLowerCase().replace(/[\s.]+/g, '-')}`}
            >
              <div
                className={`w-12 h-12 rounded-xl ${tool.color} flex items-center justify-center text-white font-bold text-lg mb-3 group-hover:scale-110 transition-transform shadow-sm`}
              >
                {tool.name.charAt(0)}
              </div>
              <span className="text-xs sm:text-sm font-medium text-foreground text-center leading-tight">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        {/* Tool Count */}
        <div
          className={`text-center mt-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <p className="text-muted-foreground">
            Showing <span className="font-bold text-primary">{filteredTools.length}</span> tools
            {activeCategory === 'all' && (
              <> and <span className="font-bold text-primary">100+</span> more integrations available</>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
