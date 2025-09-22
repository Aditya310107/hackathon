import { QuizQuestion, LearningTopic, LeaderboardEntry, Badge, EcoChallenge, Video } from './types';

// --- KIDS SECTION DATA ---

export const KIDS_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'Which of these should go in the recycling bin?',
    options: ['Apple Core', 'Plastic Bottle', 'Chocolate Wrapper', 'Used Napkin'],
    correctAnswer: 'Plastic Bottle',
    image: 'https://picsum.photos/seed/recycle/400/250',
    explanation: 'Plastic bottles can be recycled to make new things! Food waste and wrappers usually go in the trash.',
    videoUrl: 'OasbY_isCEg', // SciShow Kids - Recycling
  },
  {
    question: 'How can you save water while brushing your teeth?',
    options: ['Let the water run', 'Turn the tap off', 'Use a very big cup', 'Brush for only 10 seconds'],
    correctAnswer: 'Turn the tap off',
    image: 'https://picsum.photos/seed/water/400/250',
    explanation: "Turning the tap off saves lots of water. Every drop counts!",
    videoUrl: 'h30s-qzzg1w', // Peekaboo Kidz - Save Water
  },
  {
    question: 'What do trees give us that helps us breathe?',
    options: ['Water', 'Sunlight', 'Oxygen', 'Juice'],
    correctAnswer: 'Oxygen',
    image: 'https://picsum.photos/seed/tree/400/250',
    explanation: "Trees are amazing! They take in a gas called carbon dioxide and release oxygen, which we need to breathe.",
    videoUrl: '3C7z1b_aMvQ', // Happy Learning - Why are trees important?
  },
  {
    question: 'What is it called when we use something old to make something new?',
    options: ['Reusing', 'Reducing', 'Recycling', 'Repeating'],
    correctAnswer: 'Recycling',
    image: 'https://picsum.photos/seed/newlife/400/250',
    explanation: "Recycling is when we turn used items into new materials. It's like magic for trash!",
    videoUrl: '6jQ7y_qQYUA', // National Geographic - Recycling for Kids
  },
  {
    question: 'Which animal is in danger because the ice in its home is melting?',
    options: ['Lion', 'Polar Bear', 'Kangaroo', 'Monkey'],
    correctAnswer: 'Polar Bear',
    image: 'https://picsum.photos/seed/polarbear/400/250',
    explanation: "Polar bears live in the cold Arctic, and melting ice makes it hard for them to hunt for food. This is caused by climate change.",
    videoUrl: 'Pe-Nna1-i3A', // SciShow Kids - What Is Climate Change?
  },
  {
    question: 'Turning off the lights when you leave a room helps to save what?',
    options: ['Money', 'Water', 'Energy', 'Food'],
    correctAnswer: 'Energy',
    image: 'https://picsum.photos/seed/energy/400/250',
    explanation: "Turning off lights and electronics saves electricity, which is a type of energy. Saving energy helps the Earth!",
    videoUrl: 'Q3_29_b-jB0', // SciShow Kids - Where Does Energy Come From?
  },
  {
    question: 'Which of these is NOT one of the three R\'s of the environment?',
    options: ['Reduce', 'Reuse', 'Recycle', 'Read'],
    correctAnswer: 'Read',
    image: 'https://picsum.photos/seed/3rs/400/250',
    explanation: "The three R's are Reduce, Reuse, and Recycle. They are super important for keeping our planet clean!",
    videoUrl: 'OasbY_isCEg', // SciShow Kids - Reduce, Reuse, Recycle
  },
   {
    question: 'What is a habitat?',
    options: ['A fun habit', 'An animal\'s home', 'A type of vegetable', 'A school subject'],
    correctAnswer: 'An animal\'s home',
    image: 'https://picsum.photos/seed/habitat/400/250',
    explanation: "A habitat is the natural home or environment of an animal, plant, or other organism. We must protect them!",
    videoUrl: 'GrMIaCTTb4c', // Nat Geo Kids - Animal Habitats
  },
  {
    question: 'Why is plastic pollution bad for ocean animals?',
    options: ['They can mistake it for food', 'It makes the water taste funny', 'It changes the water color', 'It helps them float'],
    correctAnswer: 'They can mistake it for food',
    image: 'https://picsum.photos/seed/oceanplastic/400/250',
    explanation: 'Sea turtles, birds, and other animals can get sick if they eat plastic bags or bottle caps, thinking they are jellyfish or fish.',
    videoUrl: 'HQTUWK7oK2o', // Peekaboo Kidz - Plastic Pollution
  },
  {
    question: 'What is compost?',
    options: ['A pile of toys', 'A special kind of rock', 'Food scraps that turn into healthy soil', 'A type of cloud'],
    correctAnswer: 'Food scraps that turn into healthy soil',
    image: 'https://picsum.photos/seed/compost/400/250',
    explanation: "Composting is a great way to recycle fruit and veggie scraps. They break down and become super food for plants!",
    videoUrl: 'BCx_qsR4ihc', // PBS Kids - Composting
  },
];

