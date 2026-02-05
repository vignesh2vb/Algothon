import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import gallery7 from '@/assets/gallery-7.jpg';
import gallery8 from '@/assets/gallery-8.jpg';

const galleryImages = [
  { src: gallery1, alt: 'Hackathon moment 1' },
  { src: gallery2, alt: 'Hackathon moment 2' },
  { src: gallery3, alt: 'Hackathon moment 3' },
  { src: gallery4, alt: 'Hackathon moment 4' },
  { src: gallery5, alt: 'Hackathon moment 5' },
  { src: gallery6, alt: 'Hackathon moment 6' },
  { src: gallery7, alt: 'Hackathon moment 7' },
  { src: gallery8, alt: 'Hackathon moment 8' },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            <span className="text-gradient">Hackathon</span>
            <span className="text-foreground"> Gallery</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Moments from our previous hackathon events showcasing innovation, collaboration, and success
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {galleryImages.map((image, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                <div
                  className="relative aspect-video rounded-xl overflow-hidden glass-card group cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center">
                      <span className="text-primary-foreground text-xl">+</span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 -translate-x-1/2 bg-primary/20 border-primary/50 hover:bg-primary/40" />
          <CarouselNext className="right-0 translate-x-1/2 bg-primary/20 border-primary/50 hover:bg-primary/40" />
        </Carousel>

        {/* Auto-scrolling row */}
        <div className="relative overflow-hidden mt-8">
          <div className="flex animate-scroll gap-4">
            {[...galleryImages, ...galleryImages].map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-48 h-32 rounded-lg overflow-hidden glass-card cursor-pointer"
                onClick={() => openLightbox(index % galleryImages.length)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 p-3 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-foreground" />
          </button>

          <div
            className="max-w-4xl max-h-[80vh] rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="w-full h-full object-contain"
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 p-3 rounded-full bg-primary/20 hover:bg-primary/40 transition-colors"
          >
            <ChevronRight className="w-8 h-8 text-foreground" />
          </button>

          {/* Thumbnail indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => { e.stopPropagation(); setSelectedImage(index); }}
                className={`w-2 h-2 rounded-full transition-all ${index === selectedImage ? 'bg-primary w-6' : 'bg-muted-foreground/50 hover:bg-muted-foreground'
                  }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
