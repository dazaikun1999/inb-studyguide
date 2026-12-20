import { ChapterData } from '../types/study';

export const chapter4Data: ChapterData = {
  id: 'ch4',
  theme: {
    id: 'ch4',
    tabLabel: 'IB Strategy',
    shortTitle: 'International Business Strategy',
    title: 'The Strategy of International Business',
    subtitle: 'Enterprise valuation, 2×2 global strategy matrix, and the EPRG managerial mindset framework',
    lectureRef: 'Chapter 07 · Global Strategy',
    cardBg: '#C6F1DA',
    softBg: '#E6FAEF',
    pillBg: '#D4F5E3',
    darkBg: '#1D352B',
    darkAccent: '#7BD0A2',
    accentHex: '#258758',
    barHex: '#C6F1DA',
    badgeText: '4 Concepts · 4 Tables',
  },
  sections: [
    {
      id: 'ch4-intro',
      chapterId: 'ch4',
      kicker: 'Introduction',
      title: 'What Is International Business Strategy?',
      summary:
        'Actions managers take to boost profitability and sustain profit growth across multiple markets around the world at the same time.',
      paragraphs: [
        'Welcome! Imagine you run a successful bakery in your hometown. Now, you want to open bakeries in five different countries. Can you sell the exact same bread everywhere? Or do you need to change the recipes because people in different countries like different flavors? And how do you keep your costs low while doing all of this?',
        'That is exactly what International Business Strategy is all about!',
        'Strategy refers to the actions managers take to achieve a firm’s long-term objectives. For multinational firms (companies operating in multiple countries), strategy focuses on two big goals:',
        'Firms must design smart strategies that allow them to compete effectively in multiple markets around the world at the same time. This guide will walk you through how companies balance costs, adapt to local cultures, pick the right global strategy, and how a manager’s mindset shapes the whole plan!',
      ],
      numberedList: [
        'Increasing profitability',
        'Sustaining profit growth',
      ],
      callouts: [
        {
          id: 'ch4-intro-def',
          kind: 'definition',
          title: 'Definition: Strategy',
          content:
            'Strategy refers to the actions managers take to achieve a firm’s long-term objectives — focused on increasing profitability and sustaining profit growth.',
        },
      ],
      tags: ['definitions', 'examples'],
    },
    {
      id: 'ch4-kc1',
      chapterId: 'ch4',
      kicker: 'Key Concept 1',
      title: 'How International Expansion Drives Enterprise Valuation',
      summary:
        'Enterprise valuation is driven by two main pillars: Profitability (Reduce Costs, Add Value & Raise Prices) and Profit Growth (Sell More in Existing Markets, Enter New Markets).',
      examPriority: true,
      paragraphs: [
        'Why do companies expand globally? How does it make them more valuable? Look at it through Enterprise Valuation (the total economic value of a company). Valuation is driven by two main pillars: Profitability and Profit Growth.',
      ],
      bulletGroups: [
        {
          label: 'Profitability (Money made relative to costs)',
          tone: 'positive',
          items: [
            'Reduce Costs: Make things cheaper to produce, ship, or market.',
            'Add Value and Raise Prices: Make the product so special or high-quality that customers are willing to pay more for it.',
          ],
        },
        {
          label: 'Profit Growth (Increasing total sales over time)',
          tone: 'accent',
          items: [
            'Sell More in Existing Markets: Get current customers to buy more, or steal market share from competitors in countries where you already operate.',
            'Enter New Markets: Expand into new countries to find brand-new customers.',
          ],
        },
      ],
      tables: [
        {
          id: 'ch4-table-1',
          chapterId: 'ch4',
          sectionId: 'ch4-kc1',
          title: 'Table 1: Drivers of Enterprise Valuation',
          headers: ['Main Pillar', 'Sub-Driver', 'Simple Explanation', 'Real-World Example'],
          rows: [
            [
              'Profitability',
              'Reduce Costs',
              'Lower unit production and operational costs.',
              'IKEA designs flat-pack furniture so it can be shipped cheaply in compact boxes worldwide, reducing transport and storage costs.',
            ],
            [
              'Profitability',
              'Add Value & Raise Prices',
              'Differentiate the product so customers pay a premium price.',
              'Apple adds unique iOS features and sleek design to iPhones, allowing them to charge much higher prices than generic smartphones.',
            ],
            [
              'Profit Growth',
              'Sell More in Existing Markets',
              'Increase sales volume in countries where you already operate.',
              'McDonald’s introducing breakfast menus and delivery apps in existing markets to get customers to spend more.',
            ],
            [
              'Profit Growth',
              'Enter New Markets',
              'Expand operations into new countries.',
              'Netflix launching its streaming service in over 190 countries to capture millions of new subscribers globally.',
            ],
          ],
        },
      ],
      tags: ['definitions', 'tables', 'examples'],
    },
    {
      id: 'ch4-kc2',
      chapterId: 'ch4',
      kicker: 'Key Concept 2',
      title: 'The Two Competitive Pressures in Global Markets',
      summary:
        'The global tug-of-war between Pressure for Cost Reduction and Pressure for Local Responsiveness.',
      examPriority: true,
      paragraphs: [
        'When a company goes global, it faces a tug-of-war between two major forces. Managers have to balance these two pressures when designing their strategy.',
      ],
      bulletGroups: [
        {
          label: '1. Pressure for Cost Reduction — When is it strongest?',
          tone: 'neutral',
          items: [
            'When products are commoditized (they are basic, standard items where one brand isn’t much different from another, like paperclips or basic memory chips).',
            'When consumers are price sensitive (they care mostly about getting the lowest price).',
            'When competitors offer similar low-cost alternatives.',
          ],
        },
        {
          label: '1. Pressure for Cost Reduction — How do firms respond?',
          tone: 'positive',
          items: [
            'Standardizing products globally (making one version for everyone).',
            'Concentrating production in efficient locations (building big factories in countries with cheaper labor or resources).',
            'Achieving economies of scale (making huge volumes to lower the cost per unit).',
            'Examples: Apple, IKEA, Uniqlo. Uniqlo makes basic, high-quality clothing items (like HeatTech shirts) in massive quantities with minimal changes across countries to keep prices low.',
          ],
        },
        {
          label: '2. Pressure for Local Responsiveness — Where do pressures come from?',
          tone: 'neutral',
          items: [
            'Differences in consumer tastes and preferences (e.g., spicy vs. mild food).',
            'Differences in traditional practices and infrastructure (e.g., how people shop or use technology).',
            'Differences in distribution channels (e.g., big supermarkets vs. small local shops).',
            'Host government regulations (e.g., local safety laws, environmental rules, or labeling requirements).',
          ],
        },
        {
          label: '2. Pressure for Local Responsiveness — How do firms respond?',
          tone: 'accent',
          items: [
            'Adapting products, marketing strategies, and operations.',
            'Examples: McDonald’s offers local menus (like the McAloo Tikki in India or Rice Burgers in Asia); Netflix creates regional content (like Korean dramas or Bollywood movies) to appeal to local viewers.',
          ],
        },
      ],
      tables: [
        {
          id: 'ch4-table-2',
          chapterId: 'ch4',
          sectionId: 'ch4-kc2',
          title: 'Table 2: Cost Reduction vs. Local Responsiveness',
          headers: ['Feature', 'Pressure for Cost Reduction', 'Pressure for Local Responsiveness'],
          rows: [
            ['Main Goal', 'Lower unit production costs', 'Fit local culture, tastes, and laws'],
            [
              'Key Triggers',
              'Commoditized products, price-sensitive buyers, low-cost rivals',
              'Unique tastes, local infrastructure, distribution differences, government rules',
            ],
            [
              'Firm Response',
              'Global standardization, centralized production, economies of scale',
              'Adapting products, marketing, and local operations',
            ],
            ['Examples', 'Apple, IKEA, Uniqlo', 'McDonald’s local menus, Netflix regional content'],
          ],
        },
      ],
      tags: ['tables', 'examples'],
    },
    {
      id: 'ch4-kc3',
      chapterId: 'ch4',
      kicker: 'Key Concept 3',
      title: 'Choosing a Global Strategy (The 2×2 Matrix)',
      summary:
        'Four distinct global strategies determined by High vs. Low Cost Reduction and Local Responsiveness pressures.',
      examPriority: true,
      isBangladeshRelated: true,
      paragraphs: [
        'How does a company choose between different strategies? It depends on how High or Low the pressures are for Cost Reductions and Local Responsiveness. This creates four distinct strategic options!',
      ],
      tables: [
        {
          id: 'ch4-table-3',
          chapterId: 'ch4',
          sectionId: 'ch4-kc3',
          title: 'Table 3: The 2×2 Strategy Matrix Summary',
          isMandatoryExam: true,
          headers: ['', 'Low Local Responsiveness', 'High Local Responsiveness'],
          rows: [
            ['High Cost Reduction', 'Global Standardization Strategy', 'Transnational Strategy'],
            ['Low Cost Reduction', 'International Strategy', 'Localization Strategy'],
          ],
        },
      ],
      bulletGroups: [
        {
          label: '1. International Strategy (Low Cost Pressure + Low Local Pressure)',
          tone: 'neutral',
          items: [
            'What it is: The company takes products developed in its home market and sells them abroad with minimal adaptation. Knowledge and decisions flow primarily from headquarters (HQ).',
            'When to use it: When cost pressures are low and local responsiveness pressures are also low (meaning foreign customers want the exact same thing as home customers).',
            'Examples — Miniso: The lifestyle brand sells similar cute stationery and household items globally with little change.',
            'Examples — The Body Shop: Sells its standard range of ethical, natural beauty products across the world without drastically changing formulas per country.',
          ],
        },
        {
          label: '2. Localization Strategy (Low Cost Pressure + High Local Pressure)',
          tone: 'accent',
          items: [
            'What it is: Focusing heavily on adapting products and operations to match local markets.',
            'Benefits: Strong customer acceptance and great cultural alignment.',
            'Drawback: Higher operational costs (because making different versions for every country is expensive!).',
            'Examples — McDonald’s: Creates unique regional items like the McSpicy Paneer in India.',
            'Examples — Starbucks & Domino’s: Adapt their menus and toppings to local tastes.',
            'Examples — Gloria Jean’s Coffee in Bangladesh: Adapts its food and beverage offerings to suit Bangladeshi preferences.',
          ],
        },
        {
          label: '3. Global Standardization Strategy (High Cost Pressure + Low Local Pressure)',
          tone: 'positive',
          items: [
            'What it is: Aiming for global cost leadership. The company uses highly standardized products, centralized production, and economies of scale to crush costs.',
            'When to use it: When customers everywhere want the same basic product and price is the main battleground.',
            'Examples — Apple iPhones: Sold with the same core design and iOS globally.',
            'Examples — Google services & Facebook platform: Delivered as standardized digital platforms across the world.',
          ],
        },
        {
          label: '4. Transnational Strategy (High Cost Pressure + High Local Pressure)',
          tone: 'neutral',
          items: [
            'What it is: The ultimate balancing act! It attempts to combine global efficiency (low costs) with local responsiveness (local adaptation) at the same time.',
            'Characteristics: Global coordination, sharing knowledge across subsidiaries (branches in different countries), and simultaneous cost efficiency + local adaptation.',
            'Examples — Samsung: Produces standardized core components (chips, screens) globally to keep costs low, while adapting marketing and slightly tweaking phone models for local markets.',
            'Examples — Netflix: Uses a global tech platform (cost efficiency) while producing local-language shows in different countries (local responsiveness).',
            'Examples — Caterpillar: Standardizes core engine parts globally but adapts heavy machinery attachments for local construction environments.',
          ],
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch4-kc4',
      chapterId: 'ch4',
      kicker: 'Key Concept 4',
      title: 'The EPRG Framework (Managerial Mindsets)',
      summary:
        'Developed by Perlmutter, Wind, and Douglas — four managerial attitudes shaping strategy: Ethnocentric, Polycentric, Regiocentric, and Geocentric.',
      examPriority: true,
      isBangladeshRelated: true,
      paragraphs: [
        'Even if a company knows the 2×2 matrix, its strategy is heavily influenced by how its managers think about the world. The EPRG Framework (developed by Perlmutter, Wind, and Douglas) explains managerial attitudes and orientations toward international markets.',
        'There are four mindsets: Ethnocentric, Polycentric, Regiocentric, and Geocentric.',
      ],
      tables: [
        {
          id: 'ch4-table-4',
          chapterId: 'ch4',
          sectionId: 'ch4-kc4',
          title: 'Table 4: The EPRG Framework Overview',
          isMandatoryExam: true,
          headers: ['Orientation', 'Core Belief / Mindset', 'Decision-Making & Adaptation', 'Examples'],
          rows: [
            ['Ethnocentric', '"Our home country knows best!"', 'Centralized at HQ, limited adaptation abroad', 'Harley-Davidson, PRAN, Herfy'],
            ['Polycentric', '"Every country is unique!"', 'Local subsidiaries decide, high local adaptation', 'McDonald’s, KFC, Nestlé, L’Oréal'],
            ['Regiocentric', '"Group similar regions together!"', 'Regional coordination across neighboring countries', 'Unilever, Toyota, Netflix Regional'],
            ['Geocentric', '"The whole world is one market!"', 'Global integration, best practices shared everywhere', 'Coca-Cola, Google, Tesla, Airbnb, Uber'],
          ],
        },
      ],
      bulletGroups: [
        {
          label: '1. Ethnocentric Orientation',
          tone: 'neutral',
          items: [
            'Mindset: Home country practices dominate international operations. Managers believe what worked at home will work everywhere else.',
            'Characteristics: Centralized decision-making at headquarters, limited product adaptation, knowledge flows one-way from HQ to foreign branches.',
            'Harley-Davidson (USA): Focuses on the pure American brand identity and riding culture globally without much localization.',
            'PRAN (Bangladesh): Sells the same food and beverage products across 145 countries with little modification.',
            'Herfy (Saudi Arabia): Operates with its home-country menu and branding in foreign markets like Bangladesh, Kuwait, Bahrain, and the UAE.',
          ],
        },
        {
          label: '2. Polycentric Orientation',
          tone: 'accent',
          items: [
            'Mindset: Each foreign market is unique and must be treated differently. Managers believe in the uniqueness of every market.',
            'Characteristics: Local subsidiaries make their own decisions; products and marketing are heavily adapted to local markets.',
            'McDonald’s: Offers unique menus like McSpicy Paneer (India) and Bulgogi Burger (South Korea).',
            'KFC: Adapts spices and side dishes to local tastes in Africa, China, and the Middle East.',
            'Nestlé: Each country operates with different product lines and recipes (e.g., Nestlé India’s massive focus on Maggi noodles).',
            'L’Oréal: Customizes product formulations based on skin tones and climate per country (e.g., different formulas for India vs. France).',
          ],
        },
        {
          label: '3. Regiocentric Orientation',
          tone: 'positive',
          items: [
            'Mindset: The firm organizes its strategy by geographic region. It recognizes economic, cultural, or political similarities among neighboring countries in a region.',
            'Characteristics: Regional coordination; shared strategies across neighboring countries in that region.',
            'Unilever: Uses regional product strategies (the slide image shows how Unilever sells familiar brands like Sunsilk, Clear, Lux, Dove, Lifebuoy, Pepsodent, Closeup, Taaza tea, and Surf Excel across South Asian/regional markets with regional packaging and sizing).',
            'Toyota: Develops regional car models that fit a specific continent’s preferences and road conditions.',
            'Netflix Regional Model: Curates content strategies tailored to regions like Latin America or Southeast Asia.',
          ],
        },
        {
          label: '4. Geocentric Orientation',
          tone: 'neutral',
          items: [
            'Mindset: The firm views the entire world as a single integrated market. The main idea is to target “global consumers” who have similar tastes and to borrow from every country what is best.',
            'Characteristics: Global integration of operations, best practices shared globally, flexible adaptation where necessary.',
            'Coca-Cola: Operates as a globally integrated brand while tweaking packaging or minor flavors where needed.',
            'Google: Integrates global engineering talent and services worldwide.',
            'Tesla: Designs electric cars and software for a unified global market.',
            'Airbnb & Uber: Operate on a seamless global platform connecting users across borders.',
          ],
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch4-summary',
      chapterId: 'ch4',
      kicker: 'Summary / Takeaway',
      title: 'The Big Picture',
      summary: 'Four-point synthesis linking enterprise valuation, competitive pressures, the 2×2 strategy matrix, and EPRG mindsets.',
      numberedList: [
        'Goal of Strategy: Multinational firms design strategies to boost profitability (by reducing costs or adding value/raising prices) and profit growth (by selling more in existing markets or entering new ones) to maximize enterprise valuation.',
        'Two Pressures: Firms must constantly balance the Pressure for Cost Reduction (pushing them to standardize and scale up) against the Pressure for Local Responsiveness (pushing them to adapt to local tastes, laws, and infrastructure).',
        'Four Strategies (2×2 Matrix): International (Low cost / Low local → Home-grown products sold abroad with minimal change, e.g., Miniso); Localization (Low cost / High local → Heavy adaptation to local markets, higher costs, e.g., McDonald’s); Global Standardization (High cost / Low local → Standardized products, centralized production, global cost leadership, e.g., Apple iPhones); Transnational (High cost / High local → Simultaneous global efficiency and local adaptation, e.g., Samsung, Netflix).',
        'EPRG Mindsets: Managerial attitudes shape how these strategies are executed — Ethnocentric (Home-country rules everything: PRAN, Harley-Davidson); Polycentric (Every country is unique: KFC, L’Oréal); Regiocentric (Regional coordination: Unilever, Toyota); Geocentric (World as one integrated market: Google, Coca-Cola).',
      ],
      callouts: [
        {
          id: 'ch4-final-tip',
          kind: 'exam-tip',
          title: 'Final Exam Reminder',
          content:
            'Master these concepts, link them to the examples, and you will ace your international business exams! Good luck!',
        },
      ],
      tags: ['definitions', 'examples'],
    },
  ],
  flashcards: [
    {
      id: 'ch4-fc1',
      chapterId: 'ch4',
      category: 'Valuation',
      front: 'Name the 2 main pillars and 4 sub-drivers of Enterprise Valuation.',
      back: 'Profitability: (1) Reduce Costs [IKEA], (2) Add Value & Raise Prices [Apple].\nProfit Growth: (3) Sell More in Existing Markets [McDonald’s], (4) Enter New Markets [Netflix in 190+ countries].',
    },
    {
      id: 'ch4-fc2',
      chapterId: 'ch4',
      category: 'Pressures',
      front: 'List the 4 sources of Pressure for Local Responsiveness.',
      back: '1. Consumer tastes & preferences (spicy vs. mild food)\n2. Traditional practices & infrastructure\n3. Distribution channels\n4. Host government regulations (safety, environment, labeling).',
    },
    {
      id: 'ch4-fc3',
      chapterId: 'ch4',
      category: '2×2 Matrix',
      front: 'Map the 4 Global Strategies to High/Low Cost Reduction & Local Responsiveness.',
      back: 'Low Cost + Low Local = International (Miniso, The Body Shop)\nLow Cost + High Local = Localization (McDonald’s, Starbucks, Domino’s, Gloria Jean’s BD)\nHigh Cost + Low Local = Global Standardization (Apple iPhones, Google, Facebook)\nHigh Cost + High Local = Transnational (Samsung, Netflix, Caterpillar).',
    },
    {
      id: 'ch4-fc4',
      chapterId: 'ch4',
      category: 'EPRG',
      front: 'Who developed the EPRG Framework and what are its 4 orientations?',
      back: 'Developed by Perlmutter, Wind, and Douglas.\nE: Ethnocentric ("Our home country knows best!")\nP: Polycentric ("Every country is unique!")\nR: Regiocentric ("Group similar regions together!")\nG: Geocentric ("The whole world is one market!")',
    },
    {
      id: 'ch4-fc5',
      chapterId: 'ch4',
      category: 'Bangladesh & Regional',
      front: 'Name PRAN’s reach and Herfy’s foreign markets (Ethnocentric examples).',
      back: 'PRAN (Bangladesh): Same food & beverage products across 145 countries with little modification.\nHerfy (Saudi Arabia): Home-country menu & branding in Bangladesh, Kuwait, Bahrain, and the UAE.',
    },
    {
      id: 'ch4-fc6',
      chapterId: 'ch4',
      category: 'Regiocentric',
      front: 'Name all 9 South Asian Unilever brands shown in the lecture slide.',
      back: 'Sunsilk, Clear, Lux, Dove, Lifebuoy, Pepsodent, Closeup, Taaza tea, and Surf Excel.',
    },
  ],
  quiz: [
    {
      id: 'ch4-q1',
      chapterId: 'ch4',
      question: 'Which strategy fits High Pressure for Cost Reduction AND High Pressure for Local Responsiveness?',
      options: [
        'International Strategy',
        'Localization Strategy',
        'Global Standardization Strategy',
        'Transnational Strategy',
      ],
      correctIndex: 3,
      explanation:
        'Transnational Strategy combines global efficiency (low cost) with local responsiveness simultaneously — e.g., Samsung, Netflix, and Caterpillar.',
    },
    {
      id: 'ch4-q2',
      chapterId: 'ch4',
      question: 'Who developed the EPRG Framework?',
      options: [
        'Porter, Hofstede, and Bartlett',
        'Perlmutter, Wind, and Douglas',
        'Ricardo, Smith, and Vernon',
        'Dunning, Rugman, and Hill',
      ],
      correctIndex: 1,
      explanation:
        'The EPRG Framework (Ethnocentric, Polycentric, Regiocentric, Geocentric) was developed by Perlmutter, Wind, and Douglas.',
    },
    {
      id: 'ch4-q3',
      chapterId: 'ch4',
      question: 'How many countries does PRAN (Bangladesh) sell its food and beverage products in with little modification?',
      options: ['40 countries', '95 countries', '145 countries', '190 countries'],
      correctIndex: 2,
      explanation:
        'PRAN (Bangladesh) is an Ethnocentric example selling the same products across 145 countries with little modification. (Walton is 40+ countries; Netflix is 190+ countries.)',
    },
    {
      id: 'ch4-q4',
      chapterId: 'ch4',
      question: 'Which of the following is NOT one of the four sub-drivers of Enterprise Valuation in Table 1?',
      options: [
        'Reduce Costs',
        'Add Value & Raise Prices',
        'Sell More in Existing Markets',
        'Eliminate Trade Barriers',
      ],
      correctIndex: 3,
      explanation:
        'Enterprise valuation is driven by Profitability (Reduce Costs, Add Value & Raise Prices) and Profit Growth (Sell More in Existing Markets, Enter New Markets).',
    },
    {
      id: 'ch4-q5',
      chapterId: 'ch4',
      question: 'Which managerial orientation does Unilever’s South Asian brand portfolio (Sunsilk, Clear, Lux, Dove, Lifebuoy, Pepsodent, Closeup, Taaza tea, Surf Excel) exemplify?',
      options: ['Ethnocentric', 'Polycentric', 'Regiocentric', 'Geocentric'],
      correctIndex: 2,
      explanation:
        'Unilever is the lecture’s Regiocentric example, using regional packaging, sizing, and strategies across South Asian markets.',
    },
  ],
};
