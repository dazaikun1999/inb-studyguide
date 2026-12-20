import { ChapterData } from '../types/study';

export const chapter1Data: ChapterData = {
  id: 'ch1',
  theme: {
    id: 'ch1',
    tabLabel: 'Market Entry',
    shortTitle: 'Market Entry Strategies',
    title: 'International Market Entry Strategies',
    subtitle: 'Which markets, when to enter, and the 5 core entry modes with trade-offs',
    lectureRef: 'Chapter 08 · Entry Modes',
    cardBg: '#F7C6C7',
    softBg: '#FDECEC',
    pillBg: '#F9D8D9',
    darkBg: '#3A2327',
    darkAccent: '#E29094',
    accentHex: '#C95A60',
    barHex: '#F7C6C7',
    badgeText: '9 Concepts · 7 Tables',
  },
  sections: [
    {
      id: 'ch1-intro',
      chapterId: 'ch1',
      kicker: 'Introduction',
      title: 'How Should a Firm Enter a Foreign Market?',
      summary:
        'Overview of international market entry strategies and the three big expansion decisions determining investment, control, and risk.',
      isBangladeshRelated: true,
      paragraphs: [
        'When a company decides to grow beyond its home country, it faces one of the most important strategic questions in international business: how should we enter a foreign market? This topic is about international market entry strategies — the different ways firms can sell, partner, invest, or build operations in another country.',
        'The lecture explains that international expansion involves three big decisions:',
        'The entry mode is especially important because it determines how much investment, control, and risk the firm takes on. A firm can choose a low-risk route like exporting, or a high-control route like a wholly owned subsidiary. Each choice has trade-offs.',
        'Why is this important? Because choosing the wrong entry mode can be expensive. A firm that wants tight quality control may suffer if it licenses its brand too loosely. A small firm with limited money may fail if it tries to build a wholly owned factory too early. So managers must match the entry mode to their resources, strategy, and market conditions.',
      ],
      numberedList: [
        'Which markets to enter',
        'When to enter',
        'How to enter — the entry mode',
      ],
      callouts: [
        {
          id: 'ch1-intro-bd',
          kind: 'bangladesh',
          title: 'Bangladesh Example: Entering a Foreign Market',
          content:
            'Imagine a company wants to sell in Bangladesh. It could export products from its home factory, license its brand to a local firm, form a joint venture with a Bangladeshi partner, or build its own factory. Each option gives different levels of control and risk.',
        },
      ],
      tags: ['examples', 'bangladesh'],
    },
    {
      id: 'ch1-kc1',
      chapterId: 'ch1',
      kicker: 'Key Concept 1',
      title: 'The Three International Expansion Decisions',
      summary:
        'Firms expanding internationally must decide which markets to enter, when to enter, and how to enter (the entry mode).',
      examPriority: true,
      bulletGroups: [
        {
          label: 'The Three Expansion Decisions',
          tone: 'neutral',
          items: [
            'Which markets to enter — Which countries offer good demand, low risk, and strategic fit?',
            'When to enter — Should the firm enter early, before competitors, or wait until the market is more stable?',
            'How to enter — Which entry mode should be used?',
          ],
        },
      ],
      paragraphs: [
        'The lecture emphasizes that entry mode determines investment, control, and risk.',
      ],
      callouts: [
        {
          id: 'ch1-kc1-ex',
          kind: 'example',
          title: 'Example: Starbucks Entering India',
          content:
            'Starbucks entering India needed to decide which market (India), when (as the market opened up), and how (through a joint venture with Tata). The "how" decision shaped everything: shared ownership, local knowledge, and shared risk.',
        },
        {
          id: 'ch1-kc1-def',
          kind: 'definition',
          title: 'Definition: Entry Mode',
          content:
            'Entry mode = the method a firm uses to enter and operate in a foreign market.',
        },
      ],
      tags: ['definitions', 'examples'],
    },
    {
      id: 'ch1-kc2',
      chapterId: 'ch1',
      kicker: 'Key Concept 2',
      title: 'The Five Main Entry Modes',
      summary:
        'Comparing Exporting, Licensing, Franchising, Joint Ventures, and Wholly Owned Subsidiaries by control, investment, and risk.',
      examPriority: true,
      paragraphs: [
        'Firms typically choose among five main entry modes:',
        'Each mode involves different levels of control, cost, and risk.',
      ],
      numberedList: [
        'Exporting',
        'Licensing',
        'Franchising',
        'Joint Ventures',
        'Wholly Owned Subsidiaries',
      ],
      tables: [
        {
          id: 'ch1-table-1',
          chapterId: 'ch1',
          sectionId: 'ch1-kc2',
          title: 'Table 1: Entry Modes, Control, Investment, and Risk',
          isMandatoryExam: true,
          headers: ['Entry Mode', 'Control', 'Investment', 'Risk', 'Simple Meaning'],
          rows: [
            ['Exporting', 'Low', 'Low', 'Low', 'Make at home, sell abroad'],
            ['Licensing / Franchising', 'Moderate', 'Low–Moderate', 'Moderate', 'Let someone else use your brand/IP'],
            ['Joint Venture', 'Shared', 'Moderate–High', 'Shared', 'Own a new business with a partner'],
            ['Wholly Owned Subsidiary', 'High', 'High', 'High', 'Own 100% of foreign operations'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc2-ex',
          kind: 'example',
          title: 'Matching Firms to Entry Modes',
          content:
            'A small clothing firm may start by exporting to avoid building a factory abroad. A global restaurant chain may use franchising to expand quickly. A car company may form a joint venture with a local partner. A tech giant may buy a foreign company as a wholly owned subsidiary.',
        },
      ],
      tags: ['tables', 'examples'],
    },
    {
      id: 'ch1-kc3',
      chapterId: 'ch1',
      kicker: 'Key Concept 3',
      title: 'Entry Mode Decision Framework',
      summary:
        'Five key factors that determine which entry mode best balances speed of expansion with control over operations.',
      paragraphs: [
        'Entry mode selection depends on several factors:',
        'Managers must balance speed of expansion with control over operations.',
      ],
      bulletGroups: [
        {
          label: 'Key Selection Factors',
          tone: 'neutral',
          items: [
            'Transportation costs',
            'Trade barriers',
            'Political and economic risk',
            'Firm resources and capabilities',
            'Strategic importance of the market',
          ],
        },
      ],
      tables: [
        {
          id: 'ch1-table-2',
          chapterId: 'ch1',
          sectionId: 'ch1-kc3',
          title: 'Table 2: Decision Factors and Examples',
          headers: ['Factor', 'What It Means', 'Example'],
          rows: [
            [
              'Transportation costs',
              'High shipping costs make exporting expensive',
              'Exporting bulky cement or bricks is costly, so local production may be better',
            ],
            [
              'Trade barriers',
              'Tariffs or rules make imports expensive',
              'High tariffs may push a firm to license, franchise, or build locally',
            ],
            [
              'Political/economic risk',
              'Unstable countries are riskier',
              'A firm may export to a risky market instead of buying a factory there',
            ],
            [
              'Firm resources',
              'Does the firm have money, people, and knowledge?',
              'A small firm may license; a large firm may build a subsidiary',
            ],
            [
              'Strategic importance',
              'How important is the market for long-term strategy?',
              'A core market may justify a joint venture or wholly owned subsidiary',
            ],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc3-ex',
          kind: 'example',
          title: 'Strategic Importance Trade-Off',
          content:
            'If a market is very important strategically, a firm may accept higher investment to keep control. If the market is small or risky, exporting or licensing may be smarter.',
        },
      ],
      tags: ['tables', 'examples'],
    },
    {
      id: 'ch1-kc4',
      chapterId: 'ch1',
      kicker: 'Key Concept 4',
      title: 'Exporting (Direct vs Indirect)',
      summary:
        'Producing goods in the home country and selling them in foreign markets to achieve economies of scale with low financial risk.',
      isBangladeshRelated: true,
      paragraphs: [
        'Exporting means producing goods in the home country and selling them in foreign markets.',
      ],
      bulletGroups: [
        {
          label: 'Advantages of Exporting',
          tone: 'positive',
          items: [
            'Avoids the cost of establishing foreign production',
            'Allows firms to achieve economies of scale',
            'Relatively low financial risk',
          ],
        },
        {
          label: 'Disadvantages of Exporting',
          tone: 'negative',
          items: [
            'High transportation costs',
            'Tariffs and trade barriers',
            'Limited control over marketing and distribution',
          ],
        },
      ],
      tables: [
        {
          id: 'ch1-table-export',
          chapterId: 'ch1',
          sectionId: 'ch1-kc4',
          title: 'Direct vs Indirect Exporting',
          headers: ['Type', 'How It Works', 'Benefits', 'Example'],
          rows: [
            [
              'Direct Exporting',
              'Firm sells directly to foreign customers or distributors',
              'Greater control over pricing and branding; closer relationship with buyers',
              'Tesla exporting vehicles directly to Europe',
            ],
            [
              'Indirect Exporting',
              'Firm uses intermediaries such as export agents',
              'Lower marketing costs; less need for international market knowledge',
              'A small local firm uses an export agent to sell abroad',
            ],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc4-def',
          kind: 'definition',
          title: 'Definition: Economies of Scale',
          content: 'Economies of scale = producing more reduces the cost per unit.',
        },
        {
          id: 'ch1-kc4-ex1',
          kind: 'example',
          title: 'Example: Tesla Exporting to Europe',
          content:
            'Tesla exporting vehicles directly to Europe is an example from the lecture. Tesla makes cars at home and sells them abroad. This avoids building a foreign factory immediately, but it also means shipping costs, tariffs, and less control over local distribution.',
        },
        {
          id: 'ch1-kc4-bd',
          kind: 'bangladesh',
          title: 'Bangladesh Example: Small Garment Maker vs. Tesla',
          content:
            'A small Bangladeshi garment maker may use an export agent because it lacks international sales staff. A large brand like Tesla may export directly because it wants control over pricing and brand image.',
        },
      ],
      tags: ['definitions', 'tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch1-kc5',
      chapterId: 'ch1',
      kicker: 'Key Concept 5',
      title: 'Licensing',
      summary:
        'Granting rights to intellectual property (brand names, patents, technology, trademarks) in exchange for royalty payments.',
      paragraphs: [
        'Licensing allows a firm to grant rights to its intellectual property to another company. The licensee pays royalties for using:',
      ],
      bulletGroups: [
        {
          label: 'Four Intellectual Property Types Licensed',
          tone: 'accent',
          items: ['Brand names', 'Patents', 'Technology', 'Trademarks'],
        },
        {
          label: 'Advantages of Licensing',
          tone: 'positive',
          items: [
            'Low investment',
            'Avoids trade barriers',
            'Rapid international expansion',
          ],
        },
        {
          label: 'Disadvantages of Licensing',
          tone: 'negative',
          items: [
            'Loss of control over quality',
            'Risk of intellectual property leakage',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc5-ex',
          kind: 'example',
          title: 'Example: Disney Licensing Characters',
          content:
            'Disney licensing characters worldwide is a classic example. Disney allows other companies to use its characters on products, and those companies pay royalties. Disney expands quickly without building factories, but it must protect its brand and intellectual property.',
        },
        {
          id: 'ch1-kc5-def',
          kind: 'definition',
          title: 'Definition: Royalty',
          content:
            'Royalty = a payment made to the owner of intellectual property for the right to use it.',
        },
      ],
      tags: ['definitions', 'examples'],
    },
    {
      id: 'ch1-kc6',
      chapterId: 'ch1',
      kicker: 'Key Concept 6',
      title: 'Franchising',
      summary:
        'A specialized form of licensing requiring strict adherence to the franchisor’s brand and business model.',
      isBangladeshRelated: true,
      paragraphs: [
        'Franchising is a specialized form of licensing. The franchisor not only sells intangible property to the franchisee, but also insists that the franchisee follow strict rules about how to do business.',
        'The franchisee operates using the franchisor’s brand and business model.',
      ],
      bulletGroups: [
        {
          label: 'Advantages of Franchising',
          tone: 'positive',
          items: ['Fast expansion', 'Lower financial risk'],
        },
        {
          label: 'Disadvantages of Franchising',
          tone: 'negative',
          items: ['Difficult quality control'],
        },
      ],
      tables: [
        {
          id: 'ch1-table-3',
          chapterId: 'ch1',
          sectionId: 'ch1-kc6',
          title: 'Table 3: Licensing vs Franchising',
          isMandatoryExam: true,
          headers: ['Feature', 'Licensing', 'Franchising'],
          rows: [
            ['What is given?', 'Rights to IP, brand, patent, technology', 'Right to use brand and business model'],
            ['Control', 'Lower', 'Stricter rules'],
            ['Example', 'Disney licensing characters', 'McDonald’s, KFC, Starbucks'],
            ['Risk', 'IP leakage', 'Quality control problems'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc6-bd',
          kind: 'bangladesh',
          title: 'Bangladesh & Global Examples: Café Amazon, McDonald’s, KFC, Starbucks',
          content:
            'McDonald’s, KFC, and Starbucks use franchising. Café Amazon in Bangladesh operates through a master franchise agreement and strategic partnership between Bangladesh’s Bashundhara Group and Thailand-based PTT Oil and Retail Business Public Company Limited (PTT OR).',
        },
        {
          id: 'ch1-kc6-ex',
          kind: 'example',
          title: 'Example: McDonald’s Food Safety Rules',
          content:
            'If a franchisee of McDonald’s does not follow food safety rules, customers may blame McDonald’s. That is why franchising requires strict control.',
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch1-kc7',
      chapterId: 'ch1',
      kicker: 'Key Concept 7',
      title: 'Joint Ventures',
      summary:
        'When two or more firms jointly own a new company — sharing ownership, local knowledge, and investment risk.',
      examPriority: true,
      isBangladeshRelated: true,
      paragraphs: [
        'A joint venture happens when two or more firms jointly own a new company.',
      ],
      bulletGroups: [
        {
          label: 'Advantages of Joint Ventures',
          tone: 'positive',
          items: ['Local market knowledge', 'Shared investment risk'],
        },
        {
          label: 'Disadvantages of Joint Ventures',
          tone: 'negative',
          items: ['Potential partner conflicts'],
        },
        {
          label: 'Examples from the Lecture',
          tone: 'accent',
          items: [
            'Starbucks–Tata partnership in India',
            'Samsung with Fair Electronics in Bangladesh',
            'Hero–Honda',
            'Maruti–Suzuki',
            'Grameen UNIQLO Café',
          ],
        },
      ],
      tables: [
        {
          id: 'ch1-table-4',
          chapterId: 'ch1',
          sectionId: 'ch1-kc7',
          title: 'Table 4: Joint Venture Examples',
          headers: ['Example', 'Why It Is a Joint Venture / Shared Ownership'],
          rows: [
            ['Starbucks–Tata', 'Starbucks entered India with Tata, gaining local knowledge and shared risk'],
            ['Samsung–Fair Electronics', 'Samsung works with a Bangladeshi partner'],
            ['Hero–Honda', 'Two firms jointly operate'],
            ['Maruti–Suzuki', 'Shared ownership in India'],
            ['Grameen UNIQLO Café', 'Partnership between organizations'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc7-bd',
          kind: 'bangladesh',
          title: 'Deep Dive: Unilever Bangladesh (Established 1964)',
          content:
            'The lecture image shows that Unilever Bangladesh was established in 1964. The Bangladesh government holds 39.25% stakes, while Unilever owns the remaining 60.75% share. It operates in hygiene, beauty, homecare, and food and beverages. The image also shows market shares: 53% of fast-moving consumer goods where it operates (Tk8,000 crore) and 21% of the total market in Bangladesh. During COVID-19, sales of liquid hand wash grew at 30%, soaps and detergents saw double-digit growth, tea sales rose, and beauty product sales went down. This is a useful example of shared ownership with a local partner, giving local knowledge and shared risk.',
          bullets: [
            'Established: 1964',
            'Ownership: 39.25% Bangladesh Government · 60.75% Unilever',
            'Categories: Hygiene, beauty, homecare, food and beverages',
            'Market Shares: 53% of FMCG segments where it operates (Tk8,000 crore) · 21% of total market in Bangladesh',
            'COVID-19 Shifts: Liquid hand wash +30% · Soaps & detergents double-digit growth · Tea sales rose · Beauty product sales went down',
          ],
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch1-kc8',
      chapterId: 'ch1',
      kicker: 'Key Concept 8',
      title: 'Wholly Owned Subsidiaries',
      summary:
        'Owning 100% of foreign operations via Greenfield investment or Acquisition — full control paired with high cost and risk.',
      examPriority: true,
      isBangladeshRelated: true,
      paragraphs: [
        'A wholly owned subsidiary means the firm owns 100% of foreign operations. This can happen through:',
        'The firm can invest and establish operations in the new country for:',
      ],
      bulletGroups: [
        {
          label: 'Two Paths to 100% Ownership',
          tone: 'accent',
          items: [
            'Greenfield investment — building new operations from scratch',
            'Acquisition — buying an existing company',
          ],
        },
        {
          label: 'Advantages',
          tone: 'positive',
          items: ['Full control'],
        },
        {
          label: 'Disadvantages',
          tone: 'negative',
          items: ['High cost and risk'],
        },
        {
          label: 'Examples from the Lecture',
          tone: 'neutral',
          items: [
            'Walton in more than 40 countries',
            'Banglalink Digital Communications Ltd, fully owned by Global Telecom Holding (Netherlands)',
            'Marvel Entertainment, 100% owned by The Walt Disney Company',
            'Facebook acquiring Instagram (2012) and WhatsApp (2014)',
            'Microsoft’s acquisition of LinkedIn in 2016',
          ],
        },
      ],
      numberedList: [
        'Local sales only',
        'Local assembly and sales',
        'Local production and sales',
        'Local production, sales, and export',
      ],
      tables: [
        {
          id: 'ch1-table-5',
          chapterId: 'ch1',
          sectionId: 'ch1-kc8',
          title: 'Table 5: Wholly Owned Subsidiary Examples',
          headers: ['Example', 'Type', 'Meaning'],
          rows: [
            ['Facebook → Instagram / WhatsApp', 'Acquisition', 'Facebook bought existing companies'],
            ['Microsoft → LinkedIn', 'Acquisition', 'Microsoft bought LinkedIn'],
            ['Marvel → Disney', 'Ownership', 'Disney owns 100% of Marvel'],
            ['Banglalink → Global Telecom Holding', 'Ownership', 'Fully owned by Netherlands-based parent'],
            ['Walton in 40+ countries', 'International operations', 'Broad global presence'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc8-ex',
          kind: 'example',
          title: 'Example: Facebook Acquiring Instagram (2012)',
          content:
            'Facebook buying Instagram is an acquisition. Facebook did not build Instagram from scratch; it bought an existing company. This gave Facebook full control but required high investment and carried high risk.',
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch1-kc9',
      chapterId: 'ch1',
      kicker: 'Key Concept 9',
      title: 'Strategic Trade-Off in Entry Mode',
      summary:
        'Balancing control over operations, financial investment, speed of market entry, and risk exposure.',
      examPriority: true,
      paragraphs: [
        'Choosing the right entry mode requires balancing:',
        'Firms must align entry mode with long-term strategic objectives.',
      ],
      bulletGroups: [
        {
          label: 'Four Dimensions Managers Balance',
          tone: 'accent',
          items: [
            'Control over operations',
            'Financial investment',
            'Speed of market entry',
            'Risk exposure',
          ],
        },
      ],
      tables: [
        {
          id: 'ch1-table-6',
          chapterId: 'ch1',
          sectionId: 'ch1-kc9',
          title: 'Table 6: The Trade-Off',
          isMandatoryExam: true,
          headers: ['If the firm wants...', 'It may choose...', 'But it must accept...'],
          rows: [
            ['Low risk and low cost', 'Exporting', 'Low control'],
            ['Fast expansion', 'Franchising / licensing', 'Quality and IP risk'],
            ['Local knowledge and shared risk', 'Joint venture', 'Partner conflict'],
            ['Full control', 'Wholly owned subsidiary', 'High cost and high risk'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-kc9-ex',
          kind: 'example',
          title: 'Matching Strategy to Mode',
          content:
            'A restaurant chain that wants fast global growth may choose franchising, like McDonald’s. A technology firm that wants full control over its secret technology may choose a wholly owned subsidiary. A firm entering a culturally complex market may choose a joint venture to gain local knowledge.',
        },
      ],
      tags: ['tables', 'examples'],
    },
    {
      id: 'ch1-summary',
      chapterId: 'ch1',
      kicker: 'Summary / Takeaway',
      title: 'Chapter Recap & Core Strategic Trade-Off',
      summary: 'Final exam synthesis of entry modes, risks, and matching modes to strategy.',
      examPriority: true,
      bulletGroups: [
        {
          label: 'Key Takeaways',
          tone: 'neutral',
          items: [
            'International expansion requires decisions about which market, when, and how to enter.',
            'The entry mode determines investment, control, and risk.',
            'The five main modes are exporting, licensing, franchising, joint ventures, and wholly owned subsidiaries.',
            'Exporting is low-cost and low-risk but gives limited control.',
            'Licensing and franchising expand quickly but create quality and intellectual property risks.',
            'Joint ventures share risk and local knowledge but can create partner conflicts.',
            'Wholly owned subsidiaries give full control but require high investment and carry high risk.',
            'Managers must balance speed, control, cost, and risk according to the firm’s long-term strategy.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch1-final-ex',
          kind: 'exam-tip',
          title: 'Final Example: The Core Strategic Trade-Off',
          content:
            'If a firm wants to test a new foreign market cheaply, it may export. If it wants rapid growth through local partners, it may franchise. If it needs local knowledge and shared risk, it may form a joint venture. If the market is strategically critical and the firm can afford it, it may build or buy a wholly owned subsidiary. That is the core strategic trade-off of international market entry.',
        },
      ],
      tags: ['examples'],
    },
  ],
  flashcards: [
    {
      id: 'ch1-fc1',
      chapterId: 'ch1',
      category: 'Definition',
      front: 'What are the 3 big decisions of international expansion?',
      back: '1. Which markets to enter\n2. When to enter\n3. How to enter (the entry mode)',
      hint: 'Think Market, Timing, Method.',
    },
    {
      id: 'ch1-fc2',
      chapterId: 'ch1',
      category: 'Definition',
      front: 'Define "Economies of Scale" and "Royalty".',
      back: 'Economies of scale = producing more reduces the cost per unit.\nRoyalty = a payment made to the owner of intellectual property for the right to use it.',
    },
    {
      id: 'ch1-fc3',
      chapterId: 'ch1',
      category: 'Comparison',
      front: 'How do Licensing and Franchising differ in control and risk?',
      back: 'Licensing grants rights to IP/brand/patent/technology with lower control and IP leakage risk (e.g., Disney). Franchising grants rights to a brand AND business model with stricter rules and quality control risk (e.g., McDonald’s, KFC, Starbucks).',
    },
    {
      id: 'ch1-fc4',
      chapterId: 'ch1',
      category: 'Bangladesh Case',
      front: 'Key facts on Unilever Bangladesh (Joint Venture)',
      back: 'Established 1964. Ownership: 39.25% Bangladesh Government, 60.75% Unilever. Market share: 53% of FMCG segments where it operates (Tk8,000 crore) and 21% of total market. During COVID-19: liquid hand wash +30%, soaps/detergents double-digit growth, tea rose, beauty declined.',
    },
    {
      id: 'ch1-fc5',
      chapterId: 'ch1',
      category: 'Bangladesh Case',
      front: 'How does Café Amazon operate in Bangladesh?',
      back: 'Through a master franchise agreement and strategic partnership between Bangladesh’s Bashundhara Group and Thailand-based PTT Oil and Retail Business Public Company Limited (PTT OR).',
    },
    {
      id: 'ch1-fc6',
      chapterId: 'ch1',
      category: 'Subsidiary',
      front: 'Name the 2 paths to a Wholly Owned Subsidiary and 4 establishment purposes.',
      back: 'Paths: Greenfield investment (build from scratch) & Acquisition (buy existing firm).\nPurposes: (1) Local sales only, (2) Local assembly and sales, (3) Local production and sales, (4) Local production, sales, and export.',
    },
    {
      id: 'ch1-fc7',
      chapterId: 'ch1',
      category: 'Examples',
      front: 'Give 3 acquisition/ownership WOS examples from the lecture.',
      back: 'Facebook → Instagram (2012) & WhatsApp (2014); Microsoft → LinkedIn (2016); Marvel → 100% Disney; Banglalink → Global Telecom Holding (Netherlands); Walton in 40+ countries.',
    },
    {
      id: 'ch1-fc8',
      chapterId: 'ch1',
      category: 'Trade-Off',
      front: 'Which entry mode offers the lowest risk/cost, and what must the firm accept?',
      back: 'Exporting gives low risk and low cost, but the firm must accept low control (plus shipping costs and trade barriers).',
    },
  ],
  quiz: [
    {
      id: 'ch1-q1',
      chapterId: 'ch1',
      question: 'Which ownership split correctly describes Unilever Bangladesh (established 1964)?',
      options: [
        '50% Bangladesh Government / 50% Unilever',
        '39.25% Bangladesh Government / 60.75% Unilever',
        '21% Bangladesh Government / 79% Unilever',
        '49% Bangladesh Government / 51% Unilever',
      ],
      correctIndex: 1,
      explanation:
        'Unilever Bangladesh (est. 1964) is owned 39.25% by the Bangladesh government and 60.75% by Unilever, holding 53% of the FMCG segments where it operates (Tk8,000 crore) and 21% of the total market.',
    },
    {
      id: 'ch1-q2',
      chapterId: 'ch1',
      question: 'Which risk is specifically linked to Licensing in Table 3 (Licensing vs Franchising)?',
      options: [
        'Partner conflict',
        'High fixed capital loss',
        'Intellectual property (IP) leakage',
        'Tariff escalation',
      ],
      correctIndex: 2,
      explanation:
        'Licensing gives rights to IP/brand/patent/technology with lower control, so the key risk is IP leakage. Franchising carries quality control problems.',
    },
    {
      id: 'ch1-q3',
      chapterId: 'ch1',
      question: 'When did Facebook acquire Instagram and WhatsApp, and Microsoft acquire LinkedIn?',
      options: [
        'Instagram 2010, WhatsApp 2013, LinkedIn 2015',
        'Instagram 2012, WhatsApp 2014, LinkedIn 2016',
        'Instagram 2011, WhatsApp 2015, LinkedIn 2017',
        'Instagram 2013, WhatsApp 2014, LinkedIn 2018',
      ],
      correctIndex: 1,
      explanation:
        'Facebook acquired Instagram in 2012 and WhatsApp in 2014; Microsoft acquired LinkedIn in 2016 — all examples of wholly owned subsidiaries via acquisition.',
    },
    {
      id: 'ch1-q4',
      chapterId: 'ch1',
      question: 'Banglalink Digital Communications Ltd is fully owned by which parent company?',
      options: [
        'Fair Electronics (Bangladesh)',
        'PTT Oil and Retail Business (Thailand)',
        'Global Telecom Holding (Netherlands)',
        'Tata Group (India)',
      ],
      correctIndex: 2,
      explanation:
        'Banglalink Digital Communications Ltd is a wholly owned subsidiary fully owned by Global Telecom Holding, based in the Netherlands.',
    },
    {
      id: 'ch1-q5',
      chapterId: 'ch1',
      question: 'In Table 2 (Decision Factors), what is the example for "Transportation costs"?',
      options: [
        'Tesla exporting cars to Europe',
        'Exporting bulky cement or bricks is costly, so local production may be better',
        'A small firm licensing its brand abroad',
        'A large firm buying a local factory',
      ],
      correctIndex: 1,
      explanation:
        'High shipping costs make exporting bulky products like cement or bricks expensive, encouraging local production instead.',
    },
  ],
};
