import React from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Wallet, Eye, EyeOff, TrendingUp, TrendingDown, Plus, ArrowUpRight } from 'lucide-react';

export function BalancePage() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = React.useState(true);
  
  const totalBalance = 4601.50;
  const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="size-6" />
          </Button>
          <h1 className="text-xl font-bold">My Balance</h1>
        </div>

        {/* Balance Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white/80 text-sm">Total Balance</p>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="text-white/80 hover:text-white"
              >
                {showBalance ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
              </button>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              {showBalance ? `₹${totalBalance.toFixed(2)}` : '****'}
            </h2>
            <div className="flex gap-3">
              <Button className="flex-1 bg-white text-purple-600 hover:bg-white/90">
                <Plus className="mr-2 size-4" />
                Add Money
              </Button>
              <Button variant="outline" className="flex-1 border-white/30 text-white hover:bg-white/10">
                Transfer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <TrendingUp className="size-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Income</p>
                  <p className="text-xl font-bold text-green-600">₹5,000</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 p-3 rounded-xl">
                  <TrendingDown className="size-6 text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Spent</p>
                  <p className="text-xl font-bold text-red-600">₹{totalSpent.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Linked Accounts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Linked Accounts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Wallet className="size-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Primary Account</p>
                  <p className="text-xs text-muted-foreground">•••• 7890</p>
                </div>
              </div>
              <p className="font-bold">₹{totalBalance.toFixed(2)}</p>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Wallet className="size-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Savings Account</p>
                  <p className="text-xs text-muted-foreground">•••• 4521</p>
                </div>
              </div>
              <p className="font-bold">₹3,250.00</p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-auto py-4">
              <div className="flex flex-col items-center gap-2">
                <Plus className="size-6" />
                <span className="text-sm">Add Money</span>
              </div>
            </Button>
            <Button variant="outline" className="h-auto py-4">
              <div className="flex flex-col items-center gap-2">
                <ArrowUpRight className="size-6" />
                <span className="text-sm">Withdraw</span>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
