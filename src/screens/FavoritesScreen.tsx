import React, { useState, useEffect } from 'react';
import { Heart, Filter, Grid2X2 } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { fetchPets, fetchFavorites, toggleFavorite as apiToggleFavorite } from '../lib/api';

export default function FavoritesScreen({ setScreen }: { setScreen: (s: string, id?: string) => void }) {
  const [pets, setPets] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [petsData, favsData] = await Promise.all([fetchPets(), fetchFavorites()]);
        setPets(petsData);
        const favMap: Record<string, boolean> = {};
        favsData.forEach((id: string) => favMap[id] = true);
        setFavorites(favMap);
      } catch (err) {
        console.error('Failed to load data', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const toggleFavorite = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await apiToggleFavorite(id);
      setFavorites(prev => ({ ...prev, [id]: false }));
    } catch (err) {
      console.error('Failed to unfavorite', err);
    }
  };

  return (
    <div className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm dark:shadow-none shadow-orange-900/5">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <h1 className="text-xl font-bold text-orange-900 dark:text-orange-400 tracking-tight font-headline">我的收藏</h1>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img alt="个人资料" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiNa4bfKavJjNahLemwYLpSgeGAr1TTgI4QmEP2RVzI-OxN1ds9seQrvVdVLHnlNTEENvbOLfvZveC2YL_cnE2YFZ5Y_nLpqwG-rErNlULEVF2wXVLihYBBq3yZXLTanMelmAzmYDI_hsawhxdwWuC8M91JV5uRoaiLLVSZBeB9hNS6tpfVFJ8ds3BTiamzN5b6DkSvPpTB1q3viIgFH0cI9dDvX4OKCy80HA5EkW_6oyayen8itjN706fNJKbXbjGZ-ldJm2B0ie-" />
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-screen-xl mx-auto">
        {/* Favorited Pets Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-on-surface">收藏的宠物</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-surface-container-high rounded-full"><Filter size={20} /></button>
              <button className="p-2 bg-surface-container-high rounded-full"><Grid2X2 size={20} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              <div className="col-span-full py-20 text-center text-on-surface-variant">正在加载我的收藏...</div>
            ) : pets.filter(p => favorites[p.id]).length === 0 ? (
              <div className="col-span-full py-20 text-center text-on-surface-variant">您还没有收藏任何宠物。</div>
            ) : (
              pets.filter(p => favorites[p.id]).map(pet => (
                <div key={pet.id} onClick={() => setScreen('detail', pet.id)} className="bg-surface-container-lowest rounded-lg group overflow-hidden border border-outline-variant/5 hover:shadow-2xl hover:shadow-stone-950/5 transition-all duration-300 cursor-pointer flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img alt={pet.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={pet.image_url} />
                    <button onClick={(e) => toggleFavorite(e, pet.id)} className="absolute top-4 right-4 h-10 w-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-error">
                      <Heart size={20} fill="currentColor" />
                    </button>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-on-surface text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{pet.distance}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold">{pet.name}</h4>
                      <span className="text-primary font-bold">{pet.age}</span>
                    </div>
                    <p className="text-sm text-on-surface-variant mb-6 flex-1 line-clamp-2">
                      {pet.species === 'dog' ? '狗狗' : pet.species === 'cat' ? '猫咪' : pet.species} • {pet.description}
                    </p>
                    <button className="w-full py-3 rounded-full bg-primary text-on-primary font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                      带 {pet.name} 回家
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <BottomNav currentScreen="favorites" setScreen={setScreen} />
    </div>
  );
}
