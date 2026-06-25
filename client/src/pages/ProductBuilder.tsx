import React, { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function ProductBuilder() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    file: null as File | null,
    thumbnail: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Connexion Requise</h1>
          <p className="text-slate-300 mb-6">Vous devez être connecté pour créer un produit.</p>
          <Button className="bg-emerald-500 hover:bg-emerald-600">
            <a href="/login">Se Connecter</a>
          </Button>
        </Card>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.price || !formData.file) {
      toast.error("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Implement product creation with file upload
      toast.success("Produit créé avec succès !");
      setLocation("/dashboard");
    } catch (error) {
      toast.error("Erreur lors de la création du produit.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Créer un Nouveau Produit</h1>

        <Card className="p-8 bg-slate-800 border-slate-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-slate-200">
                Titre du Produit *
              </Label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="Ex: Guide Complet du Marketing Digital"
                value={formData.title}
                onChange={handleInputChange}
                className="mt-2 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-slate-200">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Décrivez votre produit en détail..."
                value={formData.description}
                onChange={handleInputChange}
                className="mt-2 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                rows={5}
              />
            </div>

            {/* Price */}
            <div>
              <Label htmlFor="price" className="text-slate-200">
                Prix (USD) *
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                placeholder="29.99"
                value={formData.price}
                onChange={handleInputChange}
                className="mt-2 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                step="0.01"
                min="0"
              />
            </div>

            {/* File Upload */}
            <div>
              <Label htmlFor="file" className="text-slate-200">
                Fichier du Produit (PDF, ZIP, MP4, etc.) *
              </Label>
              <Input
                id="file"
                name="file"
                type="file"
                onChange={handleFileChange}
                className="mt-2 bg-slate-700 border-slate-600 text-white"
              />
              {formData.file && <p className="text-sm text-emerald-400 mt-2">Fichier sélectionné: {formData.file.name}</p>}
            </div>

            {/* Thumbnail Upload */}
            <div>
              <Label htmlFor="thumbnail" className="text-slate-200">
                Miniature (Image)
              </Label>
              <Input
                id="thumbnail"
                name="thumbnail"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-2 bg-slate-700 border-slate-600 text-white"
              />
              {formData.thumbnail && <p className="text-sm text-emerald-400 mt-2">Miniature sélectionnée: {formData.thumbnail.name}</p>}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg"
            >
              {isSubmitting ? "Création en cours..." : "Créer le Produit"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
