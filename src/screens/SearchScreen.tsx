import { Search, Filter, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function SearchScreen({ setScreen }: { setScreen: (s: string) => void }) {
  return (
    <div className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-orange-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-sm dark:shadow-none shadow-orange-900/5">
        <div className="flex items-center gap-4 px-6 h-16 w-full max-w-screen-xl mx-auto">
          <button onClick={() => setScreen('home')} className="p-2 hover:bg-orange-100/50 dark:hover:bg-stone-800 transition-colors rounded-full">
            <ArrowLeft className="text-orange-900 dark:text-orange-200" size={24} />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="搜索品种、年龄、体型..." 
              className="w-full bg-white dark:bg-stone-800 border-none rounded-full py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/40 shadow-sm"
              autoFocus
            />
          </div>
          <button className="p-2 bg-white dark:bg-stone-800 rounded-full shadow-sm">
            <SlidersHorizontal className="text-primary" size={20} />
          </button>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-screen-xl mx-auto">
        {/* Recent Searches */}
        <section className="mb-8">
          <h3 className="text-sm font-bold text-on-surface-variant mb-4 uppercase tracking-widest">最近搜索</h3>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-surface-container-low rounded-full text-sm font-medium hover:bg-surface-container transition-colors">金毛寻回犬</button>
            <button className="px-4 py-2 bg-surface-container-low rounded-full text-sm font-medium hover:bg-surface-container transition-colors">幼猫</button>
            <button className="px-4 py-2 bg-surface-container-low rounded-full text-sm font-medium hover:bg-surface-container transition-colors">小型犬</button>
          </div>
        </section>

        {/* Popular Categories */}
        <section className="mb-12">
          <h3 className="text-sm font-bold text-on-surface-variant mb-4 uppercase tracking-widest">热门分类</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-colors">
              <span className="font-bold">适合公寓</span>
              <span className="text-xs text-on-surface-variant bg-surface-container px-2 py-1 rounded-full">24</span>
            </button>
            <button className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-colors">
              <span className="font-bold">亲近儿童</span>
              <span className="text-xs text-on-surface-variant bg-surface-container px-2 py-1 rounded-full">56</span>
            </button>
            <button className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-colors">
              <span className="font-bold">低敏</span>
              <span className="text-xs text-on-surface-variant bg-surface-container px-2 py-1 rounded-full">12</span>
            </button>
            <button className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-colors">
              <span className="font-bold">老年宠物</span>
              <span className="text-xs text-on-surface-variant bg-surface-container px-2 py-1 rounded-full">8</span>
            </button>
          </div>
        </section>
      </main>

      <BottomNav currentScreen="search" setScreen={setScreen} />
    </div>
  );
}
