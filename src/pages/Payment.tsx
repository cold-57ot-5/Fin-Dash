import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ParticleBackground from "@/components/ParticleBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CreditCard, Check, Shield, Lock, Smartphone, QrCode, Building2 } from "lucide-react";
import { toast } from "sonner";

interface PlanDetails {
    id: string;
    name: string;
    price: number;
    period: string;
}

const planDetails: Record<string, PlanDetails> = {
    free: { id: 'free', name: 'Free', price: 0, period: 'month' },
    pro: { id: 'pro', name: 'Pro', price: 1599, period: 'month' },
    enterprise: { id: 'enterprise', name: 'Enterprise', price: 8299, period: 'month' },
};

const Payment = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const planId = searchParams.get('plan') || 'pro';
    const billingPeriod = searchParams.get('billing') || 'monthly';
    
    const plan = planDetails[planId] || planDetails.pro;
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'qr' | 'netbanking'>('card');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        upiId: '',
        bankName: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
    });

    const getPrice = (basePrice: number) => {
        if (basePrice === 0) return 0;
        return billingPeriod === 'annual' ? Math.round(basePrice * 0.8) : basePrice;
    };

    const finalPrice = getPrice(plan.price);
    const totalAmount = billingPeriod === 'annual' ? finalPrice * 12 : finalPrice;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (plan.id === 'free') {
            toast.success('Welcome to WISE-FIN Free Plan!');
            navigate('/dashboard');
            return;
        }

        // Simulate payment processing
        toast.loading('Processing payment...');
        
        setTimeout(() => {
            toast.dismiss();
            
            // Generate invoice data
            const invoiceData = {
                invoiceNumber: `INV-${Date.now().toString().slice(-8)}`,
                date: new Date().toLocaleDateString('en-IN', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }),
                customerName: formData.name,
                customerEmail: formData.email,
                planName: plan.name,
                planPrice: finalPrice,
                billingPeriod: billingPeriod,
                paymentMethod: paymentMethod,
                subtotal: totalAmount,
                tax: Math.round(totalAmount * 0.18),
                total: Math.round(totalAmount * 1.18),
                transactionId: `TXN${Date.now().toString()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
            };

            // Store invoice data in sessionStorage
            sessionStorage.setItem('invoiceData', JSON.stringify(invoiceData));
            
            toast.success('Payment successful!');
            
            // Redirect to invoice page
            navigate('/invoice');
        }, 2000); // 2 second delay to simulate processing
    };

    return (
        <div className="relative">
            <ParticleBackground />

            <div className="relative z-10 max-w-6xl mx-auto space-y-8">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/pricing')}
                    className="gap-2 hover:bg-muted/50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Pricing
                </Button>

                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-2 story-link inline-block">Complete Your Purchase</h1>
                    <p className="text-muted-foreground">Secure checkout for {plan.name} plan</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Order Summary */}
                    <div className="md:col-span-1">
                        <Card className="glass-panel elevated p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                            
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="font-semibold text-foreground">{plan.name} Plan</div>
                                        <div className="text-sm text-muted-foreground">
                                            {billingPeriod === 'annual' ? 'Annual' : 'Monthly'} billing
                                        </div>
                                    </div>
                                    <Badge className="bg-primary text-primary-foreground">
                                        {plan.name}
                                    </Badge>
                                </div>

                                {billingPeriod === 'annual' && plan.price > 0 && (
                                    <div className="flex items-center gap-2 text-sm text-secondary">
                                        <Check className="h-4 w-4" />
                                        Save ₹{(plan.price * 12 - finalPrice * 12).toLocaleString('en-IN')}/year
                                    </div>
                                )}

                                <div className="pt-4 border-t border-border/60 space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span className="font-medium">₹{totalAmount.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Tax (18% GST)</span>
                                        <span className="font-medium">₹{(totalAmount * 0.18).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-border/60">
                                        <span>Total</span>
                                        <span className="text-primary">₹{(totalAmount * 1.18).toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 text-xs text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Shield className="h-4 w-4 text-secondary" />
                                    <span>Secure payment processing</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-secondary" />
                                    <span>256-bit SSL encryption</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-secondary" />
                                    <span>30-day money-back guarantee</span>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Payment Form */}
                    <div className="md:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Personal Information */}
                            <Card className="glass-panel elevated p-6">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        1
                                    </div>
                                    Personal Information
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="name">Full Name *</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="John Doe"
                                            required
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="email">Email Address *</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="john@example.com"
                                            required
                                            className="mt-1"
                                        />
                                    </div>
                                </div>
                            </Card>

                            {/* Payment Details - Only show if not free plan */}
                            {plan.id !== 'free' && (
                                <Card className="glass-panel elevated p-6">
                                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            2
                                        </div>
                                        Payment Method
                                    </h3>
                                    
                                    {/* Payment Method Selection */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                                        <Button
                                            type="button"
                                            variant={paymentMethod === 'card' ? 'default' : 'outline'}
                                            onClick={() => setPaymentMethod('card')}
                                            className="h-auto py-4 flex-col gap-2"
                                        >
                                            <CreditCard className="h-5 w-5" />
                                            <span className="text-xs">Card</span>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={paymentMethod === 'upi' ? 'default' : 'outline'}
                                            onClick={() => setPaymentMethod('upi')}
                                            className="h-auto py-4 flex-col gap-2"
                                        >
                                            <Smartphone className="h-5 w-5" />
                                            <span className="text-xs">UPI</span>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={paymentMethod === 'qr' ? 'default' : 'outline'}
                                            onClick={() => setPaymentMethod('qr')}
                                            className="h-auto py-4 flex-col gap-2"
                                        >
                                            <QrCode className="h-5 w-5" />
                                            <span className="text-xs">QR Code</span>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={paymentMethod === 'netbanking' ? 'default' : 'outline'}
                                            onClick={() => setPaymentMethod('netbanking')}
                                            className="h-auto py-4 flex-col gap-2"
                                        >
                                            <Building2 className="h-5 w-5" />
                                            <span className="text-xs">Net Banking</span>
                                        </Button>
                                    </div>

                                    {/* Card Payment Form */}
                                    {paymentMethod === 'card' && (
                                        <div className="space-y-4">
                                            <div>
                                                <Label htmlFor="cardNumber" className="flex items-center gap-2">
                                                    <CreditCard className="h-4 w-4" />
                                                    Card Number *
                                                </Label>
                                                <Input
                                                    id="cardNumber"
                                                    name="cardNumber"
                                                    value={formData.cardNumber}
                                                    onChange={handleInputChange}
                                                    placeholder="1234 5678 9012 3456"
                                                    maxLength={19}
                                                    required
                                                    className="mt-1"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="expiryDate">Expiry Date *</Label>
                                                    <Input
                                                        id="expiryDate"
                                                        name="expiryDate"
                                                        value={formData.expiryDate}
                                                        onChange={handleInputChange}
                                                        placeholder="MM/YY"
                                                        maxLength={5}
                                                        required
                                                        className="mt-1"
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="cvv">CVV *</Label>
                                                    <Input
                                                        id="cvv"
                                                        name="cvv"
                                                        value={formData.cvv}
                                                        onChange={handleInputChange}
                                                        placeholder="123"
                                                        maxLength={3}
                                                        required
                                                        className="mt-1"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* UPI Payment Form */}
                                    {paymentMethod === 'upi' && (
                                        <div className="space-y-4">
                                            <div>
                                                <Label htmlFor="upiId" className="flex items-center gap-2">
                                                    <Smartphone className="h-4 w-4" />
                                                    UPI ID *
                                                </Label>
                                                <Input
                                                    id="upiId"
                                                    name="upiId"
                                                    value={formData.upiId}
                                                    onChange={handleInputChange}
                                                    placeholder="yourname@paytm"
                                                    required
                                                    className="mt-1"
                                                />
                                                <p className="text-xs text-muted-foreground mt-2">
                                                    Enter your UPI ID (e.g., 9876543210@paytm, yourname@gpay)
                                                </p>
                                            </div>
                                            <div className="p-4 bg-muted/30 rounded-lg border border-border/60">
                                                <p className="text-sm text-muted-foreground">
                                                    A payment request will be sent to your UPI app. Please approve it to complete the transaction.
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {/* QR Code Payment */}
                                    {paymentMethod === 'qr' && (
                                        <div className="space-y-4">
                                            <div className="flex flex-col items-center justify-center p-8 bg-muted/30 rounded-lg border border-border/60">
                                                <div className="w-48 h-48 bg-white rounded-lg flex items-center justify-center mb-4">
                                                    <QrCode className="h-32 w-32 text-foreground" />
                                                </div>
                                                <p className="text-sm text-muted-foreground text-center">
                                                    Scan this QR code with any UPI app to complete the payment
                                                </p>
                                                <Badge className="mt-3 bg-primary/10 text-primary">
                                                    ₹{(totalAmount * 1.18).toLocaleString('en-IN')}
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground text-center">
                                                Supports Google Pay, PhonePe, Paytm, and all UPI apps
                                            </p>
                                        </div>
                                    )}

                                    {/* Net Banking Form */}
                                    {paymentMethod === 'netbanking' && (
                                        <div className="space-y-4">
                                            <div>
                                                <Label htmlFor="bankName" className="flex items-center gap-2">
                                                    <Building2 className="h-4 w-4" />
                                                    Select Bank *
                                                </Label>
                                                <select
                                                    id="bankName"
                                                    name="bankName"
                                                    value={formData.bankName}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, bankName: e.target.value }))}
                                                    required
                                                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                                >
                                                    <option value="">Choose your bank</option>
                                                    <option value="sbi">State Bank of India</option>
                                                    <option value="hdfc">HDFC Bank</option>
                                                    <option value="icici">ICICI Bank</option>
                                                    <option value="axis">Axis Bank</option>
                                                    <option value="kotak">Kotak Mahindra Bank</option>
                                                    <option value="pnb">Punjab National Bank</option>
                                                    <option value="bob">Bank of Baroda</option>
                                                    <option value="other">Other Banks</option>
                                                </select>
                                            </div>
                                            <div className="p-4 bg-muted/30 rounded-lg border border-border/60">
                                                <p className="text-sm text-muted-foreground">
                                                    You will be redirected to your bank's secure login page to complete the payment.
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            )}

                            {/* Billing Address */}
                            <Card className="glass-panel elevated p-6">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        {plan.id === 'free' ? '2' : '3'}
                                    </div>
                                    Billing Address
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="address">Street Address *</Label>
                                        <Input
                                            id="address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            placeholder="123 Main Street"
                                            required
                                            className="mt-1"
                                        />
                                    </div>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <Label htmlFor="city">City *</Label>
                                            <Input
                                                id="city"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                placeholder="Mumbai"
                                                required
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="state">State *</Label>
                                            <Input
                                                id="state"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleInputChange}
                                                placeholder="Maharashtra"
                                                required
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="pincode">Pincode *</Label>
                                            <Input
                                                id="pincode"
                                                name="pincode"
                                                value={formData.pincode}
                                                onChange={handleInputChange}
                                                placeholder="400001"
                                                maxLength={6}
                                                required
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Submit Button */}
                            <div className="flex gap-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate('/pricing')}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground glow-on-hover"
                                >
                                    {plan.id === 'free' ? 'Get Started' : `Pay ₹${(totalAmount * 1.18).toLocaleString('en-IN')}`}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
