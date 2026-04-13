import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import { Card, CardContent } from "./ui/card";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

import {
  QrCode,
  Send,
  Smartphone,
  Wallet,
  ArrowUpRight,
  User,
  Zap,
  Wifi,
  Home,
  CircleDollarSign,
  Receipt,
  Leaf,
} from "lucide-react";

import { toast } from "sonner";
import { calculateCarbonEmission } from "../utils/carbonCalculator";
import { QRScanner } from "./QRScanner";

export function PaymentsView() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [activeDialog, setActiveDialog] = useState(null);

  const [currentBanner, setCurrentBanner] = useState(0);

  const [sendMoney, setSendMoney] = useState({
    upiId: "",
    amount: "",
    note: "",
  });

  const banners = [
    {
      title: "Track Your Carbon Footprint",
      description: "Every payment shows environmental impact",
      gradient: "from-green-500 via-emerald-600 to-teal-700",
      icon: Leaf,
    },

    {
      title: "Instant Cashback Rewards",
      description: "Earn rewards on transactions",
      gradient: "from-purple-500 via-pink-600 to-rose-600",
      icon: Send,
    },

    {
      title: "Zero Transaction Fees",
      description: "Send money to anyone instantly",
      gradient: "from-blue-500 via-indigo-600 to-purple-700",
      icon: Wallet,
    },
  ];

  useEffect(() => {
    const loadTransactions = () => {
      const stored = localStorage.getItem("transactions");

      if (stored) {
        setTransactions(JSON.parse(stored));
      }
    };

    loadTransactions();

    window.addEventListener("transactionUpdate", loadTransactions);

    return () => {
      window.removeEventListener("transactionUpdate", loadTransactions);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const handleSendMoney = () => {
    if (!sendMoney.upiId || !sendMoney.amount) {
      toast.error("Please fill all fields");
      return;
    }

    const amount = Number(sendMoney.amount);

    if (isNaN(amount) || amount <= 0) {
      toast.error("Enter valid amount");
      return;
    }

    const transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      description: sendMoney.note || `Money sent to ${sendMoney.upiId}`,
      amount,
      category: "other",
      merchant: sendMoney.upiId,
      carbonEmission: calculateCarbonEmission(amount, "other") || 0,
    };

    const updated = [transaction, ...transactions];

    setTransactions(updated);

    localStorage.setItem("transactions", JSON.stringify(updated));

    window.dispatchEvent(new Event("transactionUpdate"));

    toast.success(`₹${amount.toFixed(2)} sent successfully`);

    setActiveDialog(null);

    setSendMoney({
      upiId: "",
      amount: "",
      note: "",
    });
  };

  return (
    <div className="space-y-6 pb-24">
      {showQRScanner && <QRScanner onClose={() => setShowQRScanner(false)} />}

      {/* Banner Carousel */}

      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${currentBanner * 100}%)` }}
        >
          {banners.map((banner, index) => {
            const Icon = banner.icon;

            return (
              <div
                key={index}
                className={`min-w-full bg-gradient-to-r ${banner.gradient} text-white px-6 py-8`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Icon className="size-6" />
                      {banner.title}
                    </h3>

                    <p className="text-sm opacity-90 mt-2">
                      {banner.description}
                    </p>
                  </div>

                  <Icon className="size-20 opacity-20" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Money Transfer */}

      <Card className="border shadow-sm">
        <CardContent className="py-4">
          <h3 className="font-bold text-base mb-4 flex items-center gap-2">
            <Send className="size-5 text-blue-600" />
            Money Transfer
          </h3>

          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={() => navigate("/balance")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
            >
              <Wallet className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600 font-medium">To Bank</span>
            </button>

            <button
              onClick={() => setActiveDialog("send")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
            >
              <User className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600 font-medium">
                To Mobile
              </span>
            </button>

            <button
              onClick={() => setShowQRScanner(true)}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
            >
              <QrCode className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600 font-medium">Scan QR</span>
            </button>

            <button className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-all active:scale-95">
              <CircleDollarSign className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600 font-medium">Balance</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Recharge & Bills */}

      <Card className="border shadow-sm">
        <CardContent className="py-4">
          <h3 className="font-bold text-base mb-4 flex items-center gap-2">
            <Zap className="size-5 text-yellow-600" />
            Recharge & Bills
          </h3>

          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={() => navigate("/mobile-recharge")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50"
            >
              <Smartphone className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600">Mobile</span>
            </button>

            <button
              onClick={() => navigate("/broadband")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50"
            >
              <Wifi className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600">Broadband</span>
            </button>

            <button
              onClick={() => navigate("/electricity")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50"
            >
              <Zap className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600">Electricity</span>
            </button>

            <button
              onClick={() => navigate("/gas-bill")}
              className="flex flex-col items-center gap-3 p-2 rounded-xl hover:bg-gray-50"
            >
              <Home className="size-12 text-blue-600" />

              <span className="text-xs text-gray-600">Gas</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}

      <Card className="border shadow-sm">
        <CardContent className="py-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Receipt className="size-5 text-gray-600" />
              Recent Transactions
            </h3>

            <button
              onClick={() => navigate("/history")}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              See All
            </button>
          </div>

          <div className="space-y-2">
            {transactions.slice(0, 5).map((transaction) => {
              const amount = Number(transaction.amount) || 0;
              const carbon = Number(transaction.carbonEmission) || 0;

              return (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-3 px-3 rounded-xl bg-gray-50 hover:bg-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600">
                      <ArrowUpRight className="size-5 text-white" />
                    </div>

                    <div>
                      <p className="font-semibold text-sm">
                        {transaction.merchant}
                      </p>

                      <p className="text-xs text-gray-500">
                        {transaction.date}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-sm">
                      -₹{Math.abs(amount).toFixed(2)}
                    </p>

                    <p className="text-xs text-gray-500">
                      {carbon.toFixed(1)} kg CO₂
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Send Money Dialog */}

      <Dialog
        open={activeDialog === "send"}
        onOpenChange={(open) => setActiveDialog(open ? "send" : null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Money</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Label>UPI ID</Label>

            <Input
              value={sendMoney.upiId}
              onChange={(e) =>
                setSendMoney({ ...sendMoney, upiId: e.target.value })
              }
            />

            <Label>Amount</Label>

            <Input
              type="number"
              value={sendMoney.amount}
              onChange={(e) =>
                setSendMoney({ ...sendMoney, amount: e.target.value })
              }
            />

            <Button onClick={handleSendMoney}>Send Money</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
