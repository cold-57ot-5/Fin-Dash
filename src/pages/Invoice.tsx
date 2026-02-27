import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParticleBackground from "@/components/ParticleBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, Check, Building2, Mail, Phone, MapPin } from "lucide-react";

interface InvoiceData {
    invoiceNumber: string;
    date: string;
    customerName: string;
    customerEmail: string;
    planName: string;
    planPrice: number;
    billingPeriod: string;
    paymentMethod: string;
    subtotal: number;
    tax: number;
    total: number;
    transactionId: string;
}

const Invoice = () => {
    const navigate = useNavigate();
    const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

    useEffect(() => {
        // Retrieve invoice data from sessionStorage
        const data = sessionStorage.getItem('invoiceData');
        if (data) {
            setInvoiceData(JSON.parse(data));
        } else {
            // If no invoice data, redirect to pricing
            navigate('/pricing');
        }
    }, [navigate]);

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        // In a real app, this would generate a PDF
        window.print();
    };

    if (!invoiceData) {
        return null;
    }

    return (
        <div className="relative">
            <ParticleBackground />

            <div className="relative z-10 max-w-4xl mx-auto space-y-6 print:max-w-full">
                {/* Action Buttons - Hide on print */}
                <div className="flex gap-4 print:hidden">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/dashboard')}
                        className="gap-2 hover:bg-muted/50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Button>
                    <div className="flex-1" />
                    <Button
                        variant="outline"
                        onClick={handlePrint}
                        className="gap-2"
                    >
                        Print Invoice
                    </Button>
                    <Button
                        onClick={handleDownload}
                        className="gap-2 bg-primary hover:bg-primary/90"
                    >
                        <Download className="h-4 w-4" />
                        Download PDF
                    </Button>
                </div>

                {/* Success Message - Hide on print */}
                <Card className="glass-panel elevated p-6 text-center print:hidden">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-4">
                        <Check className="h-8 w-8 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
                    <p className="text-muted-foreground">
                        Your payment has been processed successfully. Welcome to {invoiceData.planName} plan!
                    </p>
                </Card>

                {/* Invoice */}
                <Card className="glass-panel elevated p-8 md:p-12 print:shadow-none print:border-0">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 pb-8 border-b border-border/60">
                        <div>
                            <h1 className="text-3xl font-bold mb-2 story-link">WISE-FIN</h1>
                            <p className="text-sm text-muted-foreground">Financial Analytics Platform</p>
                        </div>
                        <div className="text-right">
                            <Badge className="mb-2 bg-primary text-primary-foreground">PAID</Badge>
                            <h2 className="text-2xl font-bold">INVOICE</h2>
                            <p className="text-sm text-muted-foreground mt-1">#{invoiceData.invoiceNumber}</p>
                        </div>
                    </div>

                    {/* Company & Customer Info */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        {/* From */}
                        <div>
                            <h3 className="font-semibold mb-3 text-sm text-muted-foreground uppercase">From</h3>
                            <div className="space-y-2">
                                <p className="font-semibold text-lg">WISE-FIN Analytics Pvt. Ltd.</p>
                                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    <span>123 Finance Street, Mumbai, Maharashtra 400001, India</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <span>billing@wise-fin.com</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Phone className="h-4 w-4" />
                                    <span>+91 22 1234 5678</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Building2 className="h-4 w-4" />
                                    <span>GSTIN: 27AABCU9603R1ZM</span>
                                </div>
                            </div>
                        </div>

                        {/* To */}
                        <div>
                            <h3 className="font-semibold mb-3 text-sm text-muted-foreground uppercase">Bill To</h3>
                            <div className="space-y-2">
                                <p className="font-semibold text-lg">{invoiceData.customerName}</p>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Mail className="h-4 w-4" />
                                    <span>{invoiceData.customerEmail}</span>
                                </div>
                                <div className="mt-4 pt-4 border-t border-border/60">
                                    <div className="text-sm space-y-1">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Invoice Date:</span>
                                            <span className="font-medium">{invoiceData.date}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Transaction ID:</span>
                                            <span className="font-medium font-mono text-xs">{invoiceData.transactionId}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Invoice Items */}
                    <div className="mb-8">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border/60">
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground uppercase">Description</th>
                                    <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground uppercase">Period</th>
                                    <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground uppercase">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-border/60">
                                    <td className="py-4 px-4">
                                        <div className="font-semibold">{invoiceData.planName} Plan Subscription</div>
                                        <div className="text-sm text-muted-foreground">
                                            {invoiceData.billingPeriod === 'annual' ? 'Annual' : 'Monthly'} billing
                                            {invoiceData.billingPeriod === 'annual' && (
                                                <Badge className="ml-2 bg-green-500/10 text-green-500 text-xs">20% OFF</Badge>
                                            )}
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-right text-muted-foreground">
                                        {invoiceData.billingPeriod === 'annual' ? '12 months' : '1 month'}
                                    </td>
                                    <td className="py-4 px-4 text-right font-medium">
                                        ₹{invoiceData.subtotal.toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Totals */}
                    <div className="flex justify-end mb-8">
                        <div className="w-full md:w-80 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal:</span>
                                <span className="font-medium">₹{invoiceData.subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">GST (18%):</span>
                                <span className="font-medium">₹{invoiceData.tax.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-3 border-t border-border/60">
                                <span>Total Amount:</span>
                                <span className="text-primary">₹{invoiceData.total.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm pt-2">
                                <span className="text-muted-foreground">Payment Method:</span>
                                <span className="font-medium capitalize">{invoiceData.paymentMethod}</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="pt-8 border-t border-border/60">
                        <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                            <h4 className="font-semibold text-sm">Terms & Conditions</h4>
                            <ul className="text-xs text-muted-foreground space-y-1">
                                <li>• Payment is non-refundable after 30 days of purchase</li>
                                <li>• Subscription will auto-renew unless cancelled before the renewal date</li>
                                <li>• For support, contact us at support@wise-fin.com</li>
                                <li>• All prices are in Indian Rupees (INR) and include applicable taxes</li>
                            </ul>
                        </div>
                        <p className="text-center text-xs text-muted-foreground mt-6">
                            Thank you for choosing WISE-FIN Analytics!
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Invoice;