export const KIDS_LEARNING_TOPICS: LearningTopic[] = [
  { title: 'Reduce, Reuse, Recycle', description: 'Learn the three R\'s to help our planet!', videoId: 'OasbY_isCEg', thumbnail: 'https://img.youtube.com/vi/OasbY_isCEg/mqdefault.jpg' },
  { title: 'Saving Water at Home', description: 'Fun ways to save water every day.', videoId: 'h30s-qzzg1w', thumbnail: 'https://img.youtube.com/vi/h30s-qzzg1w/mqdefault.jpg' },
  { title: 'Why Trees Are Awesome', description: 'Discover why trees are our best friends.', videoId: '3C7z1b_aMvQ', thumbnail: 'https://img.youtube.com/vi/3C7z1b_aMvQ/mqdefault.jpg' },
  { title: 'Plastic is Not Fantastic', description: 'See where plastic pollution goes.', videoId: 'HQTUWK7oK2o', thumbnail: 'https://img.youtube.com/vi/HQTUWK7oK2o/mqdefault.jpg' },
  { title: 'The Journey of Your Trash', description: 'Where does your garbage go?', videoId: '_T6h_fCn3cw', thumbnail: 'https://img.youtube.com/vi/_T6h_fCn3cw/mqdefault.jpg' },
  { title: 'Be an Energy Hero!', description: 'Simple tricks to save electricity.', videoId: 'Q3_29_b-jB0', thumbnail: 'https://img.youtube.com/vi/Q3_29_b-jB0/mqdefault.jpg' },
  { title: 'Amazing Animals & Homes', description: 'Explore different animal habitats.', videoId: 'GrMIaCTTb4c', thumbnail: 'https://img.youtube.com/vi/GrMIaCTTb4c/mqdefault.jpg' },
  { title: 'Our Planet in Danger', description: 'Learn about climate change and how to help.', videoId: 'Pe-Nna1-i3A', thumbnail: 'https://img.youtube.com/vi/Pe-Nna1-i3A/mqdefault.jpg' },
  { title: 'Composting is Cool!', description: 'Turn your food scraps into super soil for plants.', videoId: 'BCx_qsR4ihc', thumbnail: 'https://img.youtube.com/vi/BCx_qsR4ihc/mqdefault.jpg' },
  { title: 'The Buzz About Bees', description: 'Learn why these tiny pollinators are so important.', videoId: 'V_c4z_28_k4', thumbnail: 'https://img.youtube.com/vi/V_c4z_28_k4/mqdefault.jpg' },
];

export const KIDS_LEADERBOARD_DATA: LeaderboardEntry[] = [
    { rank: 1, username: 'EcoExplorer', score: 1500, avatar: 'fas fa-rocket' },
    { rank: 2, username: 'TreeHugger', score: 1350, avatar: 'fas fa-tree' },
    { rank: 3, username: 'WaterWizard', score: 1200, avatar: 'fas fa-tint' },
    { rank: 4, username: 'RecyclePro', score: 1100, avatar: 'fas fa-recycle' },
    { rank: 5, username: 'PlanetPal', score: 950, avatar: 'fas fa-user-astronaut' }
];

// --- ADULTS SECTION DATA ---

