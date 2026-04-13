import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const PROVIDERS = [
  { id: '1', name: 'Airtel Postpaid', logo: '🔴' },
  { id: '2', name: 'Jio Postpaid', logo: '💙' },
  { id: '3', name: 'Vi Postpaid', logo: '🔴' },
  { id: '4', name: 'BSNL Postpaid', logo: '📱' },
];

const RECENTS = [
  { id: '1', name: 'Airtel', number: '9599523011', amount: '499', date: '05 Feb 2026', logo: '🔴' },
];

export function PostpaidPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProviders = PROVIDERS.filter(provider =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <ArrowLeft className="size-6" />
            </button>
            <h1 className="text-xl font-semibold">Postpaid Bill Payment</h1>
          </div>
          <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="2"/>
              <circle cx="12" cy="5" r="2"/>
              <circle cx="12" cy="19" r="2"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by operator"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border-gray-700 text-white pl-12 h-14 rounded-full"
          />
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="px-4 mb-6">
        <Card className="bg-gray-800 border-gray-700 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Pay postpaid bills hassle-free</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Get cashback and rewards on every payment
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6">
                  View Offers
                </Button>
              </div>
              <div className="text-6xl">📱</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recents */}
      {RECENTS.length > 0 && (
        <div className="px-4 mb-6">
          <h2 className="text-lg font-semibold mb-4">Recents</h2>
          <div className="space-y-2">
            {RECENTS.map((recent) => (
              <Card key={recent.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-full bg-gray-700 flex items-center justify-center text-2xl">
                        {recent.logo}
                      </div>
                      <div>
                        <p className="font-semibold">{recent.name}</p>
                        <p className="text-sm text-gray-400">{recent.number}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Last Paid: ₹{recent.amount} on {recent.date}
                        </p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                      <MoreVertical className="size-5" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Providers List */}
      <div className="px-4">
        <h2 className="text-lg font-semibold mb-4">All Operators</h2>
        <div className="space-y-2">
          {filteredProviders.map((provider) => (
            <button
              key={provider.id}
              className="w-full flex items-center gap-4 p-4 bg-gray-800 hover:bg-gray-750 rounded-xl transition-colors"
              onClick={() => navigate(`/postpaid/${provider.id}`)}
            >
              <div className="size-12 rounded-full bg-gray-700 flex items-center justify-center text-2xl">
                {provider.logo}
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium">{provider.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
