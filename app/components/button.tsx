
'use client';

declare global {
  interface Window {
    CaapPay: {
      init: (config: { publicKey: string; currency?: string }) => void;
      pay: (options: {
        amount: number;
        onSuccess?: (data: unknown) => void;
        onError?: (err: unknown) => void;
      }) => void;
    };
    openCaapPayWidget?: (options?: unknown) => void; // si tu gardes l’ancien nom
  }
}

interface CaapPayButtonProps {
  amount: number;
  currency:string;
  onSuccess?: (data: unknown) => void;
  onError?: (err: unknown) => void;
}

export default function CaapPayButton({ amount, onSuccess, onError }: CaapPayButtonProps) {
  
 

  const handlePay = () => {
    window.CaapPay.pay({
      amount,
      onSuccess: (data: unknown) => {
        console.log('Paiement réussi', data);
        onSuccess?.(data);
      },
      onError: (err: unknown) => {
        console.log('Échec', err);
        onError?.(err);
      },
    });
  };

  return (
    <button onClick={handlePay} className="px-4 py-2 border-white border hover:bg-white hover:text-black duration-700 transition-all rounded-lg">
      Payer avec CaapPay
    </button>
  );
}