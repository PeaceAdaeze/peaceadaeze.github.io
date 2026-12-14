import greenhouseExpansionImg from '../assets/images/greenhouse_expansion_abia_1796997006991.jpg';
import nurseryProductionImg from '../assets/images/nursery_production_management_1796999530134.jpg';
import commercialAgribusinessImg from '../assets/images/commercial_agribusiness_harvest_1797006809478.jpg';
import monetizationBlueprintVerticalImg from '../assets/images/monetization_blueprint_vertical_1797021793034.jpg';
import wealthPathwaysVerticalImg from '../assets/images/wealth_pathways_vertical_1797021794929.jpg';
import atmModelVerticalImg from '../assets/images/atm_model_vertical_1797023957914.jpg';
import profitAcceleratorVerticalImg from '../assets/images/profit_accelerator_vertical_1797195159603.jpg';

export interface Project {
  id: string;
  title: string;
  category: 'Agricultural Projects' | 'Greenhouse Projects' | 'Open-Field Production' | 'Agribusiness Consulting' | 'Training & Mentorship' | 'Speaking & Media' | 'Impact Projects';
  location: string;
  overview: string;
  challenge: string;
  technicalApproach: string;
  workUndertaken: string[];
  results: string[];
  image: string;
  imagePosition?: string;
}

export interface Article {
  id: string;
  title: string;
  category: 'Agribusiness' | 'Agronomy' | 'Purpose & Leadership' | 'Women Empowerment';
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  author: string;
  image: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  fullCopy?: string;
  coverImage: string;
  modalCoverImage?: string;
  coverFit?: 'cover' | 'contain';
  orderUrl?: string;
  highlights: string[];
}

export const STATS = [
  { label: 'Commercial Farms Consulted', value: '11+' },
  { label: 'Benchmark Yield / 10×30m Greenhouse', value: '1,800 kg' },
  { label: 'Production Outcome Improvement', value: '80%+' },
  { label: 'Farmers & Agricultural Students Mentored', value: '500+' },
  { label: 'Women & Youth Mentored', value: '1,000+' },
  { label: 'Agribusinesses Advised', value: '50+' },
  { label: 'LinkedIn Professional Network', value: '18K+' },
  { label: 'Published Agribusiness Books', value: '8' },
];

