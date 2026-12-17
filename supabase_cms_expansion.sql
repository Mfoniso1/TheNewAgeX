-- 1. Missions Table
CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  impact TEXT NOT NULL,
  prompt TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE missions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Missions are viewable by everyone." ON missions
  FOR SELECT USING (active = true);

CREATE POLICY "Only admins can manage missions." ON missions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- 2. Testimonials Table
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Testimonials are viewable by everyone." ON testimonials
  FOR SELECT USING (active = true);

CREATE POLICY "Only admins can manage testimonials." ON testimonials
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- 3. FAQs Table
CREATE TABLE faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "FAQs are viewable by everyone." ON faqs
  FOR SELECT USING (active = true);

CREATE POLICY "Only admins can manage faqs." ON faqs
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );


-- 4. Seed Data: Site Settings (Manifesto and Summit Info)
INSERT INTO site_settings (key, value) VALUES (
  'home_manifesto',
  '{"title1": "TUTORIAL HELL IS A PRISON.", "title2": "WE ARE THE ESCAPE.", "problem": "You''ve watched 100 hours of YouTube. You''ve bought 5 Udemy courses. Yet, when you open a blank editor, you freeze. You are addicted to consumption, not creation.", "solution": "The New Age X forces you into the trenches. We don''t teach you how to code; we show you how to build. We value shipping a \"messy\" product over a \"perfect\" idea that never launches."}'
) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

INSERT INTO site_settings (key, value) VALUES (
  'home_summit_info',
  '{"dates": "March — December 2026 // Live Build & Strategy", "status": "Waitlist Open", "price": "10000"}'
) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;


-- 5. Seed Data: Testimonials
INSERT INTO testimonials (quote, author, role) VALUES
('I spent 6 months ''learning'' React. In one Elite Session, we built a working SaaS. The speed is terrifying.', 'David O.', 'Fullstack Developer'),
('The New Age X isn''t a course. It''s a factory. You don''t leave with notes; you leave with a URL.', 'Sarah J.', 'AI Automation Specialist'),
('Finally, a place that values shipping over syntax. The Vibe Coding philosophy changed how I think about money.', 'Emmanuel K.', 'Product Engineer');


-- 6. Seed Data: FAQs
INSERT INTO faqs (question, answer) VALUES
('Is this for absolute beginners?', 'No. You should have a basic understanding of what code is. We are for builders who want to move from ''knowing'' to ''doing'' at an elite level.'),
('What is ''Vibe Coding''?', 'It''s the art of using AI and high-level abstractions to build complex systems at 10x speed. It''s about focusing on the product vibe and logic rather than fighting with syntax.'),
('Is the ₦10k Waitlist fee refundable?', 'No. The fee is a commitment filter. It ensures that every person in the room is serious about execution. It also grants you immediate access to our resource vault.'),
('Do I need a high-end PC?', 'If you can run a browser and VS Code, you''re ready. Most of our tools are cloud-based and AI-driven.');


