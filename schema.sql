-- Supabase Schema for Pet Adoption App

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Pets Table
CREATE TABLE IF NOT EXISTS public.pets (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    age TEXT NOT NULL,
    distance TEXT NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    badge TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorites Table
CREATE TABLE IF NOT EXISTS public.favorites (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id TEXT NOT NULL, -- keeping it simple since there is no auth yet
    pet_id UUID NOT NULL REFERENCES public.pets(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, pet_id)
);

-- Applications Table
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id TEXT NOT NULL,
    pet_id UUID NOT NULL REFERENCES public.pets(id),
    home_type TEXT NOT NULL,
    yard_type TEXT NOT NULL,
    other_pets JSONB NOT NULL DEFAULT '{}'::jsonb,
    work_schedule TEXT NOT NULL,
    activity_level TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (Simple for development, allow all)
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous read on pets" ON public.pets FOR SELECT USING (true);
CREATE POLICY "Allow anonymous all on favorites" ON public.favorites FOR ALL USING (true);
CREATE POLICY "Allow anonymous all on applications" ON public.applications FOR ALL USING (true);