export const PROJECTS: Project[] = [
  {
    id: 'greenhouse-expansion-abia',
    title: 'High-Tech Greenhouse Vegetable Expansion',
    category: 'Greenhouse Projects',
    location: 'Abia State, Nigeria',
    overview: 'Designed and superintended a multi-span greenhouse complex optimized for high-yield bell pepper and tomato production under controlled microclimates.',
    challenge: 'High incidence of soil-borne pathogens and unpredictable rainfall patterns causing heavy post-harvest losses and depressed yields during wet seasons.',
    technicalApproach: 'Implemented automated drip fertigation systems, coco-coir soilless substrates, and strict Integrated Pest Management (IPM) protocols combined with climate-smart shading.',
    workUndertaken: [
      'Site topography assessment and structural engineering supervision.',
      'Formulation of custom hydroponic and fertigation nutrient schedules.',
      'Training of local farm supervisors on microclimate regulation and pest scouting.',
      'Establishment of rigorous quality control protocols from nursery seeding to harvest.'
    ],
    results: [
      'Achieved a verified 1,800 kg per 10 by 30 meters greenhouse benchmark yield per production cycle.',
      'Reduced water and fertilizer wastage by 45% via precision fertigation.',
      'Eliminated 90% of soil-borne disease incidence through soilless substrate transition.'
    ],
    image: greenhouseExpansionImg
  },
  {
    id: 'nursery-production-management',
    title: 'Nursery Production & Management',
    category: 'Agricultural Projects',
    location: 'Abia State, Nigeria',
    overview: 'Established and managed a high-precision protected vegetable nursery system producing uniform, vigorous, disease-free bell pepper and tomato seedlings for commercial greenhouse and open-field transplantation.',
    challenge: 'High seedling mortality, damping-off fungal infections, uneven germination rates, and transplant shock caused by unsterilized nursery soils and inconsistent moisture control.',
    technicalApproach: 'Transitioned propagation entirely to multi-cell seedling trays filled with sterile coco-coir and peat-based media on raised nursery benches under insect-proof netting, paired with staged fertigation and hardening-off schedules.',
    workUndertaken: [
      'Designed raised nursery bench layouts to improve airflow, drainage, and sanitation.',
      'Standardized substrate sterilization, EC/pH conditioning, and precision seed sowing depth protocols.',
      'Implemented balanced seedling nutrition and preventive biological pest & disease management.',
      'Trained nursery attendants on moisture regulation, seedling grading, and pre-transplant hardening-off.'
    ],
    results: [
      'Achieved 95%+ uniform seed germination and robust root-plug formation.',
      'Cut pre-transplant damping-off and seedling losses to under 3%.',
      'Delivered vigorous, transplant-ready seedlings that shortened field establishment time by 10 days.'
    ],
    image: nurseryProductionImg,
    imagePosition: 'object-[center_25%]'
  },
  {
    id: 'commercial-agribusiness-restructuring',
    title: 'Commercial Agribusiness Value Chain Restructuring',
    category: 'Agribusiness Consulting',
    location: 'Aba, Abia State',
    overview: 'Revitalized an underperforming integrated agricultural enterprise by introducing modern financial tracking, input optimization, and direct-to-market distribution models.',
    challenge: 'Soaring operational overhead, high post-harvest decay rates, and poor profit margins despite robust physical crop production.',
    technicalApproach: 'Conducted comprehensive audit of farm unit economics, restructured supply chain logistics, and forged institutional buyer off-take agreements.',
    workUndertaken: [
      'Financial performance audit and cost-benefit analysis across all crop divisions.',
      'Implementation of digital inventory tracking and resource allocation dashboards.',
      'Negotiation of premium off-take contracts with high-end supermarkets and food processors.'
    ],
    results: [
      'Boosted operational profitability by 82% within 12 months.',
      'Reduced post-harvest losses from 25% down to under 4%.',
      'Secured stable institutional market access for 50+ smallholder outgrowers.'
    ],
    image: commercialAgribusinessImg,
    imagePosition: 'object-[center_30%]'
  },
  {
    id: 'agribusiness-thinking-institute',
    title: 'Agribusiness Thinking Institute',
    category: 'Training & Mentorship',
    location: 'Global Virtual Initiative',
    overview: 'A flagship capacity-building initiative called Agribusiness Thinking Institute for equipping young agronomists, agripreneurs, and agricultural undergraduates and graduates with practical skills in crop science, farm economics, agricultural opportunities, and wealth through agriculture.',
    challenge: 'Lack of practical, bankable agricultural skills among agricultural graduates leading to low venture survival rates.',
    technicalApproach: 'Blended rigorous agrotechnical training with hands-on business modeling, capital acquisition strategies, and virtual mentorship circles.',
    workUndertaken: [
      'Developed 12-module comprehensive agribusiness curriculum.',
      'Hosted intensive live virtual masterclasses and practical agribusiness strategy sessions.',
      'Created seed-grant pitching competitions for top graduate ventures.'
    ],
    results: [
      'Trained and mentored over 500+ farmers and agricultural students.',
      'Launched 24 viable youth-led agribusiness startups across West Africa.',
      'Awarded $15,000 in aggregate micro-grants to outstanding trainees.'
    ],
    image: `${import.meta.env.BASE_URL}assets/aistudio/p10_b9459363.jfif`,
    imagePosition: 'object-[center_40%]'
  },
  {
    id: 'bank-of-a-woman-initiative',
    title: 'B.A.N.K. of A Woman Financial Literacy & Empowerment',
    category: 'Impact Projects',
    location: 'Community Grassroots, Nigeria',
    overview: 'Empowering grassroots women and female micro-entrepreneurs with financial literacy, cooperative savings models, and agricultural value-addition skills.',
    challenge: 'Financial exclusion and limited access to capital for rural women leading to perpetual subsistence poverty.',
    technicalApproach: 'Establishing community-based financial literacy circles, micro-enterprise bookkeeping training, and value addition workshops (cassava, plantain, and vegetable processing).',
    workUndertaken: [
      'Trained 1,000+ women in foundational money management and credit utilization.',
      'Facilitated cooperative clusters for bulk input purchase and collective marketing.',
      'Provided direct mentorship on home-based agro-processing businesses.'
    ],
    results: [
      'Over 1,000 females successfully graduated from empowerment tracks.',
      'Facilitated N20M+ in cooperative savings and micro-credit disbursements.',
      'Sparked 140+ sustainable community micro-enterprises.'
    ],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'future-of-greenhouse-farming-africa',
    title: 'The Future of Greenhouse Farming & Protected Agriculture in Africa',
    category: 'Agronomy',
    date: 'October 14, 2026',
    readTime: '6 min read',
    excerpt: 'How controlled-environment agriculture is revolutionizing food security, climate resilience, and year-round commercial profitability across sub-Saharan Africa.',
    author: 'Peace Adaeze',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1000',
    content: `Agriculture in Africa is undergoing a profound structural renaissance. For decades, farmers have contended with the unpredictable vagaries of climate change—erratic rainfall, prolonged droughts, and unseasonal pest outbreaks. In this climate of uncertainty, greenhouse production and protected agriculture emerge not merely as technological luxuries, but as economic imperatives.

By isolating the crop production cycle from external climatic shocks, greenhouse technology enables precision farming. Growers can control relative humidity, ambient temperature, irrigation timing, and nutrient delivery down to the milligram. 

### Key Pillars of Protected Agriculture Success
1. **Substrate Selection**: Transitioning from degraded native soils to sterile, high-aeration media such as coco-coir eliminates soil-borne nematodes and soil fungi.
2. **Precision Fertigation**: Delivering exact elemental formulations (Nitrogen, Phosphorus, Potassium, Calcium, Magnesium, and micro-nutrients) directly to the root zone via automated drip emitters.
3. **Integrated Pest Management (IPM)**: Utilizing biological controls, yellow sticky traps, and prophylactic botanical sprays before pest populations reach economic injury levels.

As African agribusinesses embrace these high-yield systems, we are moving past subsistence farming toward a robust, bankable agricultural sector capable of feeding millions with export-grade produce.`
  },
  {
    id: 'monetizing-agribusiness-beyond-farmgate',
    title: 'Monetizing Agribusiness: Moving Beyond Raw Production to Value Addition',
    category: 'Agribusiness',
    date: 'September 28, 2026',
    readTime: '8 min read',
    excerpt: 'Why selling raw farm produce keeps farmers poor, and how strategic value addition, branding, and packaging unlock exponential revenue growth.',
    author: 'Peace Adaeze',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000',
    content: `One of the greatest tragedies in African agriculture is the "farmgate dump"—where farmers harvest pristine tomatoes, peppers, or grains and sell them raw at rock-bottom prices because they lack storage or processing infrastructure.

Value addition is the bridge between agricultural labor and generational wealth. When you transform raw cassava into packaged garri or high-quality flour, when you process fresh fruits into shelf-stable purées or natural snacks, you capture the multiplier effect of agro-processing.

### Steps to Build a Profitable Value-Chain Brand
* **Identify Market Gaps**: Do not produce what you like; produce what the market is desperately crying out for.
* **Invest in Packaging**: People eat with their eyes first. Professional labeling, food-grade vacuum sealing, and transparent branding immediately command 3x higher price points.
* **Establish Traceability**: Modern consumers demand to know the origin, safety certifications, and nutritional profile of their food.`
  },
  {
    id: 'discovering-purpose-in-agripreneurship',
    title: 'Rooted & Resilient: Discovering Your Ultimate Purpose Through Agriculture',
    category: 'Purpose & Leadership',
    date: 'August 19, 2026',
    readTime: '5 min read',
    excerpt: 'Agriculture is more than dirt and seeds—it is a profound metaphor for human development, patience, intentional cultivation, and generational impact.',
    author: 'Peace Adaeze',
    image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&q=80&w=1000',
    content: `When you plant a seed in the soil, nothing happens immediately. For days or even weeks, the seed undergoes silent, unseen decomposition and root formation beneath the dark earth. To the untrained eye, nothing is happening.

Yet, this hidden season is the most critical phase of growth.

Human purpose and entrepreneurial success operate on the exact same agricultural laws. We live in an era of microwave expectations—everyone wants a harvest without enduring the planting, weeding, and patient nurturing seasons. 

As an agronomist and purpose advocate, I have learned that true fulfillment comes when you align your professional gifting with solving real human problems. When you water your mind daily with knowledge, pull out the weeds of self-doubt, and stand resilient against economic storms, your harvest is not just guaranteed—it is abundant.`
  }
];

