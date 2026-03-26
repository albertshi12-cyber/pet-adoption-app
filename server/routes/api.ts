import { Router } from 'express';
import { supabase } from '../db/supabaseClient.js';
import { mockPets } from '../data/mockPets.js';

const router = Router();

// Middleware to ensure DB is initialized (useful for the very first run to seed mock data)
let isSeeded = false;

const ensureSeeded = async () => {
  if (isSeeded) return;
  try {
    const { count, error: countError } = await supabase.from('pets').select('id', { count: 'exact', head: true });
    
    if (countError) {
      console.error('Error checking pets count (ensure tables are created):', countError);
      return;
    }
    
    if (count === 0) {
      console.log('Seeding mock pets...');
      const { error: insertError } = await supabase.from('pets').insert(mockPets);
      if (insertError) {
        console.error('Error seeding pets:', insertError);
      } else {
        console.log('Mock pets seeded successfully!');
      }
    }
    isSeeded = true;
  } catch (err) {
    console.error('Failed to seed:', err);
  }
};

router.use(async (req, res, next) => {
  await ensureSeeded();
  next();
});

// --- Pets Endpoints ---

// Get all pets
router.get('/pets', async (req, res) => {
  try {
    const { data, error } = await supabase.from('pets').select('*').order('created_at', { ascending: true });
    
    if (error) throw error;
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get a single pet
router.get('/pets/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('pets').select('*').eq('id', req.params.id).single();
    
    if (error) throw error;
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Favorites Endpoints ---

// Simple default user id since we don't have auth
const DEFAULT_USER_ID = 'default_user_123';

// Get user favorites
router.get('/favorites', async (req, res) => {
  try {
    const { data, error } = await supabase.from('favorites').select('pet_id').eq('user_id', DEFAULT_USER_ID);
    
    if (error) throw error;
    
    // Return array of pet_ids
    const petIds = data.map(f => f.pet_id);
    res.json(petIds);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle a favorite
router.post('/favorites/toggle', async (req, res) => {
  const { pet_id } = req.body;
  if (!pet_id) return res.status(400).json({ error: 'pet_id is required' });

  try {
    // Check if it exists
    const { data: existing, error: findError } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', DEFAULT_USER_ID)
      .eq('pet_id', pet_id)
      .maybeSingle();

    if (findError) throw findError;

    if (existing) {
      // Remove it
      const { error: deleteError } = await supabase.from('favorites').delete().eq('id', existing.id);
      if (deleteError) throw deleteError;
      res.json({ status: 'removed', pet_id });
    } else {
      // Add it
      const { error: insertError } = await supabase.from('favorites').insert({ user_id: DEFAULT_USER_ID, pet_id });
      if (insertError) throw insertError;
      res.json({ status: 'added', pet_id });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Applications Endpoints ---

// Submit a new application
router.post('/applications', async (req, res) => {
  try {
    const payload = {
      ...req.body,
      user_id: DEFAULT_USER_ID,
      status: 'pending'
    };
    
    const { data, error } = await supabase.from('applications').insert(payload).select().single();
    
    if (error) throw error;
    res.status(201).json({ status: 'success', application: data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
