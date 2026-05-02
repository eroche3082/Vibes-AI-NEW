import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  PaymentElement,
  Elements,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { createPaymentIntent, confirmPayment } from '@/lib/paymentService';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

// Make sure to call loadStripe outside of a component's render to avoid
// recreating the Stripe object on every render.
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface PaymentFormProps {
  clientSecret: string;
  amount: number;
  onSuccess: (paymentId: string) => void;
  onCancel: () => void;
}

function PaymentForm({ clientSecret, amount, onSuccess, onCancel }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      return;
    }

    setIsProcessing(true);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-confirmation`,
        },
        redirect: 'if_required',
      });

      if (error) {
        setErrorMessage(error.message);
        toast({
          title: 'Payment failed',
          description: error.message,
          variant: 'destructive',
        });
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        toast({
          title: 'Payment successful',
          description: `Your payment of $${(amount / 100).toFixed(2)} was successful!`,
        });
        onSuccess(paymentIntent.id);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <PaymentElement />
      
      {errorMessage && (
        <div className="text-red-500 text-sm mt-2">{errorMessage}</div>
      )}
      
      <div className="flex justify-end gap-2 mt-4">
        <Button 
          type="button" 
          onClick={onCancel}
          variant="outline"
          disabled={isProcessing}
        >
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={!stripe || isProcessing}
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            `Pay $${(amount / 100).toFixed(2)}`
          )}
        </Button>
      </div>
    </form>
  );
}

interface InChatPaymentProps {
  userId: number;
  amount: number;
  description: string;
  metadata?: Record<string, any>;
  onSuccess: () => void;
  onCancel: () => void;
}

export function InChatPayment({ 
  userId, 
  amount, 
  description,
  metadata = {},
  onSuccess, 
  onCancel 
}: InChatPaymentProps) {
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const initializePayment = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Create a PaymentIntent
        const { clientSecret, paymentId } = await createPaymentIntent(
          amount / 100, // Convert to dollars for the API
          userId,
          {
            description,
            ...metadata
          }
        );
        
        setClientSecret(clientSecret);
        setPaymentId(paymentId);
      } catch (err: any) {
        setError(err.message || 'Failed to initialize payment');
        toast({
          title: 'Payment Error',
          description: err.message || 'Failed to initialize payment',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    initializePayment();
  }, [userId, amount, description, metadata, toast]);

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    try {
      // Confirm the payment on the backend
      await confirmPayment(paymentIntentId, userId);
      onSuccess();
    } catch (err: any) {
      toast({
        title: 'Payment confirmation error',
        description: err.message || 'There was an error confirming your payment',
        variant: 'destructive',
      });
    }
  };

  // Show loading spinner
  if (loading) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Processing Payment</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center py-6">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  // Show error
  if (error) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-red-500">Payment Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{error}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={onCancel} className="w-full">Close</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Complete Your Payment</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
        
        {clientSecret && (
          <Elements
            stripe={stripePromise}
            options={{ clientSecret }}
          >
            <PaymentForm 
              clientSecret={clientSecret}
              amount={amount}
              onSuccess={handlePaymentSuccess}
              onCancel={onCancel}
            />
          </Elements>
        )}
      </CardContent>
    </Card>
  );
}