-- 7. Seed Data: Missions
INSERT INTO missions (category, name, description, impact, prompt) VALUES
('Healthcare & Wellness', 'PHC First-Response Triage', 'A simple web page where a patient types in their symptoms, and the AI outputs a categorized summary (e.g., "Normal," "See a Doctor," or "Emergency") along with basic home-care advice.', 'Perfect for nurses at Primary Health Care (PHC) centers to pre-screen patients, saving time and prioritizing critical cases before they reach General Hospitals.', 'Act as a senior medical triage specialist in a Nigerian context. Create a logic for a web app where a user inputs symptoms. Output a structured JSON response with: 1) Urgency Level (Normal, Urgent, Emergency), 2) Categorized Summary, 3) 3-5 Actionable Home-care tips using locally available remedies where safe, 4) A clear "Next Step" instruction (e.g., "Visit the nearest PHC").'),
('Media, Creative Arts & Design', 'Nollywood Storyboard & Pitch Pro', 'The user inputs a basic idea for a video, graphic, or PR campaign. The AI instantly generates a scene-by-scene storyboard, camera angle suggestions, or a professional email pitch to send to a client.', 'Helps Nigerian filmmakers and skit makers instantly turn a rough script idea into a professional storyboard to pitch to investors or brands.', 'You are a world-class Creative Director familiar with the Nollywood and Nigerian advertising industry. Given a rough creative concept, generate: 1) A 5-scene storyboard with visual descriptions and camera angles, 2) A professional 200-word email pitch for a high-ticket client or brand sponsor, 3) A list of 3 unique visual metaphors that resonate with Nigerian culture.'),
('Engineering, Hardware & Energy', 'Solar Load & Inverter Sizing Tool', 'A dashboard where a user inputs the appliances they want to run (e.g., 2 fans, 1 TV, 5 bulbs). The AI calculates the exact inverter size and battery capacity they need to buy.', 'With the instability of the national grid, this helps engineers quickly calculate the exact inverter and battery capacity needed for Nigerian homes and offices.', 'Act as a Nigerian Renewable Energy Engineer. Create a calculation engine for a web app. Input: List of appliances, their wattage, and daily usage hours. Output: 1) Total Daily Energy Demand (kWh), 2) Required Inverter Size (kVA) with a 20% safety margin for local power surges, 3) Battery Bank Capacity (Ah) for 24h autonomy, 4) Recommended Solar Array size.'),
('Software, AI & Automation', 'Local Payment Integration Helper', 'A personalized dashboard where the user types what they want an automation to do (e.g., "Connect Gmail to Google Sheets"), and the AI generates the exact N8N webhook setup or code snippet required.', 'Simplifies the process for Nigerian developers to generate code snippets for Paystack, Flutterwave, and automated business workflows.', 'You are an Automation Architect. Design a tool that takes a natural language description of a workflow (e.g., "Send a WhatsApp notification when a Paystack payment is received") and outputs: 1) The step-by-step logic, 2) The exact JSON configuration for an N8N node or a Python/Node.js code snippet, 3) A list of required API permissions.'),
('Business, Operations & Finance', 'Market Trader Inventory Predictor', 'A clean form where the store manager logs the items sold that day. The AI analyzes the list and outputs a "Restock Warning," highlighting exactly what needs to be ordered from suppliers tomorrow.', 'Designed for SMEs and traders in markets like Alaba or Idumota to track stock and predict restock needs amidst fluctuating market prices.', 'Act as a Supply Chain Consultant for Nigerian SMEs. Create a restock prediction logic. Input: Daily sales log and current stock levels. Output: 1) A "Restock Warning" list for items below threshold, 2) Predicted "Out-of-Stock" dates for all items, 3) Recommended order quantities based on a 3-day supplier lead time, considering local logistics delays.'),
('Education & EdTech', 'WAEC/JAMB Lesson & Quiz Creator', 'A teacher inputs a topic (e.g., "Algebra for JSS2") and the duration of the class. The AI generates a structured 45-minute lesson plan, plus a 5-question printable quiz with an answer key.', 'Saves Nigerian teachers hours of prep by generating lesson plans and quizzes aligned with WAEC, JAMB, and NECO standards.', 'You are an Expert Pedagogy Specialist familiar with the Nigerian NERDC curriculum. Given a topic and class duration, generate: 1) A timed lesson plan (Introduction, Core Content, Activity, Conclusion), 2) 3 Clear Learning Objectives aligned with WAEC/JAMB standards, 3) A 5-question multiple-choice quiz, 4) An Answer Key with brief explanations.'),
('Agriculture & Culinary Arts', 'Agro-Commodity Profit Calculator', 'A caterer or farmer inputs the current market price of their raw materials. The AI calculates exactly how much they need to charge for the final product to maintain a 30% profit margin.', 'Prices of raw materials fluctuate daily in Nigeria due to logistics and fuel costs. This ensures business owners never sell at a loss.', 'Act as a Business Accountant for Nigerian small-scale producers. Create a pricing engine. Input: Cost of raw materials (e.g., bags of rice, liters of oil), labor hours, and overheads. Output: 1) Total Cost of Production, 2) Break-even Price, 3) Recommended Selling Price for 30%, 40%, and 50% profit margins, 4) A warning if the margin is too thin due to recent inflation.'),
('Writing & Communications', 'Corporate & Religious Speech Pro', 'A writer or speaker inputs their core message and the type of audience. The AI generates a 3-act speech outline, including suggestions for where to insert a personal story or a joke.', 'A structured skeleton for public speakers, religious leaders, and corporate execs to craft powerful messages for the Nigerian audience.', 'You are a Professional Speechwriter for the Nigerian context. Given a core message and audience type (e.g., Church congregation, Corporate board, Youth summit), generate: 1) A 3-Act Speech Structure (Hook, The Meat, The Call to Action), 2) 3 Specific "Story Beats" that resonate locally, 3) 2 Audience Engagement prompts, 4) A powerful closing statement.'),
('Applied Sciences (Biotechnology)', 'Diagnostic Lab Protocol Summarizer', 'A student pastes a messy, complex research paper or lab manual into the app. The AI outputs a simple, step-by-step experiment checklist and highlights all safety hazards.', 'Standardizes procedures for local diagnostic centers and university labs, making complex research actionable for Nigerian scientists.', 'Act as a Laboratory Safety Officer in a Nigerian research setting. Given a complex scientific protocol, output: 1) A simplified 10-step experiment checklist, 2) A "Safety First" section highlighting chemical/biological hazards, 3) Required Personal Protective Equipment (PPE) available locally, 4) Proper disposal instructions for waste materials.');

