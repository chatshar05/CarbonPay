import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Smartphone, Zap, Users } from "lucide-react";
import { toast } from "sonner";
import { calculateCarbonEmission } from "../utils/carbonCalculator";

const PLANS = [
  {
    id: 1,
    amount: 29,
    validity: "28 days",
    data: "1.5GB/day",
    type: "Popular",
  },
  {
    id: 2,
    amount: 49,
    validity: "28 days",
    data: "2GB/day",
    type: "Recommended",
  },
  {
    id: 3,
    amount: 99,
    validity: "56 days",
    data: "2GB/day",
    type: "Best Value",
  },
  {
    id: 4,
    amount: 149,
    validity: "84 days",
    data: "2GB/day",
    type: "Long Term",
  },
  {
    id: 5,
    amount: 199,
    validity: "28 days",
    data: "Unlimited",
    type: "Premium",
  },
  {
    id: 6,
    amount: 299,
    validity: "84 days",
    data: "Unlimited",
    type: "Premium+",
  },
];

export function MobileRechargePage() {
  const navigate = useNavigate();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleRecharge = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Please enter valid phone number");
      return;
    }

    if (!selectedPlan) {
      toast.error("Please select a plan");
      return;
    }

    const plan = PLANS.find((p) => p.id === selectedPlan);
    const amountValue = plan.amount;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:5004/api/recharge/mobile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          number: phoneNumber,
          operator: "Mobile Recharge",
          amount: amountValue,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      toast.success("Recharge successful");

      setTimeout(() => {
        navigate("/home");
      }, 1200);
    } catch (err) {
      toast.error("Recharge failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white px-4 py-6">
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
            <h1 className="text-xl font-bold">Mobile Recharge</h1>
            <p className="text-sm text-white/80">Prepaid & Postpaid</p>
          </div>
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="pt-6">
            <Label className="text-white text-sm mb-2 block">
              Mobile Number
            </Label>

            <Input
              type="tel"
              placeholder="Enter 10 digit number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="bg-white h-12 text-lg"
              maxLength={10}
            />
          </CardContent>
        </Card>
      </div>

      {/* Plans */}
      <div className="px-4 py-6 space-y-4">
        <h2 className="font-bold text-lg">Select a Plan</h2>

        <div className="grid grid-cols-2 gap-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? "ring-2 ring-blue-600 shadow-md"
                  : "hover:shadow-md"
              }`}
            >
              <CardContent className="pt-4 pb-4">
                <p className="text-2xl font-bold mb-1">₹{plan.amount}</p>

                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Zap className="size-3" />
                  {plan.data}
                </p>

                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="size-3" />
                  Validity: {plan.validity}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button
          onClick={handleRecharge}
          disabled={!phoneNumber || !selectedPlan}
          className="w-full h-12 text-base bg-gradient-to-r from-blue-600 to-blue-700"
        >
          <Smartphone className="mr-2 size-5" />
          Proceed to Pay
        </Button>
      </div>
    </div>
  );
}
