import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Wifi } from "lucide-react";
import { toast } from "sonner";

const PROVIDERS = [
  { name: "AT&T Fiber", speed: "1000 Mbps", price: "₹69.99" },
  { name: "Verizon Fios", speed: "940 Mbps", price: "₹79.99" },
  { name: "Xfinity", speed: "800 Mbps", price: "₹59.99" },
  { name: "Spectrum", speed: "500 Mbps", price: "₹49.99" },
];

export function BroadbandPage() {

  const navigate = useNavigate();
  const [accountNumber, setAccountNumber] = useState("");

  const handlePayBill = async (provider) => {

    if (!accountNumber) {
      toast.error("Please enter account number");
      return;
    }

    const providerData = PROVIDERS.find((p) => p.name === provider);

    if (!providerData) {
      toast.error("Provider not found");
      return;
    }

    const amountValue = parseFloat(providerData.price.replace("₹", ""));

    const token = localStorage.getItem("token");

    try {

      const res = await fetch("http://localhost:5004/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          type: "broadband",
          amount: amountValue,
          provider: provider,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      /* SAVE TO LOCAL STORAGE AFTER BACKEND RESPONSE */

      const transaction = {
        id: Date.now().toString(),
        date: new Date().toISOString().split("T")[0],
        description: "Broadband Bill",
        amount: amountValue,
        category: "broadband",
        merchant: provider,
        carbonEmission: data.carbonEmission || 0,
      };

      const stored = localStorage.getItem("transactions");
      const transactions = stored ? JSON.parse(stored) : [];

      const updatedTransactions = [transaction, ...transactions];

      localStorage.setItem("transactions", JSON.stringify(updatedTransactions));

      window.dispatchEvent(new Event("transactionUpdate"));

      toast.success("Broadband bill paid successfully");

      setTimeout(() => {
        navigate("/home");
      }, 1200);

    } catch (err) {

      console.log(err);
      toast.error("Payment failed");

    }

  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white px-4 py-6">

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
            <h1 className="text-xl font-bold">Broadband & Internet</h1>
            <p className="text-sm text-white/80">Pay your internet bills</p>
          </div>

        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">

          <CardContent className="pt-6">

            <Label className="text-white text-sm mb-2 block">
              Account Number
            </Label>

            <Input
              placeholder="Enter your account number"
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

                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <Wifi className="size-6 text-indigo-600" />
                  </div>

                  <div>
                    <p className="font-semibold">{provider.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {provider.speed}
                    </p>
                  </div>

                </div>

                <div className="text-right">

                  <p className="font-bold text-lg">{provider.price}</p>

                  <Button
                    size="sm"
                    onClick={() => handlePayBill(provider.name)}
                    className="mt-2 bg-indigo-600"
                  >
                    Pay Bill
                  </Button>

                </div>

              </div>

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  );
}