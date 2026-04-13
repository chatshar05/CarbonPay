import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, ShoppingBag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const CATEGORIES = [
  { id: '1', name: 'Fresh Vegetables', icon: '🥬', color: 'from-green-500 to-green-600' },
  { id: '2', name: 'Fruits', icon: '🍎', color: 'from-red-500 to-red-600' },
  { id: '3', name: 'Dairy Products', icon: '🥛', color: 'from-blue-500 to-blue-600' },
  { id: '4', name: 'Medicines', icon: '💊', color: 'from-purple-500 to-purple-600' },
  { id: '5', name: 'Health Supplements', icon: '💪', color: 'from-orange-500 to-orange-600' },
  { id: '6', name: 'Personal Care', icon: '🧴', color: 'from-pink-500 to-pink-600' },
];

export function GroceriesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
              <ArrowLeft className="size-6" />
            </button>
            <h1 className="text-xl font-semibold">Groceries & Medicines</h1>
          </div>
        </div>
      </header>

      {/* Promotional Banner */}
      <div className="px-4 py-6">
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Get 20% Off</h3>
            <p className="text-sm mb-4">On your first grocery order above $50</p>
            <Button className="bg-white text-green-700 hover:bg-gray-100 rounded-full px-6">
              Shop Now
            </Button>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-8xl opacity-30">🛒</div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search for products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border-gray-700 text-white pl-12 h-14 rounded-full"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4">
        <h2 className="text-lg font-semibold mb-4">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              className="p-6 bg-gray-800 hover:bg-gray-750 rounded-2xl transition-all transform hover:scale-105"
              onClick={() => navigate(`/groceries/${category.id}`)}
            >
              <div className="text-5xl mb-3">{category.icon}</div>
              <p className="font-semibold text-sm">{category.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Coming Soon Message */}
      <div className="px-4 mt-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6 text-center">
            <ShoppingBag className="size-12 mx-auto mb-3 text-gray-500" />
            <h3 className="font-semibold mb-2">Coming Soon</h3>
            <p className="text-sm text-gray-400">
              Full grocery and medicine delivery feature will be available soon
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
