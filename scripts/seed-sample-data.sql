-- Insert sample users
INSERT INTO users (id, email, name, user_type, phone, age, is_verified, is_premium) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'isabella@example.com', 'Isabella Santos', 'model', '+5511999999001', 25, true, true),
('550e8400-e29b-41d4-a716-446655440002', 'valentina@example.com', 'Valentina Costa', 'model', '+5521999999002', 28, true, true),
('550e8400-e29b-41d4-a716-446655440003', 'sophia@example.com', 'Sophia Lima', 'model', '+5531999999003', 23, true, false),
('550e8400-e29b-41d4-a716-446655440004', 'joao@example.com', 'João Silva', 'client', '+5511888888001', 35, true, false),
('550e8400-e29b-41d4-a716-446655440005', 'carlos@example.com', 'Carlos Oliveira', 'client', '+5521888888002', 42, true, true);

-- Insert model profiles
INSERT INTO model_profiles (id, user_id, artistic_name, bio, location_state, location_city, location_neighborhood, services, price_range, rating, review_count, view_count, is_online) VALUES
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Isabella Santos', 'Acompanhante de luxo, discreta e elegante. Formada em administração, falo inglês fluente e adoro viajar.', 'SP', 'São Paulo', 'Jardins', ARRAY['Acompanhante', 'Jantar', 'Eventos', 'Viagens'], 'R$ 400-600/h', 4.9, 127, 2543, true),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'Valentina Costa', 'Modelo internacional, experiência em eventos sociais e jantares de negócios.', 'RJ', 'Rio de Janeiro', 'Copacabana', ARRAY['Acompanhante', 'Eventos', 'Viagens'], 'R$ 350-500/h', 4.8, 89, 1876, false),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'Sophia Lima', 'Jovem, carinhosa e atenciosa. Primeira vez na plataforma, preços especiais.', 'MG', 'Belo Horizonte', 'Savassi', ARRAY['Acompanhante', 'Massagem'], 'R$ 250-350/h', 4.7, 64, 987, true);

-- Insert model photos
INSERT INTO model_photos (model_id, photo_url, is_primary, is_verified, order_index) VALUES
('660e8400-e29b-41d4-a716-446655440001', '/placeholder.svg?height=600&width=400', true, true, 0),
('660e8400-e29b-41d4-a716-446655440001', '/placeholder.svg?height=600&width=400', false, true, 1),
('660e8400-e29b-41d4-a716-446655440001', '/placeholder.svg?height=600&width=400', false, true, 2),
('660e8400-e29b-41d4-a716-446655440002', '/placeholder.svg?height=600&width=400', true, true, 0),
('660e8400-e29b-41d4-a716-446655440002', '/placeholder.svg?height=600&width=400', false, true, 1),
('660e8400-e29b-41d4-a716-446655440003', '/placeholder.svg?height=600&width=400', true, true, 0);

-- Insert spicy coins wallets
INSERT INTO spicy_coins_wallets (user_id, balance, total_earned, total_spent) VALUES
('550e8400-e29b-41d4-a716-446655440001', 15420, 25680, 10260),
('550e8400-e29b-41d4-a716-446655440002', 8750, 18900, 10150),
('550e8400-e29b-41d4-a716-446655440003', 3200, 5400, 2200),
('550e8400-e29b-41d4-a716-446655440004', 2450, 5000, 2550),
('550e8400-e29b-41d4-a716-446655440005', 890, 3000, 2110);

-- Insert sample transactions
INSERT INTO spicy_coins_transactions (user_id, type, amount, description, payment_method, platform) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'purchase', 1000, 'Compra de pacote 1000 SpicyCoins', 'PIX', 'general'),
('550e8400-e29b-41d4-a716-446655440004', 'spend', -200, 'Gorjeta para Isabella Santos', 'spicycoins', 'luxuryEscort'),
('550e8400-e29b-41d4-a716-446655440004', 'spend', -800, 'Serviço de acompanhante - 2h', 'spicycoins', 'luxuryEscort'),
('550e8400-e29b-41d4-a716-446655440001', 'earn', 800, 'Pagamento recebido - Serviço de acompanhante', 'spicycoins', 'luxuryEscort'),
('550e8400-e29b-41d4-a716-446655440001', 'earn', 200, 'Gorjeta recebida', 'spicycoins', 'luxuryEscort');

-- Insert sample bookings
INSERT INTO bookings (model_id, client_id, service, booking_date, duration, location, total_amount, deposit_amount, status, payment_status, client_info) VALUES
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440004', 'Jantar', '2024-01-25 20:00:00+00', 4, 'Restaurante Fasano', 1600.00, 480.00, 'accepted', 'deposit_paid', '{"name": "João Silva", "phone": "+5511888888001", "email": "joao@example.com"}'),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440005', 'Evento', '2024-01-28 19:00:00+00', 6, 'Hotel Copacabana Palace', 2100.00, 630.00, 'pending', 'pending', '{"name": "Carlos Oliveira", "phone": "+5521888888002", "email": "carlos@example.com"}');

-- Insert sample reviews
INSERT INTO reviews (booking_id, model_id, client_id, rating, comment, is_verified) VALUES
((SELECT id FROM bookings WHERE client_id = '550e8400-e29b-41d4-a716-446655440004' LIMIT 1), '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440004', 5, 'Experiência incrível! Isabella é muito educada e elegante. Recomendo!', true);
