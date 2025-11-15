'use client';

import { useState } from 'react';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useToast } from '@/hooks/use-toast';
import { createOrder, captureOrder } from '@/lib/actions';

const PremiumCheckoutForm = () => {
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);

  const initialOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test',
    currency: 'USD',
    intent: 'capture',
  };

  const handleCreateOrder = async () => {
    try {
      const orderID = await createOrder();
      return orderID;
    } catch (err: any) {
      setError(err.message);
      toast({
        variant: 'destructive',
        title: 'Error creating order',
        description: 'Could not connect to PayPal. Please try again.',
      });
      throw err;
    }
  };

  const handleOnApprove = async (data: { orderID: string }) => {
    try {
      await captureOrder(data.orderID);
      toast({
        title: 'Payment Successful!',
        description: 'Thank you for your purchase. Your premium membership is now active.',
      });
    } catch (err: any) {
      setError(err.message);
      toast({
        variant: 'destructive',
        title: 'Payment Failed',
        description: 'There was an issue processing your payment. Please try again.',
      });
    }
  };

  if (!process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID) {
    return (
        <div className="text-center text-destructive p-4 border border-destructive rounded-md bg-destructive/10">
            <p className="font-bold">PayPal Not Configured</p>
            <p className="text-sm">The payment system is not yet enabled. Please configure PayPal credentials in the environment file.</p>
        </div>
    )
  }

  return (
    <PayPalScriptProvider options={initialOptions}>
      {error && <p className="text-destructive text-center mb-4">{error}</p>}
      <PayPalButtons
        style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'paypal' }}
        createOrder={handleCreateOrder}
        onApprove={handleOnApprove}
        onError={(err) => {
          setError(err.toString());
          toast({
            variant: 'destructive',
            title: 'An unknown PayPal error occurred',
            description: 'Please refresh the page and try again.',
          });
        }}
      />
    </PayPalScriptProvider>
  );
};

export { PremiumCheckoutForm };
