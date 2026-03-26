import React, { useState, useEffect } from 'react';
import { Menu, ArrowRight, PawPrint, Cat, Rabbit, SlidersHorizontal, Heart, Plus } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { fetchPets, fetchFavorites, toggleFavorite as apiToggleFavorite } from '../lib/api';

export default function HomeScreen({ setScreen }: { setScreen: (s: string, petId?: string) => void }) {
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
      setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    } catch (err) {
      console.error('Failed to toggle fav', err);
    }
  };

  return (
    <div className="pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm dark:shadow-none shadow-orange-900/5">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <button className="text-orange-900 dark:text-orange-200 hover:bg-orange-100/50 dark:hover:bg-stone-800 transition-colors p-2 rounded-full">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-orange-900 dark:text-orange-400 tracking-tight font-headline">发现您的伴侣</h1>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img alt="用户个人资料" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaYqil_nXf8Gn-fDCflsq3jEh_H-H0PNQ0EnsmGigEriKwFQql4Xo3ZxYxi6KG4Ze5HIRTH-AEqzylUR1AZxxww4NT3E6ZhEaVbrWpTFCPey4D3tb_Etr2-hQ2qYYl0CO7ZgKlLDPKhJnVIAMmGYgfJxdGggjL2VUoE_KVoC-HZaeQEYGv5fVElIn9cCQ80eImasXJNDyms3liP4OS287fmViPqL360gWBhoDzffmgtWevKSfKPFoq0eWrTJCuo-7v-xp1v8hLTIqe" />
          </div>
        </div>
      </header>

      <main className="pt-20 px-4 max-w-screen-xl mx-auto">
        {/* Hero: Pets of the Week Carousel */}
        <section className="mb-10">
          <div className="flex items-end justify-between mb-6 px-2">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase">编辑推荐</span>
              <h2 className="text-3xl font-extrabold text-on-surface leading-tight mt-1">本周推荐</h2>
            </div>
            <button className="text-secondary font-semibold text-sm flex items-center gap-1 hover:underline">
              查看全部
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-6 hide-scrollbar pb-4 snap-x snap-mandatory">
            {/* Carousel Item 1 */}
            <div className="min-w-[85vw] md:min-w-[600px] snap-center relative aspect-[16/10] md:aspect-[21/9] rounded-lg overflow-hidden group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoZqf9pJPrGeg82-0ipAfd-ma1rNOcOn7MInC2gYu5TnjdRvuo89YKqtza4rewLtsoQk5Phc-knLlJEF8N4kzpMq5Li8a5E5kaDgkJvf4b6Q3sGqSy_S9PI-YQDbTKze47RlZ9ttk7-5SXm1R99kjR5ay-htDdGqEHkFUo6FoPHlfOWuUj3jit8FXplYpyzTyxQ9osl38lBL43kzdeYJ9VQeYT49VDoQ5iARDjQmNCDpMrY3srEcMtah2ZbOG1s5_k5tYUxjAXt9E7" alt="Oliver" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-lg p-4 max-w-xs self-start mb-2">
                  <h3 className="text-white text-2xl font-bold">奥利弗 (Oliver)</h3>
                  <p className="text-white/90 text-sm italic">“避难所里的金色灵魂”</p>
                </div>
                <button onClick={() => setScreen('apply')} className="bg-primary hover:bg-primary-dim text-on-primary px-8 py-3 rounded-full font-bold text-sm w-fit transition-transform active:scale-95 shadow-lg shadow-primary/20">
                  带奥利弗回家
                </button>
              </div>
            </div>
            {/* Carousel Item 2 */}
            <div className="min-w-[85vw] md:min-w-[600px] snap-center relative aspect-[16/10] md:aspect-[21/9] rounded-lg overflow-hidden group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_iG-HO0AA1Zn49ed5oZdrqZwqU7Vd90L3DYeqKU4AIiNzlZx9LhcT7BSOU3mvI0OnBkVkpb7rwNwL1xal-5fBo9I-3mFjTZ7JcnIqNdLjoUlMBcE3FKulMBcE3FKul5eKK-GIRiF-HDcVvJnBVjOT_YAi-QO_HX-YjN0wZ1VV2MTA7BnRprPZpb3uNog8yX2rxUf_lPgBQkYozNENZQ2eM-TGLeI0iMoSjC0aapBwcz9Ag_P4CoQaa9LeG_pTYuAFTmg35-4Ek8vpeFKd0pf-y" alt="Luna" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-lg p-4 max-w-xs self-start mb-2">
                  <h3 className="text-white text-2xl font-bold">露娜 (Luna)</h3>
                  <p className="text-white/90 text-sm italic">“足以点亮您生活的一抹微光”</p>
                </div>
                <button onClick={() => setScreen('apply')} className="bg-primary hover:bg-primary-dim text-on-primary px-8 py-3 rounded-full font-bold text-sm w-fit transition-transform active:scale-95 shadow-lg shadow-primary/20">
                  带露娜回家
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Category Tiles */}
        <section className="mb-12">
          <h3 className="text-xl font-bold text-on-surface mb-6 px-2">按种类浏览</h3>
          <div className="grid grid-cols-3 gap-4">
            <button className="flex flex-col items-center justify-center aspect-square bg-orange-100 dark:bg-orange-900/20 rounded-lg hover:bg-orange-200 transition-colors group">
              <div className="w-14 h-14 bg-white dark:bg-stone-800 rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <PawPrint className="text-primary" size={28} />
              </div>
              <span className="font-bold text-orange-950 dark:text-orange-200 text-sm">狗狗</span>
            </button>
            <button className="flex flex-col items-center justify-center aspect-square bg-secondary-container rounded-lg hover:bg-secondary-fixed transition-colors group">
              <div className="w-14 h-14 bg-white dark:bg-stone-800 rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Cat className="text-secondary" size={28} />
              </div>
              <span className="font-bold text-on-secondary-container text-sm">猫咪</span>
            </button>
            <button className="flex flex-col items-center justify-center aspect-square bg-surface-container-high rounded-lg hover:bg-surface-variant transition-colors group">
              <div className="w-14 h-14 bg-white dark:bg-stone-800 rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Rabbit className="text-on-surface-variant" size={28} />
              </div>
              <span className="font-bold text-on-surface text-sm">其他</span>
            </button>
          </div>
        </section>

        {/* Main Feed: Available Pets */}
        <section>
          <div className="flex items-center justify-between mb-8 px-2">
            <h3 className="text-2xl font-extrabold text-on-surface">为您推荐</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-surface-container-low rounded-full hover:bg-surface-container transition-colors">
                <SlidersHorizontal size={20} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full py-20 text-center text-on-surface-variant">正在加载宠物...</div>
            ) : pets.length === 0 ? (
              <div className="col-span-full py-20 text-center text-on-surface-variant">暂时没有可领养的宠物。</div>
            ) : (
              pets.map(pet => (
                <div key={pet.id} onClick={() => setScreen('detail', pet.id)} className="bg-surface-container-lowest rounded-lg overflow-hidden flex flex-col group cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative aspect-square p-4">
                    <img className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform duration-500" src={pet.image_url} alt={pet.name} />
                    <button onClick={(e) => toggleFavorite(e, pet.id)} className="absolute top-8 right-8 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-sm hover:bg-white active:scale-90 transition-all">
                      <Heart size={20} fill={favorites[pet.id] ? 'currentColor' : 'none'} />
                    </button>
                    {pet.badge && (
                      <div className="absolute bottom-8 left-8 bg-primary/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                        {pet.badge}
                      </div>
                    )}
                  </div>
                  <div className="px-6 pb-8">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-2xl font-bold text-on-surface">{pet.name}</h4>
                        <p className="text-on-surface-variant font-medium">
                          {pet.species === 'dog' ? '狗狗' : pet.species === 'cat' ? '猫咪' : pet.species} • {pet.age}
                        </p>
                      </div>
                    </div>
                    <p className="text-on-surface-variant text-sm line-clamp-2 mb-6 leading-relaxed">
                      {pet.description}
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {Array.isArray(pet.tags) ? pet.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="px-4 py-2 bg-surface-container rounded-full text-xs font-bold text-on-surface">{tag}</span>
                      )) : typeof pet.tags === 'string' ? JSON.parse(pet.tags).map((tag: string, idx: number) => (
                        <span key={idx} className="px-4 py-2 bg-surface-container rounded-full text-xs font-bold text-on-surface">{tag}</span>
                      )) : null}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <BottomNav currentScreen="home" setScreen={setScreen} />

      {/* Contextual FAB */}
      <button onClick={() => setScreen('apply')} className="fixed bottom-28 right-6 w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-40 transition-transform hover:scale-105 active:scale-95">
        <Plus size={32} />
      </button>
    </div>
  );
}
