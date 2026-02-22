"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ChevronRight, Menu, Search, User } from "lucide-react";
import Image from "next/image";

const products = [
  { id: 1, name: "Fond de Teint Lumineux", price: "45€", category: "Maquillage", image: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=400" },
  { id: 2, name: "Rouge à Lèvres Velours", price: "32€", category: "Maquillage", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?q=80&w=400" },
  { id: 3, name: "Sérum Éclat Vitamine C", price: "58€", category: "Soins", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=400" },
  { id: 4, name: "Palette Regard Divin", price: "64€", category: "Maquillage", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=400" },
  { id: 5, name: "Huile de Nuit Régénérante", price: "72€", category: "Soins", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=400" },
  { id: 6, name: "Mascara Volume Infini", price: "28€", category: "Maquillage", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=400" },
  { id: 7, name: "Crème Hydratante Intense", price: "49€", category: "Soins", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400" },
  { id: 8, name: "Gloss Scintillant Lore", price: "24€", category: "Maquillage", image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=400" },
  { id: 9, name: "Exfoliant aux Cristaux", price: "38€", category: "Soins", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400" },
  { id: 10, name: "Poudre Libre Perfection", price: "42€", category: "Maquillage", image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=400" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#FAF9F6]/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Menu className="w-5 h-5 cursor-pointer" />
            <span className="hidden md:block uppercase text-xs tracking-[0.2em]">Boutique</span>
            <span className="hidden md:block uppercase text-xs tracking-[0.2em]">À propos</span>
          </div>
          <h1 className="text-3xl font-serif tracking-[0.1em] font-medium italic">LORISA</h1>
          <div className="flex items-center space-x-6">
            <Search className="w-5 h-5 cursor-pointer" />
            <User className="w-5 h-5 cursor-pointer" />
            <ShoppingBag className="w-5 h-5 cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2000" 
            alt="LORISA Beauty Hero" 
            className="w-full h-full object-cover grayscale-[0.2]"
          />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="uppercase text-xs tracking-[0.4em] mb-6 text-white"
          >
            L'Éclat Redéfini
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-6xl md:text-8xl font-serif italic text-white mb-10"
          >
            Lorisa Beauty
          </motion.h2>
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="px-10 py-4 bg-white text-black uppercase text-xs tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-500"
          >
            Explorer la Collection
          </motion.button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h3 className="text-4xl font-serif italic mb-4">Sélection Exclusive</h3>
            <p className="text-black/50 text-sm uppercase tracking-widest">Maquillage & Soins</p>
          </div>
          <button className="flex items-center space-x-2 text-xs uppercase tracking-widest hover:translate-x-2 transition-transform duration-300">
            <span>Voir Tout</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#F2F2F2] mb-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/40 mb-2">{product.category}</p>
              <div className="flex justify-between items-start">
                <h4 className="text-xl font-serif italic">{product.name}</h4>
                <p className="text-sm tracking-widest">{product.price}</p>
              </div>
              <button className="mt-4 text-[10px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 border-b border-black pb-1 transition-all duration-300">
                Ajouter au Panier
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-serif italic mb-10 tracking-[0.1em]">LORISA</h2>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-[10px] uppercase tracking-[0.3em] text-white/60 mb-16">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
            <a href="#" className="hover:text-white transition-colors">Pinterest</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">© 2026 LORISA BEAUTY. TOUS DROITS RÉSERVÉS.</p>
        </div>
      </footer>
    </main>
  );
}
