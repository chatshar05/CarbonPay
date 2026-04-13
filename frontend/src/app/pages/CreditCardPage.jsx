import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

const BANKS = [
  { name: 'Chase', logo: '💳' },
  { name: 'Bank of America', logo: '🏦' },
  { name: 'Citibank', logo: '💵' },
  { name: 'Wells Fargo', logo: '🏛️' },
  { name: 'American Express', logo: '💎' },
];

export function CreditCardPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  const handlePayBill = (bank) => {
    toast.success(`Credit card bill payment for ${bank} initiated`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-700 text-white px-4 py-6">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="size-6" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Credit Card Bill</h1>
            <p className="text-sm text-white/80">Pay your credit card bills</p>
          </div>
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="pt-6">
            <Label htmlFor="card" className="text-white text-sm mb-2 block">
              Card Number (Last 4 Digits)
            </Label>
            <Input
              id="card"
              placeholder="XXXX"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="bg-white h-11"
              maxLength={4}
            />
          </CardContent>
        </Card>
      </div>

      <div className="px-4 py-6 space-y-3">
        <h2 className="font-bold text-lg mb-4">Select Bank</h2>
        {BANKS.map((bank, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{bank.logo}</div>
                  <p className="font-semibold">{bank.name}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => handlePayBill(bank.name)}
                  className="bg-purple-600"
                >
                  Pay Bill
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
