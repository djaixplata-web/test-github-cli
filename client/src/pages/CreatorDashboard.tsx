import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Trash2, Edit2, Plus, TrendingUp, DollarSign, ShoppingCart } from "lucide-react";

export default function CreatorDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalRevenue: 0,
    totalProducts: 0,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Connexion Requise</h1>
          <p className="text-slate-300 mb-6">Vous devez être connecté pour accéder au tableau de bord.</p>
          <Button className="bg-emerald-500 hover:bg-emerald-600">
            <a href="/login">Se Connecter</a>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">Tableau de Bord</h1>
            <p className="text-slate-400 mt-2">Bienvenue, {user?.name || "Créateur"} !</p>
          </div>
          <Link href="/create">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white flex items-center gap-2">
              <Plus size={20} />
              Nouveau Produit
            </Button>
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-slate-800 border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Ventes Totales</p>
                <p className="text-3xl font-bold mt-2">{stats.totalSales}</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-emerald-400 opacity-50" />
            </div>
          </Card>
          <Card className="p-6 bg-slate-800 border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Revenu Total</p>
                <p className="text-3xl font-bold mt-2">${stats.totalRevenue.toFixed(2)}</p>
              </div>
              <DollarSign className="w-12 h-12 text-cyan-400 opacity-50" />
            </div>
          </Card>
          <Card className="p-6 bg-slate-800 border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Produits Créés</p>
                <p className="text-3xl font-bold mt-2">{stats.totalProducts}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Products List */}
        <Card className="p-6 bg-slate-800 border-slate-700">
          <h2 className="text-2xl font-bold mb-6">Mes Produits</h2>
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400 mb-4">Vous n'avez pas encore créé de produit.</p>
              <Link href="/create">
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                  Créer mon Premier Produit
                </Button>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-300">Titre</th>
                    <th className="text-left py-3 px-4 text-slate-300">Prix</th>
                    <th className="text-left py-3 px-4 text-slate-300">Ventes</th>
                    <th className="text-left py-3 px-4 text-slate-300">Revenu</th>
                    <th className="text-left py-3 px-4 text-slate-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                      <td className="py-3 px-4">{product.title}</td>
                      <td className="py-3 px-4">${product.price}</td>
                      <td className="py-3 px-4">{product.sales || 0}</td>
                      <td className="py-3 px-4">${product.revenue || 0}</td>
                      <td className="py-3 px-4 flex gap-2">
                        <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          <Edit2 size={16} />
                        </Button>
                        <Button variant="outline" size="sm" className="border-red-600 text-red-400 hover:bg-red-900/20">
                          <Trash2 size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
