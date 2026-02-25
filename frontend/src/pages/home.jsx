import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const features = [
  {
    icon: 'Clock',
    title: 'Save Time',
    description: 'Automate repetitive tasks and focus on what matters most to your business.'
  },
  {
    icon: 'TrendingUp',
    title: 'Scale Easily',
    description: 'Grow your operations seamlessly with our elastic infrastructure.'
  },
  {
    icon: 'Shield',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime guarantee.'
  }
];

const pricing = [
  {
    tier: 'Free',
    price: '$0',
    period: '/month',
    features: ['Basic features', 'Up to 3 projects', 'Community support'],
    highlighted: false
  },
  {
    tier: 'Pro',
    price: '$29',
    period: '/month',
    features: ['All features', 'Unlimited projects', 'Priority support', 'Advanced analytics'],
    highlighted: true
  },
  {
    tier: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['Everything in Pro', 'Custom integrations', 'Dedicated manager', 'SLA guarantee'],
    highlighted: false
  }
];

const testimonials = [
  {
    quote: 'HLO transformed our development workflow. We ship 3x faster now.',
    name: 'Sarah Johnson',
    company: 'TechCorp',
    avatar: 'photo-1494790108755-2616b612b5bc'
  },
  {
    quote: 'The best SaaS platform we\'ve used. Incredible value for money.',
    name: 'Michael Chen',
    company: 'StartupLab',
    avatar: 'photo-1507003211169-0a1dd7228f2d'
  },
  {
    quote: 'Reliable, fast, and intuitive. Our team loves it.',
    name: 'Emily Rodriguez',
    company: 'GrowthCo',
    avatar: 'photo-1438761681033-6461ffad8d80'
  }
];

const faqs = [
  {
    q: 'What is HLO?',
    a: 'HLO is a modern SaaS platform that helps teams build and ship products faster with automated workflows and powerful integrations.'
  },
  {
    q: 'How does the free trial work?',
    a: 'You get full access to all Pro features for 14 days. No credit card required. Cancel anytime.'
  },
  {
    q: 'Can I change plans later?',
    a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.'
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. We use enterprise-grade encryption and follow industry best practices for data security.'
  },
  {
    q: 'Do you offer support?',
    a: 'Free users get community support. Pro and Enterprise users receive priority email and chat support.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.'
  }
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 opacity-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl opacity-20" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white to-foreground/80 bg-clip-text text-transparent">
              Build Faster,<br />Ship Smarter
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              The modern SaaS platform that accelerates your development workflow with powerful automation and seamless integrations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 rounded-lg bg-primary hover:bg-primary/90 text-white font-semibold transition-all transform hover:scale-105"
              >
                Start Free Trial
              </Link>
              <button
                onClick={() => scrollToSection('features')}
                className="px-8 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-all"
              >
                View Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Powerful features designed to help you build better products faster
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 transition-all hover:transform hover:scale-105"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                  <Icon name={feature.icon} className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 md:py-32 bg-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Choose the perfect plan for your team. Scale as you grow.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl border-2 transition-all ${
                  plan.highlighted
                    ? 'border-primary bg-gradient-to-br from-primary/20 to-secondary/20 scale-105'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.tier}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-foreground/70">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Icon name="Check" className="w-4 h-4 text-green-400" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`w-full py-3 rounded-lg font-semibold transition-all block text-center ${
                    plan.highlighted
                      ? 'bg-primary hover:bg-primary/90 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by Teams Worldwide</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              See what our customers are saying about HLO
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full flex-shrink-0">
                    <div className="text-center p-8">
                      <div className="mb-6">
                        <img
                          src={`https://images.unsplash.com/photo-${t.avatar}?w=120&h=120&fit=crop&auto=format&facepad=2&facepos=top`}
                          alt={t.name}
                          className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/120x120/1a1a2e/eaeaea?text=User';
                          }}
                        />
                        <p className="text-xl italic text-foreground/90 mb-4">"{t.quote}"</p>
                        <div>
                          <p className="font-semibold">{t.name}</p>
                          <p className="text-sm text-foreground/70">{t.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentTestimonial ? 'bg-primary w-6' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 md:py-32 bg-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Everything you need to know about HLO
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="font-semibold">{faq.q}</h3>
                  <Icon
                    name={openFaq === i ? 'ChevronUp' : 'ChevronDown'}
                    className="w-5 h-5 text-foreground/70"
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-foreground/70">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="rounded-3xl bg-gradient-to-r from-primary to-secondary p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Ready to Build Faster?
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Join thousands of teams already using HLO to accelerate their development
                </p>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white text-primary font-semibold hover:bg-white/90 transition-all transform hover:scale-105"
                >
                  Start Free Trial
                  <Icon name="ArrowRight" className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}