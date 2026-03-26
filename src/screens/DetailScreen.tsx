import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, MapPin, Smile, Zap, Baby, Home, MessageCircle } from 'lucide-react';
import { fetchPetDetail, toggleFavorite as apiToggleFavorite, fetchFavorites } from '../lib/api';

export default function DetailScreen({ setScreen, petId }: { setScreen: (s: string, id?: string) => void, petId?: string | null }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [pet, setPet] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!petId) return;
    const loadData = async () => {
      try {
        const [petData, favsData] = await Promise.all([fetchPetDetail(petId), fetchFavorites()]);
        setPet(petData);
        setIsFavorite(favsData.includes(petData.id));
      } catch (err) {
        console.error('Failed to load pet details', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [petId]);

  const handleToggleFavorite = async () => {
    if (!pet) return;
    try {
      await apiToggleFavorite(pet.id);
      setIsFavorite(!isFavorite);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-20 text-center">加载中...</div>;
  if (!pet) return <div className="p-20 text-center">未能找到该宠物。</div>;

  return (
    <div className="bg-surface selection:bg-primary-container selection:text-on-primary-container pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm dark:shadow-none shadow-orange-900/5">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <button onClick={() => setScreen('home')} className="p-2 rounded-full hover:bg-orange-100/50 transition-colors text-orange-900 dark:text-orange-200">
            <ArrowLeft size={24} />
          </button>
          <h1 className="font-headline text-orange-950 dark:text-orange-50 font-bold text-xl tracking-tight">数码避难所</h1>
          <button onClick={handleToggleFavorite} className="p-2 rounded-full hover:bg-orange-100/50 transition-colors text-orange-900 dark:text-orange-200">
            <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} className={isFavorite ? 'text-error' : ''} />
          </button>
        </div>
      </header>

      <main className="pt-16 pb-32 max-w-screen-md mx-auto">
        {/* Hero Gallery */}
        <section className="px-6 mt-6">
          <div className="grid grid-cols-12 gap-4 h-[450px]">
            <div className="col-span-8 h-full">
              <img className="w-full h-full object-cover rounded-lg shadow-sm" src={pet.image_url} alt={pet.name} />
            </div>
            <div className="col-span-4 flex flex-col gap-4 h-full">
              <div className="h-1/2">
                <img className="w-full h-full object-cover rounded-lg shadow-sm" src={pet.image_url} style={{ filter: 'brightness(0.8)' }} alt="玩耍中" />
              </div>
              <div className="h-1/2 relative">
                <img className="w-full h-full object-cover rounded-lg shadow-sm" src={pet.image_url} style={{ filter: 'brightness(0.6)' }} alt="休息中" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-lg">
                  <span className="text-white font-bold text-lg">+4</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pet Profile Identity */}
        <section className="px-6 mt-10">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-1">{pet.name}</h2>
              <div className="flex items-center gap-2 text-on-surface-variant font-medium">
                <MapPin className="text-primary" size={20} />
                <span>桑尼维尔收容所 • {pet.distance}</span>
              </div>
            </div>
            <div className="bg-secondary-container px-6 py-3 rounded-full">
              <span className="text-on-secondary-container font-bold text-sm">{pet.age}</span>
            </div>
          </div>
        </section>

        {/* Personality Traits */}
        <section className="px-6 mt-8">
          <h3 className="text-on-surface-variant font-bold text-xs uppercase tracking-widest mb-4">性格特质</h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-surface-container-highest px-5 py-2.5 rounded-full border border-outline-variant/10 shadow-sm">
              <Smile className="text-primary" size={18} />
              <span className="text-on-surface font-semibold text-sm">爱玩</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-highest px-5 py-2.5 rounded-full border border-outline-variant/10 shadow-sm">
              <Zap className="text-primary" size={18} />
              <span className="text-on-surface font-semibold text-sm">精力充沛</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-highest px-5 py-2.5 rounded-full border border-outline-variant/10 shadow-sm">
              <Baby className="text-primary" size={18} />
              <span className="text-on-surface font-semibold text-sm">对孩子友好</span>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-highest px-5 py-2.5 rounded-full border border-outline-variant/10 shadow-sm">
              <Home className="text-primary" size={18} />
              <span className="text-on-surface font-semibold text-sm">已养成如厕习惯</span>
            </div>
          </div>
        </section>

        {/* Story & Description */}
        <section className="px-6 mt-12 mb-10">
          <h3 className="text-2xl font-bold text-on-surface mb-6">TA的故事</h3>
          <div className="space-y-6">
            <p className="text-on-surface-variant leading-relaxed text-lg font-body">
              {pet.description}
            </p>
            <div className="bg-surface-container-low p-8 rounded-lg border-l-4 border-primary-fixed">
              <h4 className="font-bold text-on-surface mb-2">健康与背景</h4>
              <p className="text-on-surface-variant leading-relaxed font-body italic">
                “{pet.name}已完成所有疫苗接种，已绝育并植入芯片。TA身体非常健康，随时准备与充满爱心的家庭开启新生活。”
              </p>
            </div>
          </div>
        </section>

        {/* Shelter Map Mini Component */}
        <section className="px-6 mt-12">
          <div className="bg-surface-container-high rounded-lg overflow-hidden flex flex-col md:flex-row h-auto md:h-48">
            <div className="w-full md:w-1/3 h-48 md:h-full bg-stone-200">
              <img className="w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApydQj02DTacysaOgkBWKrAjV1SdpKcNtCZhi244yW-vgM2iV7fAY09LBNT4XtnrT2GYeQ25aAWN3A8eN3zst_nUBGJzYAaanpHYvGZehYE4OSgyh5YcxCkIIZuut3I8L8GUXNtt1VGR_lRE1bTTP7o0IaL_WBK4vYIyetrtjU8HVb4GPOGUaidYKn9BrnM_b2g2-sk5Bt8ESOEgzdKLVvA0ecMKmftV-fwLpwsp2XAnwzVhvmgU0liJBNXc7gdgbhobniDF3rc0TQ" alt="Map" />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center">
              <h4 className="text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-2">位置</h4>
              <p className="text-on-surface font-bold text-xl">桑尼维尔宠物救援中心</p>
              <p className="text-on-surface-variant font-body">1200 Bark Ave, Sunnyvale, CA 94086</p>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white/80 dark:bg-stone-950/80 backdrop-blur-xl h-24 flex items-center px-6 shadow-[0_-8px_32px_rgba(53,50,47,0.06)] z-50">
        <div className="max-w-screen-md mx-auto w-full flex gap-4">
          <button className="h-14 w-14 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant hover:bg-surface-variant transition-colors border border-outline-variant/20">
            <MessageCircle size={24} />
          </button>
          <button onClick={() => setScreen('apply', pet.id)} className="flex-1 h-14 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-[0.98] transition-transform flex items-center justify-center gap-2">
            <Home size={20} />
            带 {pet.name} 回家
          </button>
        </div>
      </div>
    </div>
  );
}
