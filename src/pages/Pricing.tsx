import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ParticleBackground from "@/components/ParticleBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Zap, Shield, TrendingUp, Star, X } from "lucide-react";

interface Plan {
    id: string;
    name: string;
    price: number;
    period: string;
    description: string;
    icon: any;
    features: string[];
    limitations: string[];
    cta: string;
    popular: boolean;
}

const plans: Plan[] = [
    {
        id: 'free',
        name: 'Free',
        price: 0,
        period: 'month',
        description: 'Perfect for getting started with stock tracking',
        icon: TrendingUp,
        features: [
            '5 stocks in watchlist',
            '50 stock searches per month',
            'Basic TradingView charts',
            'Email alerts (5 per month)',
            'Community support',
        ],
        limitations: [
            'Limited stock data',
            'Basic analytics only',
            'No priority support',
        ],
        cta: 'Get Started',
        popular: false,
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 1599,
        period: 'month',
        description: 'For serious traders and investors',
        icon: Crown,
        features: [
            'Unlimited watchlist stocks',
            'Unlimited stock searches',
            'Advanced TradingView charts',
            'Real-time price alerts',
            'Portfolio analytics',
            'Priority email support',
            'Export data to CSV/Excel',
            'Custom alert conditions',
        ],
        limitations: [],
        cta: 'Upgrade to Pro',
        popular: true,
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        price: 8299,
        period: 'month',
        description: 'For professional trading teams',
        icon: Shield,
        features: [
            'Everything in Pro',
            'Team collaboration tools',
            'API access for custom integrations',
            'White-label options',
            'Dedicated account manager',
            '24/7 phone support',
            'Advanced compliance tools',
            'Custom integrations',
            'SLA guarantee',
        ],
        limitations: [],
        cta: 'Contact Sales',
        popular: false,
    },
];

const Pricing = () => {
    const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
    const navigate = useNavigate();

    const getPrice = (basePrice: number) => {
        if (basePrice === 0) return 0;
        return billingPeriod === 'annual' ? Math.round(basePrice * 0.8) : basePrice;
    };

    const getPeriodText = () => {
        return billingPeriod === 'annual' ? 'year' : 'month';
    };

    const handleSelectPlan = (planId: string) => {
        if (planId === 'free') {
            navigate('/dashboard');
        } else {
            navigate(`/payment?plan=${planId}&billing=${billingPeriod}`);
        }
    };

    return (
        <div className="relative">
            <ParticleBackground />

            <div className="relative z-10 space-y-12">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4 story-link inline-block">Choose Your Trading Plan</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
                        Get access to advanced trading tools and analytics to make better investment decisions
                    </p>
                    
                    {/* Billing Toggle */}
                    <div className="inline-flex items-center gap-3 glass-panel elevated rounded-lg p-1">
                        <button
                            onClick={() => setBillingPeriod('monthly')}
                            className={`px-6 py-2 rounded-md font-medium transition-all ${
                                billingPeriod === 'monthly'
                                    ? 'bg-primary text-primary-foreground shadow-lg'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingPeriod('annual')}
                            className={`px-6 py-2 rounded-md font-medium transition-all relative ${
                                billingPeriod === 'annual'
                                    ? 'bg-primary text-primary-foreground shadow-lg'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            Annual
                            <Badge className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs">
                                Save 20%
                            </Badge>
                        </button>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan) => {
                        const Icon = plan.icon;
                        
                        return (
                            <Card 
                                key={plan.id} 
                                className={`relative glass-panel elevated p-8 flex flex-col ${
                                    plan.popular ? 'ring-2 ring-primary scale-105' : ''
                                }`}
                            >
                                {plan.popular && (
                                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                                        <Star className="w-3 h-3 mr-1" />
                                        Most Popular
                                    </Badge>
                                )}
                                
                                <div className="text-center mb-6">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                    <div className="mb-2">
                                        <span className="text-4xl font-bold text-foreground">
                                            ₹{getPrice(plan.price).toLocaleString('en-IN')}
                                        </span>
                                        <span className="text-muted-foreground">/{getPeriodText()}</span>
                                    </div>
                                    {billingPeriod === 'annual' && plan.price > 0 && (
                                        <p className="text-sm text-secondary font-medium">
                                            Save ₹{(plan.price * 12 - getPrice(plan.price) * 12).toLocaleString('en-IN')}/year
                                        </p>
                                    )}
                                    <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                                </div>

                                <div className="flex-grow space-y-4 mb-6">
                                    <div className="space-y-3">
                                        {plan.features.map((feature, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-foreground">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {plan.limitations.length > 0 && (
                                        <div className="pt-4 border-t border-border/60">
                                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                                                Limitations
                                            </p>
                                            <div className="space-y-2">
                                                {plan.limitations.map((limitation, index) => (
                                                    <div key={index} className="flex items-start gap-3">
                                                        <X className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                        <span className="text-sm text-muted-foreground">{limitation}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <Button 
                                    className={`w-full font-semibold ${
                                        plan.popular 
                                            ? 'bg-primary hover:bg-primary/90 text-primary-foreground glow-on-hover' 
                                            : 'bg-muted hover:bg-muted/80 text-foreground'
                                    }`}
                                    size="lg"
                                    onClick={() => handleSelectPlan(plan.id)}
                                >
                                    {plan.cta}
                                </Button>
                            </Card>
                        );
                    })}
                </div>

                {/* Benefits Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center glass-panel elevated rounded-lg p-8">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                            <Zap className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Real-time Data</h3>
                        <p className="text-muted-foreground">
                            Get instant access to live market data and price movements
                        </p>
                    </div>
                    <div className="text-center glass-panel elevated rounded-lg p-8">
                        <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-secondary" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Secure & Reliable</h3>
                        <p className="text-muted-foreground">
                            Bank-level security with 99.9% uptime guarantee
                        </p>
                    </div>
                    <div className="text-center glass-panel elevated rounded-lg p-8">
                        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                            <Crown className="w-8 h-8 text-accent" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">24/7 Support</h3>
                        <p className="text-muted-foreground">
                            Expert support team available around the clock
                        </p>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="glass-panel elevated rounded-lg p-8">
                    <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-semibold mb-2 text-foreground">Can I change plans anytime?</h3>
                            <p className="text-sm text-muted-foreground">
                                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-foreground">Is there a free trial?</h3>
                            <p className="text-sm text-muted-foreground">
                                All plans come with a 14-day free trial. No credit card required to start.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-foreground">What payment methods do you accept?</h3>
                            <p className="text-sm text-muted-foreground">
                                We accept all major credit cards, PayPal, and bank transfers for enterprise plans.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 text-foreground">Can I cancel anytime?</h3>
                            <p className="text-sm text-muted-foreground">
                                Yes, you can cancel your subscription at any time. Your access continues until the end of your billing period.
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center glass-panel elevated rounded-lg p-12">
                    <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                        Join thousands of investors who trust our platform for their trading decisions
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-on-hover">
                            Start Free Trial
                        </Button>
                        <Button size="lg" variant="outline">
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
