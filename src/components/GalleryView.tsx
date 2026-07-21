import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Eye, Info } from 'lucide-react';

export default function GalleryView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);

  // Filter items based on active selection
  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const categories = [
    { code: 'all', label: 'All Photos' },
    { code: 'store', label: 'Store Front' },
    { code: 'medicines', label: 'Medicine Shelves' },
    { code: 'products', label: 'Healthcare Products' },
    { code: 'equipment', label: 'Medical Equipment' },
    { code: 'customers', label: 'Happy Customers' }
  ];

  const openLightbox = (item: GalleryItem) => {
    // Find index of clicked item in the currently FILTERED list
    const index = filteredItems.findIndex(f => f.id === item.id);
    setLightboxIndex(index);
    setZoomScale(1); // reset zoom
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomScale(1);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
      setZoomScale(1);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
      setZoomScale(1);
    }
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.25, 0.75));
  };

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div id="gallery-page-view" className="py-12 sm:py-16 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Visual Tour</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 dark:text-white mt-1.5 tracking-tight">
            Our Store & Product Gallery
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
            Take a visual tour of Ajay Medical Shop. We maintain a spacious, fully air-conditioned retail shop with alphabetical stock shelves and certified clinical equipment.
          </p>
        </div>

        {/* Filter Navigation Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat.code}
              id={`gallery-filter-${cat.code}`}
              onClick={() => {
                setSelectedCategory(cat.code);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.code
                  ? 'bg-[#0A8F6A] text-white shadow-md shadow-emerald-500/10'
                  : 'glass-card-light text-slate-600 hover:text-[#0A8F6A] dark:text-slate-300 dark:hover:text-[#0A8F6A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Image Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-item-card-${item.id}`}
              onClick={() => openLightbox(item)}
              className="group glass-card-light rounded-2xl overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-64 w-full overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                  <div className="p-3 rounded-full bg-white/95 text-slate-900 shadow-lg">
                    <Eye className="w-5.5 h-5.5 text-[#0A8F6A]" />
                  </div>
                </div>
                {/* Category tag badge */}
                <span className="absolute top-3 left-3 bg-slate-950/85 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-md uppercase tracking-wider">
                  {item.category}
                </span>
              </div>

              <div className="p-4.5 space-y-1">
                <h3 className="font-sans font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-tight">
                  {item.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal with Zoom Controls */}
        {lightboxIndex !== null && currentLightboxItem && (
          <div
            id="lightbox-backdrop"
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 select-none"
          >
            {/* Top Close & Zoom Panel */}
            <div className="absolute top-4 right-4 flex items-center space-x-2.5 z-50 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-white/10">
              <button
                onClick={handleZoomIn}
                className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="text-slate-400 text-xs font-mono font-bold px-1.5">{Math.round(zoomScale * 100)}%</span>
              <div className="h-5 w-px bg-white/10 mx-1" />
              <button
                onClick={closeLightbox}
                className="p-2 hover:bg-white/10 text-slate-300 hover:text-red-400 rounded transition-colors"
                title="Close"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Main Stage with Navigation Arrows */}
            <div className="relative w-full max-w-4xl h-[70vh] flex items-center justify-center">
              {/* Previous image */}
              <button
                onClick={prevImage}
                className="absolute left-2 sm:-left-16 p-3 rounded-full bg-slate-900/85 backdrop-blur-md hover:bg-white/10 text-white shadow-lg border border-white/10 hover:scale-105 transition-all z-20 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Centered Image Container */}
              <div className="overflow-hidden max-w-full max-h-full rounded-2xl flex items-center justify-center bg-slate-950/60 border border-white/10">
                <img
                  src={currentLightboxItem.imageUrl}
                  alt={currentLightboxItem.title}
                  referrerPolicy="no-referrer"
                  style={{ transform: `scale(${zoomScale})` }}
                  className="max-w-full max-h-[65vh] object-contain transition-transform duration-200 pointer-events-none"
                />
              </div>

              {/* Next image */}
              <button
                onClick={nextImage}
                className="absolute right-2 sm:-right-16 p-3 rounded-full bg-slate-900/85 backdrop-blur-md hover:bg-white/10 text-white shadow-lg border border-white/10 hover:scale-105 transition-all z-20 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Info Bar */}
            <div className="mt-5 text-center max-w-xl space-y-1.5 p-4 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 z-10 w-full">
              <span className="inline-block bg-[#0A8F6A]/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                {currentLightboxItem.category} • Image {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <h4 className="text-white font-sans font-bold text-base tracking-tight leading-tight">
                {currentLightboxItem.title}
              </h4>
              <p className="text-slate-400 text-xs leading-normal">
                {currentLightboxItem.description}
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
