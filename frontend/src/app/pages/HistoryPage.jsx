import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, ArrowUpRight, ArrowDownRight, Filter, Calendar, Download } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export function HistoryPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  
  const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'sent') return t.amount < 0;
    if (filter === 'received') return t.amount > 0;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="size-6" />
            </Button>
            <h1 className="text-xl font-bold">Transaction History</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
          >
            <Download className="size-5" />
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === 'all' ? 'bg-white text-purple-600' : 'bg-white/20 text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('sent')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === 'sent' ? 'bg-white text-purple-600' : 'bg-white/20 text-white'
            }`}
          >
            Sent
          </button>
          <button
            onClick={() => setFilter('received')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === 'received' ? 'bg-white text-purple-600' : 'bg-white/20 text-white'
            }`}
          >
            Received
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-4 py-6 space-y-3">
        {filteredTransactions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="size-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No transactions found</p>
            </CardContent>
          </Card>
        ) : (
          filteredTransactions.map((transaction) => (
            <Card key={transaction.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${
                      transaction.amount > 0
                        ? 'bg-gradient-to-br from-green-400 to-green-600'
                        : 'bg-gradient-to-br from-purple-400 to-purple-600'
                    }`}>
                      {transaction.amount > 0 ? (
                        <ArrowDownRight className="size-5 text-white" strokeWidth={2.5} />
                      ) : (
                        <ArrowUpRight className="size-5 text-white" strokeWidth={2.5} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{transaction.merchant}</p>
                      <p className="text-xs text-muted-foreground">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                        <Badge variant="secondary" className="text-xs">
                          {transaction.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-base ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {transaction.amount > 0 ? '+' : '-'}₹{Math.abs(transaction.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {transaction.carbonEmission.toFixed(1)} kg CO₂
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
