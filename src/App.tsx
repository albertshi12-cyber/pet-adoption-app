import { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ApplyScreen from './screens/ApplyScreen';
import ProfileScreen from './screens/ProfileScreen';
import SearchScreen from './screens/SearchScreen';
import FavoritesScreen from './screens/FavoritesScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedPet, setSelectedPet] = useState<string | null>(null);

  const navigateTo = (screen: string, petId?: string) => {
    if (petId) setSelectedPet(petId);
    setCurrentScreen(screen);
  }

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container">
      {currentScreen === 'home' && <HomeScreen setScreen={navigateTo} />}
      {currentScreen === 'search' && <SearchScreen setScreen={navigateTo} />}
      {currentScreen === 'favorites' && <FavoritesScreen setScreen={navigateTo} />}
      {currentScreen === 'detail' && <DetailScreen setScreen={navigateTo} petId={selectedPet} />}
      {currentScreen === 'apply' && <ApplyScreen setScreen={navigateTo} petId={selectedPet} />}
      {currentScreen === 'profile' && <ProfileScreen setScreen={navigateTo} />}
    </div>
  );
}
