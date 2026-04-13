import React from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Landmark, TrendingDown, Clock, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const LOAN_TYPES = [
  {
    id: 1,
    name: 'Personal Loan',
    icon: '💰',
    rate: '8.5% p.a.',
    amount: 'Up to ₹50,000',
    tenure: '12-60 months',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    name: 'Home Loan',
    icon: '🏠',
    rate: '6.5% p.a.',
    amount: 'Up to ₹500,000',
    tenure: '5-30 years',
    color: 'from-green-500 to-green-600',
  },
  {
    id: 3,
    name: 'Auto Loan',
    icon: '🚗',
    rate: '7.0% p.a.',
    amount: 'Up to ₹75,000',
    tenure: '12-84 months',
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 4,
    name: 'Education Loan',
    icon: '🎓',
    rate: '5.5% p.a.',
    amount: 'Up to ₹100,000',
    tenure: '5-15 years',
    color: 'from-orange-500 to-orange-600',
  },
];

export function LoansPage() {
  const navigate = useNavigate();

  const handleApply = (loanName) => {
    toast.success(`Application for ${loanName} initiated`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="size-6" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Loans & Credit</h1>
            <p className="text-sm text-white/80">Find the best loan for you</p>
          </div>
        </div>

        {/* Credit Score Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Your Credit Score</p>
                <h2 className="text-4xl font-bold">750</h2>
                <p className="text-xs text-white/70 mt-1">Excellent</p>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <TrendingDown className="size-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Loan Options */}
      <div className="px-4 py-6 space-y-4">
        <h2 className="font-bold text-lg mb-4">Available Loans</h2>
        
        {LOAN_TYPES.map((loan) => (
          <Card key={loan.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`text-4xl bg-gradient-to-br ${loan.color} p-3 rounded-2xl`}>
                    {loan.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{loan.name}</h3>
                    <p className="text-sm text-green-600 font-medium">{loan.rate}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-start gap-2">
                  <Landmark className="size-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Loan Amount</p>
                    <p className="text-sm font-medium">{loan.amount}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="size-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Tenure</p>
                    <p className="text-sm font-medium">{loan.tenure}</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => handleApply(loan.name)}
                className={`w-full bg-gradient-to-r ${loan.color}`}
              >
                <CheckCircle className="mr-2 size-4" />
                Apply Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