export const ADULTS_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'What is the primary cause of the current climate change crisis?',
    options: ['Volcanic Eruptions', 'Deforestation', 'Burning of Fossil Fuels', 'Solar Flares'],
    correctAnswer: 'Burning of Fossil Fuels',
    explanation: 'The burning of fossil fuels (coal, oil, and gas) for energy is the single largest source of greenhouse gas emissions, trapping heat in the atmosphere.',
    videoUrl: 'G4H1N_yXBiA', // Kurzgesagt - Climate Change
  },
  {
    question: 'Which of the following is NOT a major source of water pollution in India?',
    options: ['Industrial Effluents', 'Agricultural Runoff', 'Untreated Sewage', 'Desalination Plants'],
    correctAnswer: 'Desalination Plants',
    explanation: 'Desalination plants produce fresh water and are not a source of pollution. The other three options are major contributors to water contamination.',
    videoUrl: 'n2p_c-gKnCM', // StudyIQ IAS - Water Scarcity
  },
  {
    question: 'What is "sustainable agriculture"?',
    options: ['Farming without any technology', 'Maximizing crop yield at all costs', 'Farming that meets present needs without compromising future generations', 'Growing only organic crops'],
    correctAnswer: 'Farming that meets present needs without compromising future generations',
    explanation: 'Sustainable agriculture focuses on long-term ecological balance, integrating environmental health, economic profitability, and social equity.',
    videoUrl: 'B-xsnr2hV3A', // National Geographic - Sustainable Agriculture
  },
  {
    question: 'The "Paris Agreement" is a landmark international accord to combat what?',
    options: ['Plastic Pollution', 'Climate Change', 'Deforestation', 'Water Scarcity'],
    correctAnswer: 'Climate Change',
    explanation: 'The Paris Agreement\'s central aim is to strengthen the global response to the threat of climate change by keeping a global temperature rise this century well below 2 degrees Celsius.',
    videoUrl: 'o_NTSbIKgG8', // UN - The Paris Agreement
  },
  {
    question: 'What is a "carbon footprint"?',
    options: ['A fossilized footprint', 'The total amount of greenhouse gases generated by our actions', 'A type of renewable energy', 'The mark left by coal mining'],
    correctAnswer: 'The total amount of greenhouse gases generated by our actions',
    explanation: 'It\'s a measure of our impact on the environment, and it can be reduced through choices like driving less, consuming less meat, and using renewable energy.',
    videoUrl: 'D7e-j12tX-c', // TED-Ed - What is a carbon footprint?
  },
  {
    question: 'Which of these is a renewable energy source?',
    options: ['Natural Gas', 'Coal', 'Solar Power', 'Petroleum'],
    correctAnswer: 'Solar Power',
    explanation: 'Renewable energy sources like solar, wind, and hydro are naturally replenished and are a critical alternative to fossil fuels.',
    videoUrl: 'sHhe4Vb3i6U', // WION - Renewable Energy in India
  },
  {
    question: '"E-waste" refers to what type of discarded products?',
    options: ['Edible waste', 'Electronic products', 'Ecological materials', 'Excess packaging'],
    correctAnswer: 'Electronic products',
    explanation: 'E-waste from discarded electronics like phones and computers is a growing problem, as they contain toxic materials that can harm the environment if not disposed of properly.',
    videoUrl: 's2xI_z_W-f8', // The Quint - India's E-waste crisis
  },
  {
    question: 'What is the primary function of the ozone layer?',
    options: ['To generate weather', 'To trap heat', 'To absorb harmful UV radiation', 'To regulate ocean tides'],
    correctAnswer: 'To absorb harmful UV radiation',
    explanation: 'The ozone layer acts as a shield, protecting life on Earth from the majority of the sun\'s harmful ultraviolet (UV) radiation.',
    videoUrl: 'aU6kbyS-xkw', // National Geographic - Ozone Layer
  },
  {
    question: 'The term "biodiversity" refers to:',
    options: ['The variety of life on Earth', 'The study of biographies', 'A type of energy', 'The recycling process'],
    correctAnswer: 'The variety of life on Earth',
    explanation: 'Biodiversity encompasses all living things, from the smallest bacteria to the largest whales. Its loss threatens ecosystems and our own well-being.',
    videoUrl: 'iR2aZU5pG24', // WWF - Biodiversity
  },
  {
    question: 'What is a significant challenge in urban waste management in India?',
    options: ['Lack of waste generation', 'Over-efficient recycling plants', 'Waste segregation at the source', 'Overburdened landfills'],
    correctAnswer: 'Overburdened landfills',
    explanation: 'Many cities struggle with the sheer volume of waste. Improving waste segregation at the source is a key step to reducing the burden on landfills.',
    videoUrl: 'Q5Lnb0f3F0Y', // Down To Earth - Waste Management in India
  },
];

