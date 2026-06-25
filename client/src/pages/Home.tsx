import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Zap, Shield, TrendingUp, Users } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Zap,
      title: "Création Rapide",
      description: "Publiez vos produits numériques en quelques minutes avec notre interface intuitive.",
    },
    {
      icon: Shield,
      title: "Sécurité Garantie",
      description: "Vos fichiers et données sont protégés avec le chiffrement de niveau entreprise.",
    },
    {
      icon: TrendingUp,
      title: "Statistiques en Temps Réel",
      description: "Suivez vos ventes, revenus et performances avec un tableau de bord détaillé.",
    },
    {
      icon: Users,
      title: "Communauté Mondiale",
      description: "Connectez-vous avec des créateurs et des clients du monde entier.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
        <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          DigitalFlow
        </div>
        <div className="flex gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" className="border-slate-600 text-slate-200 hover:bg-slate-700">
                  Tableau de Bord
                </Button>
              </Link>
              <Link href="/create">
                <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                  Créer un Produit
                </Button>
              </Link>
            </>
          ) : (
            <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white">
              <a href={getLoginUrl()}>Se Connecter</a>
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl text-center space-y-8">
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="block">Créez, Partagez,</span>
            <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Vendez vos Produits Numériques
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            DigitalFlow est la plateforme ultime pour les créateurs. Transformez vos idées en produits numériques, gérez vos ventes et connectez-vous avec votre audience en toute simplicité.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href={isAuthenticated ? "/create" : getLoginUrl()}>
              <Button className="px-8 py-6 text-lg font-semibold bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-lg transition-all duration-300 hover:shadow-emerald-500/50">
                Commencer la Création
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-slate-600 text-slate-200 hover:bg-slate-700 rounded-lg shadow-lg transition-all duration-300">
                Explorer les Produits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Pourquoi Choisir DigitalFlow ?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-6 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-emerald-500 transition-colors">
                  <Icon className="w-12 h-12 text-emerald-400 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-slate-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-8 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12 rounded-lg border border-emerald-500/20">
          <h2 className="text-3xl font-bold">Prêt à Commencer ?</h2>
          <p className="text-slate-300">Rejoignez des milliers de créateurs qui vendent déjà leurs produits numériques sur DigitalFlow.</p>
          <Link href={isAuthenticated ? "/create" : getLoginUrl()}>
            <Button className="px-8 py-4 text-lg font-semibold bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-lg">
              Créer mon Premier Produit
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 px-4 py-8 text-center text-slate-400">
        <p>&copy; 2026 DigitalFlow. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