export const BOOKS: Book[] = [
  {
    id: 'applying-the-atm-model-to-agriculture',
    title: 'Applying the ATM Model to Agriculture',
    subtitle: 'The ATM (Anytime Money) Model & Idea Generation Guide for Consistent Agribusiness Income',
    year: '2025',
    description: 'Stop relying on guesswork or seasonal luck. Learn the ATM (Anytime Money) Model and validation system used by top agripreneurs to build consistent, multi-stream agricultural income.',
    fullCopy: `Are you tired of seeing other agripreneurs make money while your farm or agribusiness struggles to grow? Most people in agriculture focus on the "ATM machine" but completely ignore the ATM model that builds consistent, long-term income.

ATM = Anytime Money Model. It is not about a machine—it is a proven business system designed to generate income consistently, not occasionally.

Whether you are just starting out or looking to scale, The ATM Model & Idea Generation is your practical blueprint to thinking like a high-performing agripreneur—helping you spot profitable opportunities across crops, livestock, and fisheries without relying on luck or guesswork.

This package consists of:
📍 A Complete Book
📍 A Validation Checklist`,
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_nhwb8unhwb8unhwb__1__f670a572.jpeg`,
    modalCoverImage: atmModelVerticalImg,
    orderUrl: 'https://selar.com/the_atm_model',
    highlights: [
      'Generate Profitable Agribusiness Ideas across crops, livestock, fisheries, and more',
      'Apply the ATM Model framework to turn ideas into multiple income streams',
      'Avoid Common Mistakes and stop wasting time on unprofitable ventures',
      'Scale Your Business Fast into a consistent, income-generating system',
      'Includes the Complete Book + Practical Validation Checklist'
    ]
  },
  {
    id: 'agricultural-content-monetization-blueprint',
    title: 'Agricultural Content Monetization Blueprint',
    subtitle: 'Turn Agricultural Knowledge and Content into Income-Producing Offers',
    year: '2025',
    description: 'Stop creating agricultural content without a commercial pathway. Learn how to transform your agronomic expertise into intellectual property, structured digital products, consulting offers, and predictable revenue.',
    fullCopy: `You already know something valuable. Whether you are a farmer, agronomist, agricultural consultant, educator, researcher, writer, coach, agribusiness owner, or policy maker, your years of hands-on agricultural experience hold real market value.

Yet too many agricultural professionals educate hundreds of people, publish insightful posts, and attract thousands of views without a clear pathway from knowledge to revenue. Creating agricultural content is not the same as monetizing agricultural expertise.

The Agricultural Content Monetization Blueprint closes that gap. Going far beyond chasing followers or posting daily and hoping someone buys, this practical guide shows you the economics of your expertise—helping you position, package, distribute, and monetize what you already know as a commercial asset.

Because your agricultural knowledge can do more than sit in your head: your experience can become a framework, your framework can become intellectual property, your intellectual property can become an offer, and your offer can become a sustainable revenue stream.`,
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_wwv1nawwv1nawwv1__1__1a7ce176.jpeg`,
    modalCoverImage: monetizationBlueprintVerticalImg,
    orderUrl: 'https://selar.com/78w4k6886e',
    highlights: [
      'Identify the high-value agricultural knowledge & expertise you can monetize',
      'Position yourself around a problem people actively pay to solve',
      'Create authority-building content instead of chasing vanity engagement',
      'Turn field experience into structured frameworks & intellectual property',
      'Package knowledge into guides, templates, courses, toolkits & workshops',
      'Connect your content to a clear commercial pathway without reinventing the wheel',
      'Build a content ecosystem supporting products, consulting & training'
    ]
  },
  {
    id: 'wealth-pathways-in-agriculture',
    title: 'Wealth Pathways in Agriculture & Agribusiness',
    subtitle: 'Discover the Untapped Wealth Pathways in Agriculture—Beyond Just Farming',
    year: '2025',
    description: 'A practical roadmap to turning agriculture into a sustainable wealth pathway—whether you own land, capital, or a farm or not. Discover 7+ high-margin opportunities across the agricultural value chain.',
    fullCopy: `Are you tired of hearing "agriculture is the backbone of the economy" without knowing how to actually profit from it? Agriculture is no longer just farming—it is one of the most profitable wealth-building industries of our time. Yet while many people talk about opportunities, very few know where the real money is, how to access it, and how to build sustainable income from it.

This practical, jargon-free roadmap shows you how to discover, enter, and profit from the agricultural value chain—whether you currently have land, capital, experience, or not. If you have ever asked, "How do I make money in agriculture without getting stuck in poverty farming?"—this book is your answer.

Get ready to see agriculture not as a single lane, but as an entire ecosystem of wealth—giving young people, career professionals, investors, and aspiring agripreneurs the clarity, strategy, and confidence to position for the next wave of agricultural wealth.`,
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_dozf0tdozf0tdozf__1__738c7a91.jpeg`,
    modalCoverImage: wealthPathwaysVerticalImg,
    orderUrl: 'https://selar.com/l7r9151169',
    highlights: [
      'The difference between farming and agribusiness—and why most farmers stay broke',
      'The 7+ wealth pathways in agriculture, from production to agritech, logistics & recycling',
      'How service providers, input suppliers, processors, consultants & creators out-earn traditional farming',
      'Practical steps and action plans to choose your ideal entry point based on skills, resources & location',
      'Real-world strategies on branding, value addition & building a sustainable wealth pathway plan'
    ]
  },
  {
    id: 'profit-accelerator-kit',
    title: 'Profit Accelerator Kit',
    subtitle: 'The Ultimate Multi-Book Bundle for Agribusiness Profitability, Pricing, Distribution & Financial Literacy',
    year: '2025',
    description: 'Building a profitable agribusiness requires more than passion and common sense—it demands knowledge, systems, and strategy. Get 4 major resources covering profit, pricing, 20 distribution channels, and financial literacy.',
    fullCopy: `Building a profitable agribusiness requires more than passion and common sense. It demands knowledge, systems, and strategy.

The Agripreneur Profit Accelerator Kit is a multi-book bundle designed to help every agripreneur move from survival to profitability through financial clarity, pricing intelligence, and strategic distribution.

It includes these 4 major resources and many more:

1. Profit: The True Harvest of Agribusiness
Every seed you plant should yield more than crops—it should yield profit. This book reveals what true profit means in agribusiness and uncovers the hidden costs that silently eat away your earnings. Learn to manage expenses, track real growth, and structure your business for sustainable returns.

2. Pricing Model: A Practical Guide to Mastering Pricing Strategy, Psychology, and Positioning
Pricing is not a random act; it’s a science and an art. This guide walks you through tested pricing frameworks, market positioning principles, and consumer psychology that ensure your prices attract buyers and protect your margins. A must-read for every agripreneur tired of selling at a loss.

3. 20 Distribution Channels for Agripreneurs
Your product’s success depends not only on what you produce, but on where and how you sell it. This book exposes twenty innovative and accessible distribution channels every agripreneur can use to increase sales, reach new customers, and boost brand visibility, both online and offline.

4. Financial Literacy Workbook for Agripreneurs
This is not just a book, it’s your personal financial growth companion. With practical exercises, templates, and money-mapping tools, you’ll learn how to budget, record, and interpret your business finances. It simplifies bookkeeping, cost analysis, and financial decision-making for daily use.

Every Agripreneur Needs This Kit… Because profit doesn’t happen by chance, it happens by understanding numbers, applying strategy, and mastering sales channels.

Whether you’re a farmer, processor, agri-marketer, agripreneur, agribusiness owner, or agri-influencer, these books equip you with everything you need to price right, protect profit, expand sales reach, and manage money intelligently.`,
    coverImage: `${import.meta.env.BASE_URL}assets/aistudio/1797194897473_e7089980.jpg`,
    modalCoverImage: profitAcceleratorVerticalImg,
    orderUrl: 'https://selar.com/74167756f7',
    highlights: [
      'Profit: The True Harvest of Agribusiness — uncover hidden costs and structure for sustainable returns',
      'Pricing Model: Mastering pricing strategy, psychology, and market positioning',
      '20 Distribution Channels for Agripreneurs — boost consumer access and increase sales online & offline',
      'Financial Literacy Workbook — practical exercises, templates, and money-mapping tools'
    ]
  }
];

export const KALONE_PRODUCTS: {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageFit?: 'cover' | 'contain';
}[] = [
  {
    id: 'kalone-pap-powder',
    name: 'Kaloné Foods Pap Powder',
    category: 'Value-Added Grains',
    description: '100% natural, preservative-free pap powder crafted from carefully selected maize—rich in energy, easy to prepare, and packaged for up to 3 months shelf life across 100g, 200g, 500g, and 1kg pouches.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_hud3qyhud3qyhud3__1__46e7653d.jpeg`
  },
  {
    id: 'kalone-organic-vegetables',
    name: 'Kaloné Greenhouse Fresh Produce',
    category: 'Fresh Vegetables',
    description: 'Pesticide-free bell peppers, vine tomatoes, and cucumbers harvested at peak ripeness from our managed greenhouses.',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kalone-agro-spices',
    name: 'Kaloné Natural Agro-Spices & Flour',
    category: 'Processed Foods',
    description: 'Pure, stone-milled plantain and cassava flour processed under strict ISO-grade hygiene standards.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800'
  }
];

export const BANK_PROGRAMMES = [
  {
    title: 'Agri-Sisters Financial Literacy Circle',
    description: 'Quarterly financial bootcamps teaching rural and urban women bookkeeping, micro-savings, and credit management.',
    reach: '650+ Women Trained'
  },
  {
    title: 'Girls in GreenTech STEM & Agriculture',
    description: 'Inspiring secondary school girls to embrace agricultural technology, hydroponics, and modern biotechnology.',
    reach: '350+ Students Reached'
  },
  {
    title: 'Agro-Processing Cooperative Hub',
    description: 'Equipping women with commercial food processing machinery and market linkages to convert raw harvest into high-value consumer goods.',
    reach: '12 Active Cooperatives'
  }
];
