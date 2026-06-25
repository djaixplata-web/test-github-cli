import React, { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRoute } from "wouter";
import { toast } from "sonner";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ProductDetail() {
  const { isAuthenticated } = useAuth();
  const [match, params] = useRoute("/product/:id");
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    // TODO: Fetch product details from API
    if (params?.id) {
      // Simulated product data
      setProduct({
        id: params.id,
        title: "Guide Complet du Marketing Digital",
        description: "Apprenez les stratégies modernes du marketing digital avec ce guide complet.",
        price: 29.99,
        thumbnailUrl: "https://via.placeholder.com/400x300",
        createdAt: new Date(),
      });
      setIsLoading(false);
    }
  }, [params?.id]);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error("Vous devez être connecté pour acheter.");
      return;
    }

    setIsCheckingOut(true);

    try {
      // TODO: Implement Stripe checkout
      toast.success("Redirection vers le paiement...");
    } catch (error) {
      toast.error("Erreur lors du paiement.");
      console.error(error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Produit Non Trouvé</h1>
          <Link href="/">
            <Button className="bg-emerald-500 hover:bg-emerald-600">
              Retour à l'Accueil
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/">
          <Button variant="outline" className="mb-8 border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center gap-2">
            <ArrowLeft size={18} />
            Retour
          </Button>
        </Link>

        {/* Product Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div>
            <img
              src={product.thumbnailUrl}
              alt={product.title}
              className="w-full rounded-lg border border-slate-700"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{product.title}</h1>
              <p className="text-slate-400">
                Créé le {new Date(product.createdAt).toLocaleDateString("fr-FR")}
              </p>
            </div>

            <p className="text-slate-300 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <Card className="p-6 bg-slate-800 border-slate-700">
              <p className="text-slate-400 text-sm mb-2">Prix</p>
              <p className="text-4xl font-bold text-emerald-400">
                ${product.price.toFixed(2)}
              </p>
            </Card>

            {/* Purchase Button */}
            <Button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              {isCheckingOut ? "Traitement..." : "Acheter Maintenant"}
            </Button>

            {/* Features */}
            <Card className="p-6 bg-slate-800 border-slate-700">
              <h3 className="font-semibold mb-4">Inclus dans ce produit :</h3>
              <ul className="space-y-2 text-slate-300">
                <li>✓ Accès immédiat au téléchargement</li>
                <li>✓ Lien de téléchargement sécurisé</li>
                <li>✓ Support par email</li>
                <li>✓ Mises à jour futures incluses</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
