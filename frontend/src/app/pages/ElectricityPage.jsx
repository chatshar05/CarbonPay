import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ArrowLeft, Zap, Receipt, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const PROVIDERS = [
  "Pacific Gas & Electric",
  "Southern California Edison",
  "ConEd",
  "Duke Energy",
  "Florida Power & Light",
];

export function ElectricityPage() {

  const navigate = useNavigate();

  const [provider, setProvider] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [billFetched, setBillFetched] = useState(false);

  const handleFetchBill = () => {

    if (!provider || !accountNumber) {
      toast.error("Please select provider and enter account number");
      return;
    }

    setAmount("120.50");
    setBillFetched(true);

    toast.success("Bill details fetched successfully");
  };

  const handlePayBill = async () => {

    if (!provider || !accountNumber || !amount) {
      toast.error("Please fill all fields");
      return;
    }

    const amountValue = parseFloat(amount);

    const token = localStorage.getItem("token");

    try {

      const res = await fetch("http://localhost:5004/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          type: "electricity",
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
        description: "Electricity Bill",
        amount: amountValue,
        category: "electricity",
        merchant: provider,
        carbonEmission: data.carbonEmission || 0,
      };

      const stored = localStorage.getItem("transactions");
      const transactions = stored ? JSON.parse(stored) : [];

      const updatedTransactions = [transaction, ...transactions];

      localStorage.setItem("transactions", JSON.stringify(updatedTransactions));

      window.dispatchEvent(new Event("transactionUpdate"));

      toast.success("Electricity bill paid successfully");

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

      <div className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white px-4 py-6">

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
            <h1 className="text-xl font-bold">Electricity Bill Payment</h1>
            <p className="text-sm text-white/80">Pay your electricity bills</p>
          </div>

        </div>

      </div>

      <div className="px-4 py-6 space-y-4">

        <Card>

          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="size-5 text-yellow-600" />
              Bill Details
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">

            <div className="space-y-2">

              <Label>Electricity Provider</Label>

              <Select value={provider} onValueChange={setProvider}>

                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select your provider" />
                </SelectTrigger>

                <SelectContent>

                  {PROVIDERS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}

                </SelectContent>

              </Select>

            </div>

            <div className="space-y-2">

              <Label>Account Number</Label>

              <Input
                placeholder="Enter your account number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="h-11"
              />

            </div>

            {!billFetched && (

              <Button
                onClick={handleFetchBill}
                variant="outline"
                className="w-full h-11"
              >
                <Receipt className="mr-2 size-4" />
                Fetch Bill Details
              </Button>

            )}

          </CardContent>

        </Card>

        {billFetched && (
          <>
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-yellow-700">
                  ₹{amount}
                </p>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="size-4 text-green-600" />
                  <p className="text-green-700">
                    This payment will add carbon emission to your footprint
                  </p>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handlePayBill}
              className="w-full h-12 text-base bg-gradient-to-r from-yellow-500 to-orange-600"
            >
              <Zap className="mr-2 size-5" />
              Pay ₹{amount}
            </Button>
          </>
        )}

      </div>

    </div>
  );
}