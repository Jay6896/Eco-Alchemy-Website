import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { X, ZoomIn } from "lucide-react";
import Masonry from "react-responsive-masonry";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ecoAssets } from "../data/ecoAssets";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "construction", label: "Construction" },
    { id: "launch", label: "Launch Day" },
    { id: "team", label: "Team" },
    { id: "tunnel", label: "Tunnel Walkthrough" },
  ];

  const images = [
    { url: ecoAssets.galleryTunnel1, category: "tunnel", title: "Tunnel Form in Progress" },
    { url: ecoAssets.galleryTunnel2, category: "tunnel", title: "Green Structure Detail" },
    { url: ecoAssets.galleryBuild1, category: "construction", title: "Bottle Assembly" },
    { url: ecoAssets.galleryBuild2, category: "construction", title: "On-Site Building" },
    { url: ecoAssets.galleryTeam, category: "team", title: "Volunteer Team" },
    { url: ecoAssets.galleryLaunch, category: "launch", title: "Museum Launch Moment" },
    { url: ecoAssets.galleryLaunch2, category: "launch", title: "Public Viewing Day" },
    { url: ecoAssets.featureCommunity, category: "team", title: "Community Collaboration" },
  ];

  const awards = [
    { title: "Green Innovation Award", description: "Recognition for turning discarded plastic into a public learning experience.", imageUrl: ecoAssets.galleryAward },
    { title: "Campus Sustainability Prize", description: "Top honors for making sustainability visible across the university community.", imageUrl: ecoAssets.galleryHero },
    { title: "Youth Eco-Leadership", description: "Celebrating the student volunteers who made the project possible.", imageUrl: ecoAssets.galleryTeam }
  ];

  const mediaAssets = [
    { title: "Project Photo Essay", description: "A visual record of build days, planting, and installation work.", imageUrl: ecoAssets.galleryBuild1 },
    { title: "Eco-Alchemy Documentary", description: "Behind-the-scenes moments with the students and volunteers who built it.", imageUrl: ecoAssets.galleryTeam },
    { title: "Museum Launch Coverage", description: "Press-style images from the official unveiling at YSMA.", imageUrl: ecoAssets.galleryLaunch2 }
  ];

  const filteredImages = activeCategory === "all" ? images : images.filter((img) => img.category === activeCategory);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-[#0B5D3B]/90 to-[#1F8A4D]/90">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={ecoAssets.galleryHero}
            alt="Eco-Alchemy tunnel background"
            className="w-full h-full object-cover mix-blend-overlay opacity-60"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">See the project as it happened</h1>
            <p className="text-xl md:text-2xl text-white/90 font-light">A documentary view of the build, the people, and the finished tunnel.</p>
          </motion.div>
        </div>
      </section>

      {/* Awards and Recognitions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">Awards & Recognitions</h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">Celebrating the impact and achievements of Eco-Alchemy</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                <Card className="h-full overflow-hidden border-0 shadow-lg group hover:shadow-xl transition-shadow bg-[#F6F6F2]">
                  <div className="h-48 overflow-hidden relative">
                    <ImageWithFallback src={award.imageUrl} alt={award.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#0B5D3B] mb-2">{award.title}</h3>
                    <p className="text-[#0B5D3B]/80">{award.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Assets */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">Media Assets & Coverage</h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">In the press, on screen, and in the public eye</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {mediaAssets.map((asset, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                <Card className="h-full overflow-hidden border-0 shadow-lg group hover:shadow-xl transition-shadow bg-white">
                  <div className="h-48 overflow-hidden relative">
                    <ImageWithFallback src={asset.imageUrl} alt={asset.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#0B5D3B] mb-2">{asset.title}</h3>
                    <p className="text-[#0B5D3B]/80">{asset.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-8">Visual Journey</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={
                    activeCategory === category.id
                      ? "bg-[#1F8A4D] text-white"
                      : "bg-white text-[#0B5D3B]"
                  }
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </motion.div>

          <Masonry columnsCount={3} gutter="1rem">
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all">
                  <ImageWithFallback src={image.url} alt={image.title} className="w-full h-auto" />
                  <div className="absolute inset-0 bg-[#0B5D3B]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <ZoomIn className="h-8 w-8 mx-auto mb-2" />
                      <p className="font-semibold text-lg">{image.title}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </Masonry>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-4 right-4 text-white hover:text-[#B7E778] transition-colors" onClick={() => setSelectedImage(null)}>
              <X className="h-8 w-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <ImageWithFallback src={selectedImage} alt="Gallery view" className="w-full h-auto max-h-[90vh] object-contain rounded-lg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
