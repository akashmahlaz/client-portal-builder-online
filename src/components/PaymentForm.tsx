
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface PaymentFormProps {
  projectId: string;
  amount: number;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ projectId, amount, onSuccess, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  // This is a mock implementation - in reality, you'd connect to Razorpay here
  const handlePayment = async () => {
    // Validate form fields
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
      toast({
        title: "Missing information",
        description: "Please fill in all payment fields",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real implementation, you would initialize Razorpay and process the payment
      // For now, we'll simulate a successful payment
      
      // Record the payment in the database
      const { data, error } = await supabase
        .from('payments')
        .insert({
          project_id: projectId,
          amount: amount,
          payment_method: "Card",
          status: "completed",
          // In a real implementation, you would store the Razorpay payment ID
          razorpay_payment_id: `mock_${Date.now()}`
        });
        
      if (error) throw error;
      
      // Update the project status to indicate payment was made
      const { error: projectError } = await supabase
        .from('projects')
        .update({ status: 'active' })
        .eq('id', projectId);
        
      if (projectError) throw projectError;
      
      // Create a notification about the payment
      await supabase.from('notifications').insert({
        title: "Payment Received",
        message: `Payment of $${amount} was successfully processed for your project`,
        type: "success"
      });
      
      toast({
        title: "Payment successful!",
        description: `Your payment of $${amount} has been processed.`,
        variant: "default"
      });
      
      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error("Payment error:", error);
      toast({
        title: "Payment failed",
        description: error.message || "There was an error processing your payment",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 border rounded-lg bg-white">
      <h2 className="text-xl font-bold mb-4">Complete Your Payment</h2>
      <p className="mb-6 text-gray-600">Amount: ${amount.toFixed(2)}</p>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="cardName">Name on Card</Label>
          <Input
            id="cardName"
            placeholder="John Doe"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="cardNumber">Card Number</Label>
          <Input
            id="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value.replace(/[^\d]/g, ''))}
            maxLength={16}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="expiryDate">Expiry Date</Label>
            <Input
              id="expiryDate"
              placeholder="MM/YY"
              value={expiryDate}
              onChange={(e) => {
                const value = e.target.value.replace(/[^\d]/g, '');
                if (value.length <= 4) {
                  if (value.length > 2) {
                    setExpiryDate(`${value.slice(0, 2)}/${value.slice(2)}`);
                  } else {
                    setExpiryDate(value);
                  }
                }
              }}
              maxLength={5}
            />
          </div>
          <div>
            <Label htmlFor="cvv">CVV</Label>
            <Input
              id="cvv"
              placeholder="123"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/[^\d]/g, ''))}
              maxLength={3}
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex gap-4">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          className="bg-agency-blue"
          onClick={handlePayment}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : `Pay $${amount.toFixed(2)}`}
        </Button>
      </div>
      
      <div className="mt-4 text-xs text-gray-500 text-center">
        <p>This is a demonstration. No actual payment will be processed.</p>
        <p>In production, this would connect to Razorpay for secure payment processing.</p>
      </div>
    </div>
  );
};

export default PaymentForm;
