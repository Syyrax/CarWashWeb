'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Search, Download, Heart, X } from 'lucide-react'
import { useState } from 'react'

type GalleryCategory = 'beforeAfter' | 'interior' | 'exterior'

type SliderItem = {
  id: number
  type: 'slider'
  category: 'beforeAfter'
  title: string
  description: string
  beforeImage: string
  afterImage: string
  likes: number
}

type ImageItem = {
  id: number
  type: 'image'
  category: Exclude<GalleryCategory, 'beforeAfter'>
  title: string
  description: string
  image: string
  likes: number
}

type GalleryItem = SliderItem | ImageItem

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  title
}: {
  beforeImage: string
  afterImage: string
  title: string
}) => {
  const [sliderValue, setSliderValue] = useState(50)

  return (
    <div className="relative h-64 overflow-hidden">
      <img
        src={afterImage}
        alt={`${title} after detailing`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderValue}%` }}
      >
        <img
          src={beforeImage}
          alt={`${title} before detailing`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-4 flex items-center justify-between px-4 text-xs font-semibold uppercase tracking-wider">
        <span className="rounded-full bg-black/70 px-3 py-1 text-white">Before</span>
        <span className="rounded-full bg-premium-gold/90 px-3 py-1 text-black">After</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={sliderValue}
        onChange={(event) => setSliderValue(Number(event.target.value))}
        onInput={(event) => setSliderValue(Number((event.target as HTMLInputElement).value))}
        className="before-after-slider absolute bottom-4 left-1/2 w-3/4 -translate-x-1/2"
      />
      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${sliderValue}%` }}
      >
        <div className="absolute inset-y-0 w-px -translate-x-1/2 bg-premium-gold/60" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-6 w-6 rounded-full border-2 border-premium-gold/80 bg-black/70 shadow-lg shadow-black/40" />
        </div>
      </div>
    </div>
  )
}

const Gallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState<'all' | GalleryCategory>('all')

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      type: 'slider',
      category: 'beforeAfter',
      title: 'Cargo Deep Clean',
      description: 'Complete trunk extraction, stain removal, and fabric protection for this Jaguar.',
      beforeImage: '/images/before-after/jaguar_bagaj_before.jpg',
      afterImage: '/images/before-after/jaguar_bagaj_after.jpg',
      likes: 42
    },
    {
      id: 2,
      type: 'slider',
      category: 'beforeAfter',
      title: 'Seat Restoration',
      description: 'Steam cleaning, shampoo, and leather treatment that revived this classic interior.',
      beforeImage: '/images/before-after/mustang_koltuk_before.jpg',
      afterImage: '/images/before-after/mustang_koltuk_after.jpg',
      likes: 51
    },
    {
      id: 3,
      type: 'image',
      category: 'interior',
      title: 'Interior Refresh',
      description: 'Spotless cabin finish with meticulous vacuuming and surface protection.',
      image: '/images/ic-yikama/mazda_ic.jpg',
      likes: 24
    },
    {
      id: 4,
      type: 'image',
      category: 'interior',
      title: 'Cabin Detail',
      description: 'Dust-free dashboard, polished panels, and crisp glass for daily comfort.',
      image: '/images/ic-yikama/honda_ic.jpg',
      likes: 28
    },
    {
      id: 5,
      type: 'image',
      category: 'interior',
      title: 'Interior Luxury Finish',
      description: 'Leather nourishing treatment that keeps premium seats soft and vibrant.',
      image: '/images/before-after/jaguar_ic.jpg',
      likes: 33
    },
    {
      id: 6,
      type: 'image',
      category: 'exterior',
      title: 'Exterior Gloss',
      description: 'Two-bucket hand wash followed by a hydrophobic sealant for lasting shine.',
      image: '/images/dis-yikama/mazda_dis.jpg',
      likes: 36
    },
    {
      id: 7,
      type: 'image',
      category: 'exterior',
      title: 'Protective Finish',
      description: 'Wheel cleaning, tire dressing, and doorjamb wipe-down for a road-ready SUV.',
      image: '/images/dis-yikama/volvo-dis.jpg',
      likes: 31
    },
    {
      id: 8,
      type: 'image',
      category: 'exterior',
      title: 'Exterior Detail',
      description: 'Foam pre-soak, paint-safe wash, and microfiber drying to protect the finish.',
      image: '/images/before-after/jaguar_dis.jpg',
      likes: 29
    }
  ]

  const filters: { id: 'all' | GalleryCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'beforeAfter', label: 'Before & After' },
    { id: 'interior', label: 'Interior' },
    { id: 'exterior', label: 'Exterior' }
  ]

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter)

  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-premium-gray to-premium-dark">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">GALLERY</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore real transformations from our mobile detailing crew and see what your vehicle could look like next.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-premium-gold text-black shadow-lg shadow-premium-gold/30'
                  : 'bg-premium-gray/50 text-gray-300 hover:bg-premium-gold/20 hover:text-premium-gold border border-premium-gold/20'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-premium-gold/20 bg-premium-gray/30 backdrop-blur-sm card-hover"
            >
              {/* Media */}
              <div className="relative h-64 overflow-hidden">
                {item.type === 'slider' ? (
                  <BeforeAfterSlider
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                    title={item.title}
                  />
                ) : (
                  <>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedImage(item.image)}
                        className="rounded-full bg-white/20 p-3 backdrop-blur-sm transition-colors duration-300 hover:bg-white/30"
                      >
                        <Search className="h-5 w-5 text-white" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="rounded-full bg-white/20 p-3 backdrop-blur-sm transition-colors duration-300 hover:bg-white/30"
                      >
                        <Download className="h-5 w-5 text-white" />
                      </motion.button>
                    </div>
                  </>
                )}

                <div className="absolute top-4 right-4 flex items-center space-x-1 rounded-full bg-black/60 px-3 py-1 backdrop-blur-sm">
                  <Heart className="h-4 w-4 fill-current text-red-400" />
                  <span className="text-sm text-white">{item.likes}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold gradient-text">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>

              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-premium-gold/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View More Transformations
          </motion.button>
        </motion.div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Gallery Image"
              className="h-full w-full rounded-lg object-contain"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 p-2 bg-premium-gold text-black rounded-full hover:bg-premium-gold/80 transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Gallery
