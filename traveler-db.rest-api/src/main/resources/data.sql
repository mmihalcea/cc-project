-- Seed Roles
INSERT INTO role (id, name) VALUES (1, 'ROLE_USER') ON CONFLICT (id) DO NOTHING;
INSERT INTO role (id, name) VALUES (2, 'ROLE_ADMIN') ON CONFLICT (id) DO NOTHING;
INSERT INTO role (id, name) VALUES (3, 'ROLE_OWNER') ON CONFLICT (id) DO NOTHING;

-- Seed Attraction Types
INSERT INTO attraction_type (id, name) VALUES (1, 'Hotel') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (2, 'Pensiune') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (3, 'Vila') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (4, 'Apartament') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (5, 'Cabana') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (6, 'Restaurant') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (7, 'Muzeu') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (8, 'Parc') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (9, 'Camping') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_type (id, name) VALUES (10, 'Spa') ON CONFLICT (id) DO NOTHING;

-- Seed Facilities
INSERT INTO attraction_facility (id, type, icon_name) VALUES (1, 'WiFi', 'wifi-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (2, 'Parcare', 'car-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (3, 'Piscina', 'water-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (4, 'Restaurant', 'restaurant-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (5, 'Aer conditionat', 'snow-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (6, 'TV', 'tv-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (7, 'Mic dejun inclus', 'cafe-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (8, 'Animale acceptate', 'paw-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (9, 'Sauna', 'flame-outline') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_facility (id, type, icon_name) VALUES (10, 'Sala fitness', 'fitness-outline') ON CONFLICT (id) DO NOTHING;

-- Seed Price Units
INSERT INTO price_unit (id, name) VALUES (1, 'per noapte') ON CONFLICT (id) DO NOTHING;
INSERT INTO price_unit (id, name) VALUES (2, 'per persoana') ON CONFLICT (id) DO NOTHING;
INSERT INTO price_unit (id, name) VALUES (3, 'per ora') ON CONFLICT (id) DO NOTHING;
INSERT INTO price_unit (id, name) VALUES (4, 'per zi') ON CONFLICT (id) DO NOTHING;
INSERT INTO price_unit (id, name) VALUES (5, 'per saptamana') ON CONFLICT (id) DO NOTHING;

-- Seed Policy Types
INSERT INTO attraction_policy_type (id, name) VALUES (1, 'Check-in') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_policy_type (id, name) VALUES (2, 'Check-out') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_policy_type (id, name) VALUES (3, 'Anulare') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_policy_type (id, name) VALUES (4, 'Copii') ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction_policy_type (id, name) VALUES (5, 'Animale') ON CONFLICT (id) DO NOTHING;

-- Seed Counties (Romanian counties)
INSERT INTO county (id, name) VALUES (1, 'Alba') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (2, 'Arad') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (3, 'Arges') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (4, 'Bacau') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (5, 'Bihor') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (6, 'Bistrita-Nasaud') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (7, 'Botosani') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (8, 'Braila') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (9, 'Brasov') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (10, 'Bucuresti') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (11, 'Buzau') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (12, 'Calarasi') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (13, 'Caras-Severin') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (14, 'Cluj') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (15, 'Constanta') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (16, 'Covasna') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (17, 'Dambovita') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (18, 'Dolj') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (19, 'Galati') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (20, 'Giurgiu') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (21, 'Gorj') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (22, 'Harghita') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (23, 'Hunedoara') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (24, 'Ialomita') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (25, 'Iasi') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (26, 'Ilfov') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (27, 'Maramures') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (28, 'Mehedinti') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (29, 'Mures') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (30, 'Neamt') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (31, 'Olt') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (32, 'Prahova') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (33, 'Salaj') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (34, 'Satu Mare') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (35, 'Sibiu') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (36, 'Suceava') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (37, 'Teleorman') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (38, 'Timis') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (39, 'Tulcea') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (40, 'Valcea') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (41, 'Vaslui') ON CONFLICT (id) DO NOTHING;
INSERT INTO county (id, name) VALUES (42, 'Vrancea') ON CONFLICT (id) DO NOTHING;

-- Seed Admin User (password: admin123 - bcrypt encoded)
-- Note: This creates an admin user with email admin@admin.com
INSERT INTO users (id, full_name, email, password) VALUES
(100, 'Administrator', 'admin@admin.com', '$2a$10$.1OcWkBqxiWb5hKOGifXHuJTQGiW7biDTXRd79UAq5qE/tAm6R8.K') ON CONFLICT (id) DO NOTHING;

-- Assign admin role to admin user
INSERT INTO user_role (user_id, role_id) VALUES (100, 2) ON CONFLICT DO NOTHING;

-- Seed Owner User (password: owner123 - bcrypt encoded)
INSERT INTO users (id, full_name, email, password) VALUES
(101, 'Proprietar Test', 'owner@owner.com', '$2a$10$hHva2bIKaGBhe/IRIK73tugU.AjM8twhwt82wK.5HImClpq6/B2tW') ON CONFLICT (id) DO NOTHING;

-- Assign owner role to owner user
INSERT INTO user_role (user_id, role_id) VALUES (101, 3) ON CONFLICT DO NOTHING;

-- Seed Sample Addresses
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(1, 10, 'Bucuresti', 'Calea Victoriei', '63-81', '010065', ST_SetSRID(ST_MakePoint(26.0975, 44.4368), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(2, 9, 'Brasov', 'Strada Republicii', '62', '500030', ST_SetSRID(ST_MakePoint(25.5887, 45.6427), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(3, 14, 'Cluj-Napoca', 'Piata Unirii', '1', '400133', ST_SetSRID(ST_MakePoint(23.5897, 46.7712), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(4, 35, 'Sibiu', 'Piata Mare', '10', '550163', ST_SetSRID(ST_MakePoint(24.1512, 45.7983), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(5, 15, 'Constanta', 'Bulevardul Mamaia', '296', '900001', ST_SetSRID(ST_MakePoint(28.6348, 44.1598), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(6, 38, 'Timisoara', 'Piata Victoriei', '2', '300006', ST_SetSRID(ST_MakePoint(21.2260, 45.7489), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(7, 25, 'Iasi', 'Bulevardul Stefan cel Mare', '1', '700028', ST_SetSRID(ST_MakePoint(27.5895, 47.1585), 4326)) ON CONFLICT (id) DO NOTHING;
INSERT INTO address (id, county_id, city, street, number, post_code, location) VALUES
(8, 9, 'Sinaia', 'Bulevardul Carol I', '8', '106100', ST_SetSRID(ST_MakePoint(25.5512, 45.3497), 4326)) ON CONFLICT (id) DO NOTHING;

-- Seed Sample Attractions
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(1, 'Hotel Athénée Palace Hilton', 'Hotel de lux in centrul Bucurestiului, cu vedere la Ateneul Roman. Dispune de restaurant, spa si fitness.', 450.00, 1, 1, 1) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(2, 'Casa Wagner Brasov', 'Pensiune de charme situata in Piata Sfatului, in inima Brasovului vechi. Camere elegante cu design traditional.', 280.00, 2, 1, 2) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(3, 'Grand Hotel Napoca', 'Hotel elegant in centrul Cluj-Napoca, aproape de Piata Unirii. Restaurant cu bucatarie internationala.', 320.00, 1, 1, 3) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(4, 'Boutique Hotel Sibiu', 'Hotel boutique in centrul istoric al Sibiului, cu vedere la Piata Mare. Mic dejun traditional inclus.', 350.00, 1, 1, 4) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(5, 'Resort Mamaia Beach', 'Resort pe plaja in Mamaia, cu acces direct la mare. Include piscina, restaurant si activitati nautice.', 520.00, 1, 1, 5) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(6, 'Hotel Continental Timisoara', 'Hotel de 4 stele in Piata Victoriei, cu acces la toate atractiile din centrul orasului.', 290.00, 1, 1, 6) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(7, 'Grand Hotel Traian Iasi', 'Hotel istoric in centrul Iasiului, construit in stil neoclasic. Restaurant cu specific moldovenesc.', 310.00, 1, 1, 7) ON CONFLICT (id) DO NOTHING;
INSERT INTO attraction (id, title, description, price, attraction_type_id, price_unit_id, address_id) VALUES
(8, 'Sinaia Palace Hotel', 'Hotel de munte cu vedere la Castelul Peles. Spa, sauna si acces la partiile de schi.', 380.00, 1, 1, 8) ON CONFLICT (id) DO NOTHING;

-- Seed Attraction Facilities (link attractions to facilities)
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 2) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 4) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 5) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 9) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (1, 10) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (2, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (2, 7) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (3, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (3, 2) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (3, 4) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (3, 5) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (4, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (4, 7) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (5, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (5, 2) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (5, 3) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (5, 4) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (5, 5) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (6, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (6, 2) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (6, 5) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (7, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (7, 4) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (8, 1) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (8, 2) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (8, 9) ON CONFLICT DO NOTHING;
INSERT INTO attraction_attraction_facility (attraction_id, facility_id) VALUES (8, 10) ON CONFLICT DO NOTHING;
