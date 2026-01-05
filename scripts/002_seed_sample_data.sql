-- Insert sample models (luxury escorts)
INSERT INTO public.models (profile_id, category, display_name, tagline, description, price_per_hour, location_city, location_state, age, height, services, languages, available, rating, total_reviews, is_featured)
SELECT 
  gen_random_uuid(),
  'luxury-escort',
  'Isabella Santos',
  'Elegância e Sofisticação',
  'Acompanhante de luxo com experiência internacional. Disponível para jantares, eventos e momentos especiais.',
  500,
  'São Paulo',
  'SP',
  25,
  170,
  ARRAY['Jantar', 'Eventos', 'Viagens', 'Acompanhamento'],
  ARRAY['Português', 'Inglês', 'Espanhol'],
  true,
  4.9,
  127,
  true
WHERE NOT EXISTS (SELECT 1 FROM public.models WHERE display_name = 'Isabella Santos');

INSERT INTO public.models (profile_id, category, display_name, tagline, description, price_per_hour, location_city, location_state, age, height, services, languages, available, rating, total_reviews, is_featured)
SELECT 
  gen_random_uuid(),
  'luxury-escort',
  'Mariana Oliveira',
  'Beleza Natural Brasileira',
  'Modelo profissional com portfólio internacional. Especializada em eventos corporativos.',
  600,
  'Rio de Janeiro',
  'RJ',
  27,
  175,
  ARRAY['Eventos', 'Jantares', 'Festas', 'Viagens'],
  ARRAY['Português', 'Inglês'],
  true,
  4.8,
  98,
  true
WHERE NOT EXISTS (SELECT 1 FROM public.models WHERE display_name = 'Mariana Oliveira');

-- Insert sample content creators
INSERT INTO public.models (profile_id, category, display_name, tagline, description, price_per_month, location_city, location_state, age, services, languages, available, rating, total_reviews, is_online, is_featured)
SELECT 
  gen_random_uuid(),
  'content-creator',
  'Amanda Costa',
  'Sua Criadora Favorita',
  'Conteúdo exclusivo todos os dias. Lives semanais e chat privado com assinantes.',
  99,
  'São Paulo',
  'SP',
  23,
  ARRAY['Fotos Exclusivas', 'Vídeos', 'Lives', 'Chat Privado'],
  ARRAY['Português'],
  true,
  4.9,
  453,
  true,
  true
WHERE NOT EXISTS (SELECT 1 FROM public.models WHERE display_name = 'Amanda Costa');

INSERT INTO public.models (profile_id, category, display_name, tagline, description, price_per_month, location_city, location_state, age, services, languages, available, rating, total_reviews, is_online, is_featured)
SELECT 
  gen_random_uuid(),
  'content-creator',
  'Julia Ferreira',
  'Fitness & Lifestyle',
  'Personal trainer e modelo fitness. Conteúdo de treinos e lifestyle exclusivo.',
  79,
  'Belo Horizonte',
  'MG',
  26,
  ARRAY['Fotos', 'Vídeos', 'Dicas de Treino', 'Chat'],
  ARRAY['Português', 'Inglês'],
  true,
  4.7,
  312,
  false,
  true
WHERE NOT EXISTS (SELECT 1 FROM public.models WHERE display_name = 'Julia Ferreira');

-- Add more sample escorts
INSERT INTO public.models (profile_id, category, display_name, tagline, description, price_per_hour, location_city, location_state, age, height, services, languages, available, rating, total_reviews)
SELECT 
  gen_random_uuid(),
  'luxury-escort',
  'Beatriz Almeida',
  'Charme e Inteligência',
  'Formada em Relações Internacionais, fluente em 4 idiomas.',
  550,
  'Brasília',
  'DF',
  28,
  168,
  ARRAY['Jantares', 'Eventos Corporativos', 'Viagens', 'Companhia'],
  ARRAY['Português', 'Inglês', 'Francês', 'Italiano'],
  true,
  4.8,
  76,
  false
WHERE NOT EXISTS (SELECT 1 FROM public.models WHERE display_name = 'Beatriz Almeida');

-- Add photos for sample models (using placeholder)
INSERT INTO public.model_photos (model_id, photo_url, is_primary, is_verified)
SELECT m.id, '/placeholder.svg?height=600&width=400', true, true
FROM public.models m
WHERE m.display_name IN ('Isabella Santos', 'Mariana Oliveira', 'Beatriz Almeida')
ON CONFLICT DO NOTHING;

INSERT INTO public.model_photos (model_id, photo_url, is_primary, is_verified)
SELECT m.id, '/placeholder.svg?height=600&width=400', true, true
FROM public.models m
WHERE m.display_name IN ('Amanda Costa', 'Julia Ferreira')
ON CONFLICT DO NOTHING;