export const ADULTS_LEARNING_TOPICS: LearningTopic[] = [
  { title: 'Climate Change Explained', description: 'Understand the science and impact of global warming.', videoId: 'G4H1N_yXBiA', thumbnail: 'https://img.youtube.com/vi/G4H1N_yXBiA/mqdefault.jpg' },
  { title: 'The Water Crisis in India', description: 'Examine the challenges of water scarcity and pollution.', videoId: 'n2p_c-gKnCM', thumbnail: 'https://img.youtube.com/vi/n2p_c-gKnCM/mqdefault.jpg' },
  { title: 'Plastic Pollution & Ocean Life', description: 'The devastating effect of plastics on marine ecosystems.', videoId: 'IA9O9s4-d_c', thumbnail: 'https://img.youtube.com/vi/IA9O9s4-d_c/mqdefault.jpg' },
  { title: 'Sustainable Agriculture', description: 'Feeding the world without destroying it.', videoId: 'B-xsnr2hV3A', thumbnail: 'https://img.youtube.com/vi/B-xsnr2hV3A/mqdefault.jpg' },
  { title: 'Renewable Energy Solutions', description: 'Exploring solar, wind, and other clean energy solutions for India.', videoId: 'sHhe4Vb3i6U', thumbnail: 'https://img.youtube.com/vi/sHhe4Vb3i6U/mqdefault.jpg' },
  { title: 'Urban Waste Management', description: 'Challenges and solutions for cities.', videoId: 'Q5Lnb0f3F0Y', thumbnail: 'https://img.youtube.com/vi/Q5Lnb0f3F0Y/mqdefault.jpg' },
  { title: 'Air Pollution & Public Health', description: 'The invisible threat to our health.', videoId: 'g4Fw6o4a5gE', thumbnail: 'https://img.youtube.com/vi/g4Fw6o4a5gE/mqdefault.jpg' },
  { title: 'Youth as Change-Makers', description: 'How young people are leading the fight for environmental action.', videoId: 'TMrtLsQbaI8', thumbnail: 'https://img.youtube.com/vi/TMrtLsQbaI8/mqdefault.jpg' },
  { title: 'Biodiversity Loss Explained', description: 'Why the variety of life on Earth is crucial for our survival.', videoId: 'iR2aZU5pG24', thumbnail: 'https://img.youtube.com/vi/iR2aZU5pG24/mqdefault.jpg' },
  { title: 'The True Cost of Fast Fashion', description: 'Uncovering the environmental and social impact of the clothing industry.', videoId: 'OaGp5_Sfbss', thumbnail: 'https://img.youtube.com/vi/OaGp5_Sfbss/mqdefault.jpg' },
  { title: 'The Circular Economy', description: 'Moving from a "take-make-waste" system to a sustainable, circular model.', videoId: 'zCRKvDyyHmI', thumbnail: 'https://img.youtube.com/vi/zCRKvDyyHmI/mqdefault.jpg' },
];

export const ADULTS_LEADERBOARD_DATA: LeaderboardEntry[] = [
    { rank: 1, username: 'GreenGuardian', score: 2150, avatar: 'fas fa-shield-alt' },
    { rank: 2, username: 'EcoInnovator', score: 1980, avatar: 'fas fa-lightbulb' },
    { rank: 3, username: 'SustainStar', score: 1820, avatar: 'fas fa-star' },
    { rank: 4, username: 'ClimateAction', score: 1700, avatar: 'fas fa-chart-line' },
    { rank: 5, username: 'ZeroWasteHero', score: 1650, avatar: 'fas fa-leaf' }
];


export const BADGES: Badge[] = [
  { name: 'Eco Starter', icon: 'fas fa-seedling', description: 'Completed your first activity!', minScore: 10 },
  { name: 'Recycle Rookie', icon: 'fas fa-recycle', description: 'Mastered the art of recycling.', minScore: 100 },
  { name: 'Water Saver', icon: 'fas fa-tint', description: 'You are a water conservation champion!', minScore: 250 },
  { name: 'Energy Expert', icon: 'fas fa-bolt', description: 'Knows how to save energy like a pro.', minScore: 500 },
  { name: 'Planet Hero', icon: 'fas fa-globe-americas', description: 'A true hero for our planet.', minScore: 1000 },
];

