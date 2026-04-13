import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Droplets } from 'lucide-react';
import { toast } from 'sonner';

const PROVIDERS = [
  { name: 'City Water Department', price: '₹45.00' },
  { name: 'Municipal Water Supply', price: '₹38.50' },
  { name: 'Metro Water Services', price: '₹52.00' },
  { name: 'Local Water Board', price: '₹41.25' },
];

export function WaterBillPage() {
  const navigate = useNavigate();
  const [accountNumber, setAccountNumber] = useState('');

  const handlePayBill = (provider) => {
    toast.success(`Water bill payment for ${provider} initiated`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white px-4 py-6">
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
            <h1 className="text-xl font-bold">Water Bill Payment</h1>
            <p className="text-sm text-white/80">Pay your water bills</p>
          </div>
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="pt-6">
            <Label htmlFor="account" className="text-white text-sm mb-2 block">
              Account Number
            </Label>
            <Input
              id="account"
              placeholder="Enter account number"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              className="bg-white h-11"
            />
          </CardContent>
        </Card>
      </div>

      <div className="px-4 py-6 space-y-3">
        <h2 className="font-bold text-lg mb-4">Select Provider</h2>
        {PROVIDERS.map((provider, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-cyan-100 p-3 rounded-lg">
                    <Droplets className="size-6 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{provider.name}</p>
                    <p className="text-sm text-muted-foreground">Amount: {provider.price}</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => handlePayBill(provider.name)}
                  className="bg-cyan-600"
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
