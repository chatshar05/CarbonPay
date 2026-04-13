import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Tv } from "lucide-react";
import { toast } from "sonner";
import { calculateCarbonEmission } from "../utils/carbonCalculator";

const PROVIDERS = [
  { name: "DirecTV", price: "₹79.99" },
  { name: "Dish Network", price: "₹64.99" },
  { name: "Xfinity TV", price: "₹49.99" },
  { name: "Spectrum TV", price: "₹44.99" },
];

export function DTHPage() {
  const navigate = useNavigate();
  const [subscriberID, setSubscriberID] = useState("");

  const handleRecharge = async (provider) => {

    if (!subscriberID) {
      toast.error("Please enter subscriber ID");
      return;
    }

    const providerData = PROVIDERS.find((p) => p.name === provider);
    const amountValue = parseFloat(providerData.price.replace("₹", ""));

    const transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      description: "DTH Recharge",
      amount: amountValue,
      category: "entertainment",
      merchant: provider,
      carbonEmission: calculateCarbonEmission(amountValue, "entertainment"),
    };

    const stored = localStorage.getItem("transactions");
    const transactions = stored ? JSON.parse(stored) : [];

    const updatedTransactions = [transaction, ...transactions];

    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));

    window.dispatchEvent(new Event("transactionUpdate"));

    const token = localStorage.getItem("token");

    try {

      const res = await fetch("http://localhost:5004/api/recharge/dth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          provider,
          subscriberID,
          amount: amountValue,
        }),
      });

      if (!res.ok) {
        throw new Error("Recharge failed");
      }

      toast.success("DTH recharge successful");

      setTimeout(() => {
        navigate("/home");
      }, 1200);

    } catch (err) {
      toast.error("Recharge failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-4 py-6">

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
            <h1 className="text-xl font-bold">DTH Recharge</h1>
            <p className="text-sm text-white/80">Recharge your DTH connection</p>
          </div>

        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">

          <CardContent className="pt-6">

            <Label className="text-white text-sm mb-2 block">
              Subscriber ID
            </Label>

            <Input
              placeholder="Enter subscriber ID"
              value={subscriberID}
              onChange={(e) => setSubscriberID(e.target.value)}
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

                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Tv className="size-6 text-purple-600" />
                  </div>

                  <div>
                    <p className="font-semibold">{provider.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ₹{provider.price}
                    </p>
                  </div>

                </div>

                <Button
                  size="sm"
                  onClick={() => handleRecharge(provider.name)}
                  className="bg-purple-600"
                >
                  Recharge
                </Button>

              </div>

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  );
}