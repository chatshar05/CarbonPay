import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const PROVIDERS = [
  { id: '1', name: 'Indraprastha Gas Limited', logo: '🔥' },
  { id: '2', name: 'Mahanagar Gas Limited', logo: '🔥' },
  { id: '3', name: 'Gujarat Gas Limited', logo: '🔥' },
  { id: '4', name: 'Adani Gas', logo: '🔥' },
];

export function GasBillPage() {

  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [consumerId, setConsumerId] = useState('');
  const [amount, setAmount] = useState('');

  const filteredProviders = PROVIDERS.filter(provider =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePay = async () => {

    if (!selectedProvider) {
      toast.error("Select a provider");
      return;
    }

    if (consumerId.length !== 12) {
      toast.error("Consumer ID must be 12 digits");
      return;
    }

    if (!amount) {
      toast.error("Enter amount");
      return;
    }

    const amountValue = parseFloat(amount);
    const token = localStorage.getItem("token");

    try {

      const res = await fetch("http://localhost:5004/api/transactions",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:token
        },
        body:JSON.stringify({
          type:"gas",
          amount:amountValue,
          provider:selectedProvider
        })
      });

      const data = await res.json();

      if(!res.ok){
        throw new Error(data.message);
      }

      /* SAVE TRANSACTION AFTER BACKEND RESPONSE */

      const transaction = {
        id: Date.now().toString(),
        date: new Date().toISOString().split("T")[0],
        description: "Gas Bill",
        amount: amountValue,
        category: "gas",
        merchant: selectedProvider,
        carbonEmission: data.carbonEmission || 0
      };

      const stored = localStorage.getItem("transactions");
      const transactions = stored ? JSON.parse(stored) : [];

      const updatedTransactions = [transaction,...transactions];

      localStorage.setItem("transactions",JSON.stringify(updatedTransactions));

      window.dispatchEvent(new Event("transactionUpdate"));

      toast.success("Gas bill paid successfully");

      setTimeout(()=>{
        navigate("/home");
      },1200);

    } catch(err) {

      console.log("Gas payment error:",err);
      toast.error("Payment failed");

    }

  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">

      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <ArrowLeft className="size-6" />
            </button>

            <h1 className="text-xl font-semibold">Gas Bill Payment</h1>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />

          <Input
            type="text"
            placeholder="Search by gas provider"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border-gray-700 text-white pl-12 h-14 rounded-full"
          />
        </div>
      </div>

      {/* Providers */}
      <div className="px-4 space-y-3">

        {filteredProviders.map((provider) => (

          <Card key={provider.id} className="bg-gray-800 border-gray-700">

            <CardContent className="p-4">

              <div
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => setSelectedProvider(provider.name)}
              >
                <div className="size-12 rounded-full bg-gray-700 flex items-center justify-center text-2xl">
                  {provider.logo}
                </div>

                <p className="font-medium">{provider.name}</p>
              </div>

              {selectedProvider === provider.name && (

                <div className="mt-4 space-y-3">

                  <Input
                    placeholder="Enter 12 digit Consumer ID"
                    value={consumerId}
                    onChange={(e)=>setConsumerId(e.target.value)}
                    maxLength={12}
                    className="bg-gray-900 border-gray-700 text-white"
                  />

                  <Input
                    placeholder="Enter Bill Amount"
                    value={amount}
                    onChange={(e)=>setAmount(e.target.value)}
                    className="bg-gray-900 border-gray-700 text-white"
                  />

                  <Button
                    onClick={handlePay}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    Pay Bill
                  </Button>

                </div>

              )}

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  );
}