export const ADULTS_ECO_CHALLENGES: EcoChallenge[] = [
  { 
    title: 'Meat-Free Monday', 
    description: 'Skip meat for a day. Livestock farming has a significant environmental footprint.',
    icon: 'fas fa-seedling',
    points: 30,
  },
  { 
    title: 'No Single-Use Plastic', 
    description: 'For one day, refuse all single-use plastics like straws, bags, and cutlery.',
    icon: 'fas fa-shopping-bag',
    points: 40,
  },
  { 
    title: 'Energy Audit', 
    description: 'Unplug "vampire" electronics that draw power even when off. Check your home for energy leaks.',
    icon: 'fas fa-plug',
    points: 25,
  },
  { 
    title: 'Mindful Commute', 
    description: 'Choose to walk, bike, or use public transport instead of driving for one trip.',
    icon: 'fas fa-bicycle',
    points: 35,
  }
];

// --- VIDEO GALLERY DATA ---

export const KIDS_VIDEOS: Video[] = [
  { title: 'What Is Climate Change?', videoId: 'Pe-Nna1-i3A', thumbnail: 'https://img.youtube.com/vi/Pe-Nna1-i3A/mqdefault.jpg'},
  { title: 'The Water Cycle', videoId: 'z36-b9g_sKg', thumbnail: 'https://img.youtube.com/vi/z36-b9g_sKg/mqdefault.jpg'},
  { title: 'Deforestation Explained', videoId: 'VpBg_3A2s-s', thumbnail: 'https://img.youtube.com/vi/VpBg_3A2s-s/mqdefault.jpg'},
  { title: 'Endangered Animals for Kids', videoId: 'jpL6vpl8g2A', thumbnail: 'https://img.youtube.com/vi/jpL6vpl8g2A/mqdefault.jpg'},
  { title: 'Earth Day Song for Kids', videoId: 'LSao1ai_t5c', thumbnail: 'https://img.youtube.com/vi/LSao1ai_t5c/mqdefault.jpg'},
  { title: 'A Plastic Ocean | A Kid Explains', videoId: 'hKFV9IquMXA', thumbnail: 'https://img.youtube.com/vi/hKFV9IquMXA/mqdefault.jpg'},
  { title: 'How Kids Can Help The Environment', videoId: 'e3E2tPAg4c0', thumbnail: 'https://img.youtube.com/vi/e3E2tPAg4c0/mqdefault.jpg'},
  { title: 'A Place in the Choir | Earth Day Song', videoId: 'q3K12iWmS-E', thumbnail: 'https://img.youtube.com/vi/q3K12iWmS-E/mqdefault.jpg'},
];


export const ADULTS_VIDEOS: Video[] = [
  { title: 'Our Planet | Official Trailer', videoId: 'r9PeYPHdpNo', thumbnail: 'https://img.youtube.com/vi/r9PeYPHdpNo/mqdefault.jpg'},
  { title: 'Can YOU Fix Climate Change?', videoId: 'yiw6_JakZFc', thumbnail: 'https://img.youtube.com/vi/yiw6_JakZFc/mqdefault.jpg'},
  { title: 'A Life on Our Planet | Official Trailer', videoId: '64R2MYUt394', thumbnail: 'https://img.youtube.com/vi/64R2MYUt394/mqdefault.jpg'},
  { title: 'The Sixth Mass Extinction', videoId: '84j7z2_t6sA', thumbnail: 'https://img.youtube.com/vi/84j7z2_t6sA/mqdefault.jpg'},
  { title: 'What is the Circular Economy?', videoId: 'zCRKvDyyHmI', thumbnail: 'https://img.youtube.com/vi/zCRKvDyyHmI/mqdefault.jpg'},
  { title: 'How to live a more sustainable life', videoId: 'kZ-Nxi_k_D0', thumbnail: 'https://img.youtube.com/vi/kZ-Nxi_k_D0/mqdefault.jpg'},
  { title: 'Your Digital Carbon Footprint', videoId: 'w_m_y1o1aHY', thumbnail: 'https://img.youtube.com/vi/w_m_y1o1aHY/mqdefault.jpg'},
  { title: 'The Reality of Plastic Pollution', videoId: 'IA9O9s4-d_c', thumbnail: 'https://img.youtube.com/vi/IA9O9s4-d_c/mqdefault.jpg'},
];