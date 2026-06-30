-- Khan Construction Database Schema

-- Admin users
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Site settings (hero, contact info, stats)
CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Services
CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  image_url TEXT,
  image_public_id TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Projects
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  location VARCHAR(255),
  year INTEGER,
  image_url TEXT,
  image_public_id TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  is_large BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL,
  client_location VARCHAR(255),
  review TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Why Us / Features
CREATE TABLE IF NOT EXISTS why_us (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- Process steps
CREATE TABLE IF NOT EXISTS process_steps (
  id SERIAL PRIMARY KEY,
  step_number VARCHAR(10),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- Timeline
CREATE TABLE IF NOT EXISTS timeline (
  id SERIAL PRIMARY KEY,
  year VARCHAR(10) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  sort_order INTEGER DEFAULT 0
);

-- Contact submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  service VARCHAR(255),
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Gallery
CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  image_url TEXT NOT NULL,
  image_public_id TEXT,
  category VARCHAR(100),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed default admin (password: Admin@Khan123)
INSERT INTO admins (username, password_hash, email, role)
VALUES ('admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeU2A6lQ6VKtqMtu2', 'admin@khanconstruction.in', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Seed site settings
INSERT INTO site_settings (key, value) VALUES
  ('hero_title', 'KHAN CONSTRUCTION'),
  ('hero_tagline', 'Your Dream, Our Responsibility'),
  ('hero_badge', 'Quality Work · Strong Foundation · Better Tomorrow'),
  ('phone1', '72758 71303'),
  ('phone2', '81275 17561'),
  ('email', 'info@khanconstruction.in'),
  ('address', 'Uttar Pradesh, India'),
  ('whatsapp', '917275871303'),
  ('facebook_url', '#'),
  ('instagram_url', '#'),
  ('youtube_url', '#'),
  ('stats_projects', '250'),
  ('stats_years', '10'),
  ('stats_satisfaction', '100'),
  ('stats_team', '50'),
  ('about_text', 'Khan Construction is a trusted construction company that completes residential, commercial and renovation projects with quality and professionalism. We have been proudly serving clients across Uttar Pradesh since 2015.'),
  ('mission_text', 'To provide every client with the best quality construction, transparent pricing and timely delivery — without exception.'),
  ('vision_text', 'To become the most trusted and respected construction company in Uttar Pradesh — a name every family can rely on.'),
  ('founder_name', 'Mohammad Khan'),
  ('founder_title', 'Founder & Director, Khan Construction'),
  ('founder_quote', 'Every project is not just a construction job for us — it is the responsibility of turning someone''s dream into reality. We place our complete trust in quality, honesty and commitment.')
ON CONFLICT (key) DO NOTHING;

-- Seed services
INSERT INTO services (title, description, icon, is_featured, sort_order) VALUES
  ('Building Construction', 'Complete construction of commercial and residential buildings — from planning all the way to handover. We manage every stage with precision.', 'fa fa-building', false, 1),
  ('House / Home Construction', 'Your dream home — built with modern design, quality materials and time-bound delivery. We make your vision a reality.', 'fa fa-house', true, 2),
  ('Complex Construction', 'Our expertise and experience shine in multi-storey complexes and large-scale projects — delivering on schedule, at scale.', 'fa fa-city', false, 3),
  ('Renovation & Extension', 'Want to give your old home or office a fresh new look? Anything is possible with our skilled and experienced team.', 'fa fa-tools', false, 4),
  ('Supervision & Project Management', 'Expert supervision for your entire project — budget, timeline and quality, all handled by us from start to finish.', 'fa fa-clipboard-check', false, 5);

-- Seed projects
INSERT INTO projects (title, description, category, location, year, is_featured, is_large, sort_order) VALUES
  ('Luxury Apartment Complex', 'A premium residential complex with modern amenities and top-quality finishes.', 'Residential', 'Lucknow, UP', 2024, true, true, 1),
  ('Modern Villa', 'Custom-designed villa with contemporary architecture and premium materials.', 'Residential', 'Kanpur, UP', 2023, true, false, 2),
  ('Office Complex', 'Commercial office space with modern design and efficient layout.', 'Commercial', 'Agra, UP', 2023, true, false, 3),
  ('Dream Duplex Home', 'Beautiful duplex home with custom interior design and landscaping.', 'Residential', 'Prayagraj, UP', 2024, true, false, 4);

-- Seed testimonials
INSERT INTO testimonials (client_name, client_location, review, rating, sort_order) VALUES
  ('Rahul Sharma', 'Lucknow, UP', 'Khan Construction built my home exactly the way I dreamed of it. I''m 100% satisfied with both the quality and the timing.', 5, 1),
  ('Sunita Verma', 'Kanpur, UP', 'Professional team, transparent pricing and on-time delivery. What more could you ask for? Heartfelt thanks to Khan Construction!', 5, 2),
  ('Mohammad Irfan', 'Agra, UP', 'Mine was a complex project, but Mr. Khan''s team handled everything beautifully. I highly recommend them.', 5, 3);

-- Seed why us
INSERT INTO why_us (title, description, icon, sort_order) VALUES
  ('Quality Material', 'We use materials from the best brands — every single time, without compromise.', 'fa fa-medal', 1),
  ('Experienced Team', 'A skilled and professional workforce that completes every project with dedication.', 'fa fa-users', 2),
  ('Time-Bound Delivery', 'On-time work isn''t just a promise — it''s our identity.', 'fa fa-clock', 3),
  ('Customer Satisfaction', 'Your happiness is our identity — every client becomes part of our family.', 'fa fa-handshake', 4),
  ('Strong Foundation', 'Strength comes first — that''s why our structures stand strong for years to come.', 'fa fa-shield-halved', 5),
  ('Transparent Pricing', 'Clear costing from day one. No hidden charges, no surprises.', 'fa fa-indian-rupee-sign', 6);

-- Seed process steps
INSERT INTO process_steps (step_number, title, description, icon, sort_order) VALUES
  ('01', 'Plan / Blueprint', 'We prepare the best design and planning based on your requirements.', 'fa fa-drafting-compass', 1),
  ('02', 'Design & 3D View', 'Modern design and 3D visualization give you a glimpse of the future before work even begins.', 'fa fa-cube', 2),
  ('03', 'Foundation', 'We begin with a strong foundation, quality material and expert supervision.', 'fa fa-layer-group', 3),
  ('04', 'Construction', 'Guaranteed top quality and time-bound work at every single stage.', 'fa fa-hard-hat', 4),
  ('05', 'Finishing', 'Best-in-class finishing, a modern look and premium quality — exactly to your taste.', 'fa fa-paint-roller', 5),
  ('06', 'Handover', 'On-time delivery and your 100% satisfaction — that''s our promise to you.', 'fa fa-key', 6);

-- Seed timeline
INSERT INTO timeline (year, title, description, icon, sort_order) VALUES
  ('2015', 'Company Founded', 'Khan Construction began its journey with small residential projects and a big commitment to quality.', 'fa fa-flag', 1),
  ('2018', '50+ Projects Completed', 'Successfully delivered projects across multiple cities in Uttar Pradesh, building our reputation.', 'fa fa-building', 2),
  ('2021', 'Commercial Expansion', 'Expanded into commercial and complex construction projects, growing our team and capabilities.', 'fa fa-city', 3),
  ('2025', '250+ Projects & Growing', 'Established as a trusted construction brand, delivering excellence across UP and beyond.', 'fa fa-trophy', 4);

-- Project Inquiries (Start Project form)
CREATE TABLE IF NOT EXISTS project_inquiries (
  id SERIAL PRIMARY KEY,
  -- Personal Info
  full_name VARCHAR(255) NOT NULL,
  mobile VARCHAR(50) NOT NULL,
  whatsapp VARCHAR(50),
  email VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  -- Site Info
  site_address TEXT,
  landmark VARCHAR(255),
  map_link TEXT,
  plot_size VARCHAR(100),
  dimensions VARCHAR(100),
  facing VARCHAR(50),
  corner_plot VARCHAR(10),
  -- Construction Details
  project_type VARCHAR(100),
  floors VARCHAR(50),
  basement VARCHAR(10),
  lift VARCHAR(10),
  parking VARCHAR(10),
  terrace VARCHAR(10),
  -- Area & Budget
  plot_area VARCHAR(100),
  built_area VARCHAR(100),
  covered_area VARCHAR(100),
  open_area VARCHAR(100),
  budget_min VARCHAR(100),
  budget_max VARCHAR(100),
  package_pref VARCHAR(100),
  -- Services
  services_required TEXT,
  -- Materials
  cement VARCHAR(100),
  steel VARCHAR(100),
  tiles VARCHAR(100),
  sanitary VARCHAR(100),
  finish_level VARCHAR(50),
  -- Timeline
  timeline VARCHAR(100),
  contact_mode VARCHAR(50),
  site_visit_date VARCHAR(50),
  site_visit_time VARCHAR(50),
  -- Extra
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
