import { motion } from 'motion/react';
import { ArrowLeft, Palette, Leaf, Utensils, Mountain, Music, Compass, Menu } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { toBookable } from '../lib/bookable';

interface ExperiencesPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

const experienceCategories = [
  {
    id: 'culture',
    icon: Palette,
    nameFr: 'Culture',
    nameEn: 'Culture',
    nameAr: 'ثقافة',
    color: 'from-orange-500 to-orange-600',
    count: 24,
  },
  {
    id: 'nature',
    icon: Leaf,
    nameFr: 'Nature',
    nameEn: 'Nature',
    nameAr: 'طبيعة',
    color: 'from-green-500 to-green-600',
    count: 18,
  },
  {
    id: 'gastronomy',
    icon: Utensils,
    nameFr: 'Gastronomie',
    nameEn: 'Gastronomy',
    nameAr: 'طعام',
    color: 'from-red-500 to-red-600',
    count: 32,
  },
  {
    id: 'adventure',
    icon: Mountain,
    nameFr: 'Aventure',
    nameEn: 'Adventure',
    nameAr: 'مغامرة',
    color: 'from-blue-500 to-blue-600',
    count: 15,
  },
  {
    id: 'nightlife',
    icon: Music,
    nameFr: 'Vie nocturne',
    nameEn: 'Nightlife',
    nameAr: 'حياة ليلية',
    color: 'from-purple-500 to-purple-600',
    count: 21,
  },
  {
    id: 'artisan',
    icon: Compass,
    nameFr: 'Artisanat',
    nameEn: 'Crafts',
    nameAr: 'حرف يدوية',
    color: 'from-amber-500 to-amber-600',
    count: 12,
  },
];

const featuredExperiences = [
  {
    id: 1,
    title: 'Visite du marché de Cocody',
    category: 'Culture',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/March%C3%A9_de_Treichville_3.jpg/500px-March%C3%A9_de_Treichville_3.jpg',
    duration: '3 heures',
    price: '15,000 CFA',
    rating: 4.8,
    description: 'Immersion dans la vie locale et découverte des produits artisanaux',
  },
  {
    id: 2,
    title: 'Dégustation de cuisine ivoirienne',
    category: 'Gastronomie',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Concours_culinaire_%C3%A0_Bonoua_pendant_le_popocarnaval_19.jpg/500px-Concours_culinaire_%C3%A0_Bonoua_pendant_le_popocarnaval_19.jpg',
    duration: '2 heures',
    price: '12,000 CFA',
    rating: 4.9,
    description: 'Attiéké, aloco, poisson braisé et bien plus encore',
  },
  {
    id: 3,
    title: 'Randonnée dans la forêt du Banco',
    category: 'Nature',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Bambou_-_for%C3%AAt_du_banco.JPG/500px-Bambou_-_for%C3%AAt_du_banco.JPG',
    duration: '4 heures',
    price: '10,000 CFA',
    rating: 4.7,
    description: 'Découvrez la biodiversité exceptionnelle de cette réserve naturelle',
  },
  {
    id: 4,
    title: 'Atelier de tissage traditionnel',
    category: 'Artisanat',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Coton_fil%C3%A9e_traditionnellement_01.JPG/500px-Coton_fil%C3%A9e_traditionnellement_01.JPG',
    duration: '3 heures',
    price: '20,000 CFA',
    rating: 4.6,
    description: 'Apprenez les techniques ancestrales du tissage avec un artisan local',
  },
];

export function ExperiencesPage({ language, onBack, onNavigate, onOpenMenu }: ExperiencesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white px-6 py-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl">
              {language === 'fr' ? 'Expériences' : language === 'en' ? 'Experiences' : 'تجارب'}
            </h1>
            <p className="text-white/80 text-sm">
              {language === 'fr' ? 'Vivez la Côte d\'Ivoire autrement' : language === 'en' ? 'Experience Ivory Coast differently' : 'عش ساحل العاج بشكل مختلف'}
            </p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-6">
        <h2 className="text-xl text-gray-800 mb-4">
          {language === 'fr' ? 'Catégories' : language === 'en' ? 'Categories' : 'فئات'}
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          {experienceCategories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all active:scale-95 ${
                selectedCategory === category.id ? 'ring-2 ring-orange-500' : ''
              }`}
            >
              <div className={`bg-gradient-to-br ${category.color} w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-gray-800 mb-1">
                {language === 'fr' ? category.nameFr : language === 'en' ? category.nameEn : category.nameAr}
              </h3>
              <p className="text-xs text-gray-500">
                {category.count} {language === 'fr' ? 'expériences' : language === 'en' ? 'experiences' : 'تجارب'}
              </p>
            </motion.button>
          ))}
        </div>

        {/* Featured Experiences */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl text-gray-800">
              {language === 'fr' ? 'Expériences phares' : language === 'en' ? 'Featured Experiences' : 'تجارب مميزة'}
            </h2>
          </div>

          <div className="space-y-4">
            {featuredExperiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={() => onNavigate('booking-detail', { item: toBookable(experience), fromPage: 'experiences' })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') onNavigate('booking-detail', { item: toBookable(experience), fromPage: 'experiences' }); }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all active:scale-98 cursor-pointer"
              >
                <div className="flex">
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">
                        {experience.category}
                      </span>
                      <span className="text-xs text-gray-500">⭐ {experience.rating}</span>
                    </div>
                    <h3 className="text-gray-800 mb-1 line-clamp-1">{experience.title}</h3>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{experience.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">⏱️ {experience.duration}</span>
                      <span className="text-sm text-orange-600">{experience.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white text-center">
          <h3 className="text-xl mb-2">
            {language === 'fr' ? 'Créez votre expérience sur mesure' : language === 'en' ? 'Create your custom experience' : 'أنشئ تجربتك المخصصة'}
          </h3>
          <p className="text-white/90 text-sm mb-4">
            {language === 'fr' ? 'Contactez nos guides locaux certifiés' : language === 'en' ? 'Contact our certified local guides' : 'اتصل بأدلةنا المحليين المعتمدين'}
          </p>
          <button onClick={() => onNavigate('guides')} className="bg-white text-orange-600 px-6 py-3 rounded-full hover:bg-gray-100 transition-colors">
            {language === 'fr' ? 'Contacter un guide' : language === 'en' ? 'Contact a guide' : 'اتصل بدليل'}
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}