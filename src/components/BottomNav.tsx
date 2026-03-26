import { PawPrint, Search, Heart, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
}

export default function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full h-24 flex justify-around items-center px-4 pb-4 bg-white/80 dark:bg-stone-950/80 backdrop-blur-xl shadow-[0_-8px_32px_rgba(53,50,47,0.06)] rounded-t-[2.5rem] z-50">
      <button
        onClick={() => setScreen('home')}
        className={`flex flex-col items-center justify-center px-5 py-2 transition-all active:opacity-80 ${
          currentScreen === 'home'
            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-100 rounded-[1.5rem]'
            : 'text-stone-500 dark:text-stone-500 hover:text-orange-700 dark:hover:text-orange-300'
        }`}
      >
        <PawPrint className="mb-1" size={24} fill={currentScreen === 'home' ? 'currentColor' : 'none'} />
        <span className="font-body text-[11px] font-semibold tracking-wide">探索</span>
      </button>
      <button
        onClick={() => setScreen('search')}
        className={`flex flex-col items-center justify-center px-5 py-2 transition-all active:opacity-80 ${
          currentScreen === 'search'
            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-100 rounded-[1.5rem]'
            : 'text-stone-500 dark:text-stone-500 hover:text-orange-700 dark:hover:text-orange-300'
        }`}
      >
        <Search className="mb-1" size={24} />
        <span className="font-body text-[11px] font-semibold tracking-wide">搜索</span>
      </button>
      <button
        onClick={() => setScreen('favorites')}
        className={`flex flex-col items-center justify-center px-5 py-2 transition-all active:opacity-80 ${
          currentScreen === 'favorites'
            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-100 rounded-[1.5rem]'
            : 'text-stone-500 dark:text-stone-500 hover:text-orange-700 dark:hover:text-orange-300'
        }`}
      >
        <Heart className="mb-1" size={24} fill={currentScreen === 'favorites' ? 'currentColor' : 'none'} />
        <span className="font-body text-[11px] font-semibold tracking-wide">收藏</span>
      </button>
      <button
        onClick={() => setScreen('profile')}
        className={`flex flex-col items-center justify-center px-5 py-2 transition-all active:opacity-80 ${
          currentScreen === 'profile'
            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-100 rounded-[1.5rem]'
            : 'text-stone-500 dark:text-stone-500 hover:text-orange-700 dark:hover:text-orange-300'
        }`}
      >
        <User className="mb-1" size={24} fill={currentScreen === 'profile' ? 'currentColor' : 'none'} />
        <span className="font-body text-[11px] font-semibold tracking-wide">个人中心</span>
      </button>
    </nav>
  );
}
