export const fetchPets = async () => {
  const res = await fetch('/api/pets');
  if (!res.ok) throw new Error('Failed to fetch pets');
  return res.json();
};

export const fetchPetDetail = async (id: string) => {
  const res = await fetch(`/api/pets/${id}`);
  if (!res.ok) throw new Error('Failed to fetch pet detail');
  return res.json();
};

export const fetchFavorites = async () => {
  const res = await fetch('/api/favorites');
  if (!res.ok) throw new Error('Failed to fetch favorites');
  return res.json();
};

export const toggleFavorite = async (petId: string) => {
  const res = await fetch('/api/favorites/toggle', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pet_id: petId })
  });
  if (!res.ok) throw new Error('Failed to toggle favorite');
  return res.json();
};

export const submitApplication = async (payload: any) => {
  const res = await fetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to submit application');
  return res.json();
};
