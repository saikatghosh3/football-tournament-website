'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { galleryImages } from '@/lib/mock-data';
import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'tournament', name: 'Tournament' },
    { id: 'match', name: 'Matches' },
    { id: 'celebration', name: 'Celebrations' },
  ];

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Tournament <span className="text-accent">Gallery</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Memorable moments from the Community Football Championship
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12 flex gap-3 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map(image => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="group cursor-pointer relative h-64 bg-secondary rounded-lg overflow-hidden border border-border hover:border-accent transition-all"
              >
                {/* Next.js Image */}
                <Image
                  src={image.image}
                  alt={image.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center z-10">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-semibold text-center drop-shadow-lg">{image.title}</p>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 right-2 bg-accent/80 px-3 py-1 rounded-full text-xs font-semibold text-accent-foreground capitalize z-10">
                  {image.category}
                </div>
              </div>
            ))}
          </div>

          {/* Modal */}
          {selectedImage && (
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <div
                className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8 max-w-3xl w-full max-h-[90vh] overflow-auto"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="float-right text-muted-foreground hover:text-accent transition-colors text-xl font-bold"
                >
                   <X className="w-5 h-5" />
                </button>

                {/* Image */}
                <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden mb-6">
                  <Image
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Details */}
                <h2 className="text-2xl font-bold text-foreground mb-2">{selectedImage.title}</h2>
                <p className="text-muted-foreground mb-4">
                  Category: <span className="text-accent capitalize">{selectedImage.category}</span>
                </p>
                <p className="text-muted-foreground">
                  A memorable moment from the Community Football Championship 2024.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
