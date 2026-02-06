import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import {
  CreditCard,
  Lock,
  CheckCircle2,
  Shield,
  Zap,
  Star,
  Building2,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState('standard');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const plans = [
    {
      id: 'basic',
      name: 'Basic Listing',
      price: 29,
      features: [
        '30-day listing duration',
        'Up to 5 photos',
        'Basic analytics',
        'Email support',
      ],
    },
    {
      id: 'standard',
      name: 'Standard Listing',
      price: 79,
      features: [
        '60-day listing duration',
        'Up to 15 photos',
        'Featured for 1 week',
        'Advanced analytics',
        'Priority support',
      ],
      popular: true,
    },
    {
      id: 'premium',
      name: 'Premium Listing',
      price: 149,
      features: [
        '90-day listing duration',
        'Unlimited photos',
        'Featured for 1 month',
        'Premium analytics',
        'Virtual tour support',
        '24/7 priority support',
      ],
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentData((prev) => ({ ...prev, [name]: value }));
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const groups = cleaned.match(/.{1,4}/g);
    return groups ? groups.join(' ').substr(0, 19) : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substr(0, 2) + '/' + cleaned.substr(2, 2);
    }
    return cleaned;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2500));

    toast({
      title: 'Payment Successful!',
      description: 'Your property listing has been activated.',
    });

    setIsProcessing(false);
    navigate('/dashboard');
  };

  const selectedPlanData = plans.find((p) => p.id === selectedPlan)!;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <Badge className="mb-4">Listing Fee</Badge>
          <h1 className="text-3xl font-bold text-foreground">
            Choose Your Listing Plan
          </h1>
          <p className="mt-2 text-muted-foreground">
            Select a plan that best suits your property listing needs
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Plans */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select a Plan</CardTitle>
                <CardDescription>
                  All plans include basic listing features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedPlan}
                  onValueChange={setSelectedPlan}
                  className="grid gap-4 md:grid-cols-3"
                >
                  {plans.map((plan) => (
                    <div key={plan.id} className="relative">
                      {plan.popular && (
                        <div className="absolute -top-2 left-1/2 z-10 -translate-x-1/2">
                          <Badge className="bg-primary">Most Popular</Badge>
                        </div>
                      )}
                      <RadioGroupItem
                        value={plan.id}
                        id={plan.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={plan.id}
                        className={cn(
                          'flex cursor-pointer flex-col rounded-xl border-2 p-4 transition-all',
                          'hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-secondary',
                          plan.popular && 'border-primary/50'
                        )}
                      >
                        <span className="text-lg font-semibold">{plan.name}</span>
                        <div className="mt-2">
                          <span className="text-3xl font-bold text-primary">
                            ${plan.price}
                          </span>
                          <span className="text-muted-foreground">/listing</span>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {plan.features.map((feature, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <CheckCircle2 className="h-4 w-4 text-success" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Details
                </CardTitle>
                <CardDescription>
                  Enter your card information to complete the payment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formatCardNumber(paymentData.cardNumber)}
                      onChange={(e) =>
                        setPaymentData((prev) => ({
                          ...prev,
                          cardNumber: e.target.value.replace(/\D/g, '').substr(0, 16),
                        }))
                      }
                      className="mt-1"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="cardName">Cardholder Name</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      placeholder="John Doe"
                      value={paymentData.cardName}
                      onChange={handleChange}
                      className="mt-1"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        name="expiry"
                        placeholder="MM/YY"
                        value={formatExpiry(paymentData.expiry)}
                        onChange={(e) =>
                          setPaymentData((prev) => ({
                            ...prev,
                            expiry: e.target.value.replace(/\D/g, '').substr(0, 4),
                          }))
                        }
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        type="password"
                        placeholder="123"
                        value={paymentData.cvv}
                        onChange={(e) =>
                          setPaymentData((prev) => ({
                            ...prev,
                            cvv: e.target.value.replace(/\D/g, '').substr(0, 4),
                          }))
                        }
                        className="mt-1"
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4" />
                    Your payment information is encrypted and secure
                  </div>

                  <Button
                    type="submit"
                    className="w-full gradient-primary shadow-primary"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Pay ${selectedPlanData.price}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{selectedPlanData.name}</p>
                    <p className="text-sm text-muted-foreground">Property Listing</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Listing Fee</span>
                    <span>${selectedPlanData.price}.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span>$0.00</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">${selectedPlanData.price}.00</span>
                </div>

                <div className="rounded-lg bg-muted p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-success" />
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-warning" />
                    <span>Instant activation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-primary" />
                    <span>Premium support</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Payment;
