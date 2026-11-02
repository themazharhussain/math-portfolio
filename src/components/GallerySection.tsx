import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getLocalizedPhotos, translations } from '../translations';
import { Camera, Heart, Plus, Minus, ToggleLeft, ToggleRight, Info } from 'lucide-react';

interface GallerySectionProps {
  lang: 'en' | 'ur';
}

export default function GallerySection({ lang }: GallerySectionProps) {
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({
    photo1: 124,
    photo2: 89,
    photo3: 204
  });
  const [showDoodles, setShowDoodles] = useState<boolean>(true);

  const t = translations[lang];
  const GALLERY_PHOTOS = getLocalizedPhotos(lang);

  const handleLike = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikes(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const selectedPhoto = GALLERY_PHOTOS.find(p => p.id === selectedPhotoId);

  return (
    <div className="py-2">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-rose-100 text-rose-600 font-display font-bold text-xs px-4 py-1.5 rounded-full inline-block mb-3 uppercase tracking-wider"
        >
          {t.gallerySub}
        </motion.span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800">
          {t.galleryTitle}
        </h2>
        <p className="text-gray-500 text-sm md:text-base mt-2">
          {t.galleryDesc}
        </p>

        {/* Dynamic Toggle for Doodles */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs font-semibold text-gray-500">
          <span>{t.galleryDoodleToggle}</span>
          <button 
            onClick={() => setShowDoodles(!showDoodles)}
            className="text-pink-500 hover:text-pink-600 cursor-pointer transition-transform duration-200"
          >
            {showDoodles ? (
              <ToggleRight className="w-9 h-9" />
            ) : (
              <ToggleLeft className="w-9 h-9 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Grid containing Polaroids */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 max-w-5xl mx-auto px-2 sm:px-4">
        {GALLERY_PHOTOS.map((photo, index) => {
          const currentLikes = likes[photo.id] || 0;
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40, rotate: index % 2 === 0 ? -4 : 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: 'spring', damping: 15, delay: index * 0.15 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: index % 2 === 0 ? -1 : 1,
                y: -10,
                transition: { duration: 0.2 } 
              }}
              className="bg-white p-4 sm:p-5 pb-7 sm:pb-8 shadow-xl shadow-pink-100/40 hover:shadow-2xl border-4 border-pink-200 flex flex-col items-center relative cursor-zoom-in rounded-[28px] sm:rounded-[32px] min-w-0"
              onClick={() => setSelectedPhotoId(photo.id)}
            >
              {/* Fake blue/pink washi tape on top of the polaroid */}
              <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 w-24 h-6 bg-pink-200/60 backdrop-blur-xs border-dashed border border-pink-300 -rotate-2 select-none pointer-events-none z-20" />

              {/* Image Container with Optional CSS Doodles */}
              <div className="bg-gray-100 w-full aspect-[4/3] relative rounded-md overflow-hidden border border-gray-200">
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />

                {/* Handcrafted Animated Doodles overlaid on top */}
                <AnimatePresence>
                  {showDoodles && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 pointer-events-none select-none z-10"
                    >
                      {/* Interactive Maths Doodles */}
                      <span className="absolute top-3 left-4 text-xs font-bold font-mono text-pink-500/80 bg-white/70 px-1 py-0.5 rounded leading-none">
                        12 + 8 = 🌈
                      </span>
                      <span className="absolute bottom-4 right-4 text-base bg-white/60 p-1 rounded-full leading-none animate-bounce">
                        ⭐
                      </span>
                      <span className="absolute bottom-3 left-3 text-lg font-bold font-display text-rose-500/80 drop-shadow">
                        ✏️ {index === 0 ? (lang === 'ur' ? 'کمال!' : '10/10!') : index === 1 ? (lang === 'ur' ? 'رونق!' : 'FUN!') : (lang === 'ur' ? 'مزہ!' : 'Yum 🥟!')}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Polaroid Footer */}
              <div className="w-full mt-4 text-start font-display">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-gray-800 text-sm md:text-base leading-tight select-text">
                    {photo.title}
                  </h4>
                  {/* Dynamic Likes */}
                  <motion.button
                    onClick={(e) => handleLike(photo.id, e)}
                    className="flex items-center gap-1 text-xs text-rose-500 font-bold hover:scale-110 transition-transform bg-rose-50 px-2 py-1 rounded-full cursor-pointer shrink-0"
                    whileTap={{ scale: 0.8 }}
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500" />
                    {currentLikes}
                  </motion.button>
                </div>
                
                <p className="text-gray-500 text-xs mt-2 leading-relaxed font-sans select-text">
                  {photo.description}
                </p>
                <div className="mt-4 text-[10px] font-mono font-bold text-pink-400 border-t border-dashed border-pink-100 pt-2 flex items-center gap-1">
                  <Camera className="w-3 h-3" />
                  {t.galleryPhotoTaken}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modern Lightbox modal */}
      <AnimatePresence>
        {selectedPhotoId && selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedPhotoId(null)}
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[28px] sm:rounded-[40px] p-3 sm:p-4 md:p-6 max-w-3xl w-full text-start shadow-2xl border-4 border-pink-200 cursor-default max-h-[calc(100dvh-2rem)] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-pink-100 max-h-[55dvh] flex justify-center bg-zinc-950">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[55dvh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 font-display">
                <div className="min-w-0">
                  <h3 className="font-bold text-xl text-gray-900 select-text">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm mt-1 select-text">
                    {selectedPhoto.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    onClick={(e) => handleLike(selectedPhoto.id, e)}
                    className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    {t.galleryLikeBtn} ({likes[selectedPhoto.id] || 0})
                  </button>
                  <button
                    onClick={() => setSelectedPhotoId(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    {t.galleryCloseBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
