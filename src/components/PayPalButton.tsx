import { PayPalButtons } from '@paypal/react-paypal-js';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface PayPalButtonProps {
  amount: number;
  projectId: string;
  onSuccess: (details: any) => void;
}

const PayPalButton: React.FC<PayPalButtonProps> = ({ amount, projectId, onSuccess }) => {
  return (
    <PayPalButtons
      style={{
        layout: 'vertical',
        color: 'gold',
        shape: 'rect',
        label: 'pay'
      }}
      createOrder={async () => {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_URL}/api/payments/create-order`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              project_id: projectId,
              amount: amount
            })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Failed to create order');
          return data.orderID;
        } catch (error: any) {
          console.error('Create order error:', error);
          toast.error(error.message);
          throw error;
        }
      }}
      onApprove={async (data) => {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_URL}/api/payments/capture-order`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              orderID: data.orderID
            })
          });
          const result = await res.json();
          if (result.success) {
            onSuccess(result.details);
          } else {
            throw new Error(result.error || 'Payment capture failed');
          }
        } catch (error: any) {
          console.error('Capture error:', error);
          toast.error(error.message);
        }
      }}
      onError={(err) => {
        console.error('PayPal error:', err);
        toast.error('Payment failed. Please try again.');
      }}
      onCancel={() => {
        toast.info('Payment cancelled.');
      }}
    />
  );
};

export default PayPalButton;