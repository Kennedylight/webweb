// app/shop/page.tsx ou pages/shop.tsx
'use client'
import { useEffect } from "react";
import CaapPayButton from "./components/button";
 

export default function ShopPage() {

   useEffect(() => {
    // Charge le script une seule fois
    if (document.getElementById('caappay-script')) return;

    const script = document.createElement('script');
    script.id = 'caappay-script';
    script.src = 'https://caappayv5.vercel.app/public';
    script.onload = () => {
      window.CaapPay.init({ publicKey: 'pk_live_fa09e99e6034dca350228dcce72a4528', currency: 'XAF' });
    };
    document.body.appendChild(script);
    console.log('yo')
  }, []);
  return (
    <div className="w-full h-screen  flex justify-center items-center">
      <div className="space-y-6">
        <h1>Mon produit - 5000 XAF</h1>

      <CaapPayButton
        amount={100}
        currency={"XAF"}
        onSuccess={(data) => {
          console.log('Payé !', data);
          // router.push('/merci') par exemple
        }}
        onError={(err) => {
          console.log('Erreur', err);
        }}
      />
      </div>
    </div>
  );
}