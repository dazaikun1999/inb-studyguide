import { ChapterData } from '../types/study';

export const chapter3Data: ChapterData = {
  id: 'ch3',
  theme: {
    id: 'ch3',
    tabLabel: 'Global & Blocs',
    shortTitle: 'Global Institutions & Regional Blocs',
    title: 'Global Institutions & Regional Economic Integration',
    subtitle: 'WTO, IMF, World Bank, UN, 5 integration levels, and USMCA, EU, BRICS & RCEP',
    lectureRef: 'Chapter 06 · BUS685 Lecture 6',
    cardBg: '#DDD4FC',
    softBg: '#F0ECFE',
    pillBg: '#E6DFFE',
    darkBg: '#28233D',
    darkAccent: '#B4A4EE',
    accentHex: '#6F54C9',
    barHex: '#DDD4FC',
    badgeText: '4 Institutions · 4 Blocs',
  },
  sections: [
    {
      id: 'ch3-intro',
      chapterId: 'ch3',
      kicker: 'Introduction',
      title: 'What Are We Learning and Why Does It Matter?',
      summary:
        'Why global trade needs "referees" and "safety nets" (global institutions) plus neighboring coalitions (regional economic integration).',
      paragraphs: [
        'Imagine trying to play a massive multiplayer video game where millions of players are trading items, sharing resources, and borrowing gold — but there is no referee, no bank, and no rulebook. Chaos would break out instantly, right?',
        'That is exactly why the world created Global Institutions and Regional Economic Integration!',
        'In this chapter (BUS685 Lecture 6), we explore two major pillars of the global economy:',
        'Understanding this topic is crucial for multinational businesses because institutional decisions and trade agreements directly shape where companies manufacture, how much they pay in tariffs, and how they move money and goods across borders.',
      ],
      numberedList: [
        'Global Institutions (WTO, IMF, World Bank, UN): The “referees” and “safety nets” that set global rules, resolve trade fights, lend emergency money, and promote peace and development.',
        'Regional Economic Integration (USMCA, EU, BRICS, RCEP, etc.): Groups of neighboring or like-minded countries that team up to remove trade barriers, share markets, and boost regional power.',
      ],
      tags: ['examples'],
    },
    {
      id: 'ch3-wto',
      chapterId: 'ch3',
      kicker: 'Part 1 · Institution 1',
      title: 'World Trade Organization (WTO)',
      summary: 'Primary global organization regulating international trade flows — established January 1, 1995 in Geneva with 166 members covering over 98% of global trade.',
      examPriority: true,
      facts: [
        { label: 'Established', value: 'January 1, 1995' },
        { label: 'Headquarters', value: 'Geneva, Switzerland' },
        { label: 'Members', value: '166 countries, covering over 98% of global trade' },
      ],
      bulletGroups: [
        {
          label: 'Key Functions of the WTO',
          tone: 'accent',
          items: [
            '1. Trade Negotiations: Hosting talks to lower tariffs and trade barriers.',
            '2. Dispute Resolution: Acting as a court to settle trade fights between countries.',
            '3. Monitoring Trade Policies: Checking that member countries follow the rules.',
            '4. Capacity Building: Helping developing countries understand and implement trade rules.',
          ],
        },
        {
          label: 'Criticisms of the WTO',
          tone: 'negative',
          items: [
            'Favoring Developed Nations: Critics argue that rich countries dominate negotiations and keep protections on their own farms while forcing poor countries to open up.',
            'Slow Decision-Making: Because decisions often require consensus among 166 countries, negotiations (like the Doha Round) can stall for decades.',
            'Environmental Concerns: Critics say trade rules sometimes override environmental protection laws, allowing polluting industries to expand without strict penalties.',
          ],
        },
      ],
      tables: [
        {
          id: 'ch3-table-wto-agreements',
          chapterId: 'ch3',
          sectionId: 'ch3-wto',
          title: 'Major WTO Agreements (Know These!)',
          isMandatoryExam: true,
          headers: ['Agreement', 'What It Covers', 'Simple Explanation'],
          rows: [
            ['GATT', 'Goods', 'General rules for trading physical products (cars, clothes, food).'],
            ['GATS', 'Services', 'Rules for trading services (banking, tourism, consulting).'],
            ['TRIPS', 'Intellectual Property', 'Protects patents, copyrights, and trademarks (e.g., medicines, software).'],
            ['AoA', 'Agriculture', 'Rules for farming and agricultural trade.'],
            ['TRIMS', 'Investment Measures', 'Rules on local content requirements and investment barriers.'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-wto-def',
          kind: 'definition',
          title: 'Definition: WTO',
          content:
            'The WTO is the primary global organization that regulates international trade flows. It establishes rules for trade and resolves disputes between nations so that trade flows smoothly, predictably, and freely.',
        },
        {
          id: 'ch3-wto-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: Country A & Country B Washing Machines',
          content:
            'Suppose Country A puts a surprise 50% tax on washing machines coming from Country B. Country B complains to the WTO. The WTO investigates and rules that Country A violated the GATT agreement. Country A must then remove the unfair tax or face authorized trade retaliation.',
        },
      ],
      tags: ['definitions', 'tables', 'examples'],
    },
    {
      id: 'ch3-imf',
      chapterId: 'ch3',
      kicker: 'Part 1 · Institution 2',
      title: 'International Monetary Fund (IMF)',
      summary: 'Created in 1944 at Bretton Woods (Washington, D.C., 191 countries) to ensure monetary cooperation, financial stability, and crisis lending.',
      examPriority: true,
      isBangladeshRelated: true,
      facts: [
        { label: 'Created', value: '1944 at the Bretton Woods Conference' },
        { label: 'Headquarters', value: 'Washington, D.C., USA' },
        { label: 'Members', value: '191 countries' },
        { label: 'Objectives', value: 'Promote monetary stability, provide crisis lending, and conduct economic surveillance.' },
      ],
      bulletGroups: [
        {
          label: 'Key Functions of the IMF',
          tone: 'accent',
          items: [
            '1. Surveillance: Monitoring global economic trends and giving policy advice to prevent crises.',
            '2. Financial Assistance: Lending money to countries during severe economic crises.',
            '3. Capacity Development: Providing technical assistance and training to member governments.',
          ],
        },
        {
          label: 'Criticisms of the IMF',
          tone: 'negative',
          items: [
            'Austerity Measures: Loan conditions often force governments to cut public spending (subsidies, healthcare), which can worsen poverty.',
            'Western Influence: Critics argue decision-making is overly dominated by rich Western powers (like the US, which holds major voting power).',
            'One-Size-Fits-All Approach: Policies may ignore the unique social and economic realities of poorer member states.',
            'Long-Term Dependency: Countries may repeatedly rely on IMF bailouts rather than fixing structural reforms.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-imf-def',
          kind: 'definition',
          title: 'Definition: IMF',
          content:
            'The IMF is an international financial institution created in 1944 at the Bretton Woods Conference to promote global monetary cooperation, ensure financial stability, facilitate trade, reduce poverty, and foster sustainable growth.',
        },
        {
          id: 'ch3-imf-bd',
          kind: 'bangladesh',
          title: 'Strictly Relevant Example: IMF $4.7 Billion Loan to Bangladesh',
          content:
            'In January 2023, the IMF approved a $4.7 billion loan to Bangladesh because Bangladesh faced the challenges below. The IMF released installments to support the economy, including a $645 million fourth tranche in December 2024 and a $1.15 billion third installment on January 20, 2025.',
          bullets: [
            'Depleting foreign exchange reserves',
            'Rising import bills due to high global energy and food prices',
            'Pressure on the Bangladeshi Taka causing depreciation',
            'Economic recovery challenges after COVID-19',
          ],
        },
      ],
      tags: ['definitions', 'examples', 'bangladesh'],
    },
    {
      id: 'ch3-wb',
      chapterId: 'ch3',
      kicker: 'Part 1 · Institution 3',
      title: 'World Bank',
      summary: 'Established 1944 in Washington, D.C. with 189 members to reduce poverty and finance sustainable development programs.',
      examPriority: true,
      isBangladeshRelated: true,
      facts: [
        { label: 'Established', value: '1944, Washington, D.C., USA' },
        { label: 'Members', value: '189 countries' },
        { label: 'Primary Goal', value: 'Reducing poverty and supporting sustainable development.' },
      ],
      bulletGroups: [
        {
          label: 'Key Functions of the World Bank',
          tone: 'accent',
          items: [
            '1. Financing Development Projects: Building roads, dams, bridges, healthcare, education, and renewable energy.',
            '2. Policy Advice and Research: Giving expertise on economic policies, trade reform, and governance.',
            '3. Capacity Building: Training government officials in project management and public policy.',
            '4. Support for Global Trade: Facilitating trade reforms to integrate developing nations into the global economy.',
          ],
        },
        {
          label: 'Criticisms of the World Bank',
          tone: 'negative',
          items: [
            'Unequal Decision-Making Power: Rich donor countries have far more voting power than developing nations.',
            'Loan Conditions Limit Flexibility: Strict conditions can tie the hands of local governments.',
            'Social, Environmental, and Debt Concerns: Large infrastructure loans can harm local ecosystems or push poor countries into heavy debt traps.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-wb-def',
          kind: 'definition',
          title: 'Definition: World Bank',
          content:
            'The World Bank is an international financial institution that provides financial and technical assistance to developing countries for development programs (like infrastructure, education, and health) to reduce poverty and improve quality of life.',
        },
        {
          id: 'ch3-wb-bd',
          kind: 'bangladesh',
          title: 'Strictly Relevant Example: World Bank Projects in Bangladesh in 2025',
          content: 'Three major 2025 World Bank financing agreements for Bangladesh:',
          bullets: [
            'April 2025: Signed $850 million in agreements to build the Bay Terminal deep-sea port, boost export competitiveness, create jobs, and modernize social protection.',
            'May 2025: Approved $270 million under the B-STRONG Project to recover from severe flood damages, build flood-resilient infrastructure, and support climate-resilient agriculture.',
            'June 2025: Approved $500 million to improve public sector transparency, accountability, and financial stability.',
          ],
        },
      ],
      tags: ['definitions', 'examples', 'bangladesh'],
    },
    {
      id: 'ch3-un',
      chapterId: 'ch3',
      kicker: 'Part 1 · Institution 4',
      title: 'United Nations (UN)',
      summary: 'Founded October 24, 1945 in New York City with 193 member countries across Peace & Security, Human Rights, and Economic Development.',
      facts: [
        { label: 'Founded', value: 'October 24, 1945' },
        { label: 'Headquarters', value: 'New York City, USA' },
        { label: 'Membership', value: '193 countries' },
        { label: 'Core Pillars', value: 'Peace and Security, Human Rights, Economic Development' },
      ],
      bulletGroups: [
        {
          label: 'Challenges Facing the UN',
          tone: 'negative',
          items: [
            'Balancing the conflicting interests of developed and developing nations.',
            'Addressing severe inequality in global trade and development.',
            'Maintaining global cooperation in an increasingly divided, multipolar world.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-un-def',
          kind: 'definition',
          title: 'Definition: United Nations (UN)',
          content:
            'The UN is an international organization founded in 1945 to maintain international peace and security, develop friendly relations among nations, achieve international cooperation, and coordinate member actions.',
        },
        {
          id: 'ch3-un-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: Global Crisis & Health Pandemic',
          content:
            'When a global crisis or health pandemic hits, the UN coordinates agencies across 193 countries to deliver humanitarian aid, protect refugees, and negotiate peace treaties — preventing small conflicts from turning into world wars.',
        },
      ],
      tags: ['definitions', 'examples'],
    },
    {
      id: 'ch3-mandatory-table',
      chapterId: 'ch3',
      kicker: 'Mandatory Exam Table',
      title: 'Global Organizations (1 Role + 2 Criticisms)',
      summary: 'High-Priority Exam Table: Memorize this exact structure for your exam question on global institutions!',
      examPriority: true,
      tables: [
        {
          id: 'ch3-table-mandatory-orgs',
          chapterId: 'ch3',
          sectionId: 'ch3-mandatory-table',
          title: 'MANDATORY EXAM TABLE: Global Organizations (1 Role + 2 Criticisms)',
          subtitle: 'High-Priority Exam Table: Memorize this exact structure for your exam question on global institutions!',
          isMandatoryExam: true,
          headers: ['Organization', 'One Primary Role / Task', 'Criticism 1', 'Criticism 2'],
          rows: [
            [
              'WTO',
              'Dispute Resolution: Settling trade disputes and enforcing global trade rules (GATT, GATS, TRIPS).',
              'Favoring Developed Nations: Rules often benefit rich countries over poorer ones.',
              'Slow Decision-Making & Environmental Concerns: Consensus takes too long; trade rules can hurt environmental protection.',
            ],
            [
              'IMF',
              'Financial Assistance / Crisis Lending: Providing emergency loans and surveillance to stabilize economies.',
              'Austerity Measures: Loan conditions force cuts in public spending that worsen poverty.',
              'Western Influence & One-Size-Fits-All: Decisions favor rich Western nations and ignore unique local socio-economic factors.',
            ],
            [
              'World Bank',
              'Financing Development Projects: Funding infrastructure, health, education, and poverty reduction in developing countries.',
              'Unequal Decision-Making Power: Rich donor countries dominate voting and control.',
              'Debt & Environmental/Social Concerns: Loan conditions reduce government flexibility and create heavy debt or ecological damage.',
            ],
            [
              'UN',
              'Peace & Security / Cooperation: Maintaining global peace, human rights, and coordinating international development.',
              'Developed vs. Developing Divide: Struggles to balance conflicting interests between rich and poor states.',
              'Inequality & Divided World: Difficulty addressing global trade inequality and maintaining cooperation in a fractured world.',
            ],
          ],
        },
      ],
      tags: ['tables'],
    },
    {
      id: 'ch3-rei-levels',
      chapterId: 'ch3',
      kicker: 'Part 2',
      title: 'Regional Economic Integration & The 5 Levels',
      summary: 'Expanding concentric circles from Free Trade Area (lowest) to Political Union (highest).',
      examPriority: true,
      tables: [
        {
          id: 'ch3-table-5-levels',
          chapterId: 'ch3',
          sectionId: 'ch3-rei-levels',
          title: 'The 5 Levels of Economic Integration (From Lowest to Highest)',
          subtitle: 'The lecture diagram shows integration as expanding concentric circles — as you move outward, integration gets deeper and more complex.',
          isMandatoryExam: true,
          headers: ['Level', 'Key Features', 'Strictly Relevant Example'],
          rows: [
            [
              '1. Free Trade Area (FTA)',
              'Eliminates all tariff and non-tariff barriers to goods and services among members, but each member keeps its own external tariffs against outsiders.',
              'EFTA (Iceland, Liechtenstein, Norway, Switzerland) & USMCA (USA, Mexico, Canada)',
            ],
            [
              '2. Customs Union',
              'Eliminates internal trade barriers plus adopts a common external trade policy (all members charge the same tariff to non-members).',
              'Andean Pact (Bolivia, Colombia, Ecuador, Peru)',
            ],
            [
              '3. Common Market',
              'No internal barriers + common external policy + free movement of factors of production (people can work and capital can invest freely).',
              'MERCOSUR (Brazil, Argentina, Paraguay, Uruguay)',
            ],
            [
              '4. Economic Union',
              'Free flow of products and factors + common external policy + common currency, harmonized tax rates, and common monetary & fiscal policy.',
              'European Union (EU)',
            ],
            [
              '5. Political Union',
              'A central political authority that coordinates the economic, social, and foreign policy of member states.',
              '(The theoretical end-goal; the EU is moving toward closer political coordination)',
            ],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-rei-def',
          kind: 'definition',
          title: 'Definition: Regional Economic Integration',
          content:
            'Agreements between countries in a geographic region to reduce tariff and non-tariff barriers to the free flow of goods, services, and factors of production (labor, capital) among each other.',
        },
        {
          id: 'ch3-rei-rcep-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: RCEP',
          content:
            'Instead of Japan, China, and Australia negotiating separate tariffs with each other one by one, they sign a single regional pact like RCEP so goods move smoothly across borders with lower taxes.',
        },
        {
          id: 'ch3-rei-compare-ex',
          kind: 'example',
          title: 'Strictly Relevant Examples Comparing Levels',
          content: 'How each integration level plays out in real life:',
          bullets: [
            'In EFTA (FTA), Norway can trade freely with Iceland, but Norway sets its own tariff on Chinese cars.',
            'In MERCOSUR (Common Market), a Brazilian engineer can move to Argentina and work without needing a special work visa.',
            'In the EU (Economic Union), Germany and France share the Euro currency and follow shared central bank rules!',
          ],
        },
      ],
      tags: ['definitions', 'tables', 'examples'],
    },
    {
      id: 'ch3-usmca',
      chapterId: 'ch3',
      kicker: 'Part 3 · Regional Bloc 1',
      title: 'USMCA (United States–Mexico–Canada Agreement)',
      summary: 'Effective July 1, 2020 (replacing NAFTA 1994–2020) — 75% auto content rule and $16/hour labor threshold.',
      facts: [
        { label: 'Effective', value: 'July 1, 2020 (replaced NAFTA, which ran 1994–2020)' },
        { label: 'Members', value: '3 countries (USA, Mexico, Canada)' },
        { label: 'Objectives', value: 'Modernize NAFTA, strengthen regional manufacturing, and set digital trade rules.' },
      ],
      bulletGroups: [
        {
          label: 'Key Impact',
          tone: 'accent',
          items: [
            '75% Auto Content Rule: 75% of a car’s parts must be made in North America to get tariff-free treatment.',
            '$16/hour Labor Threshold: Auto workers must earn at least $16/hour to prevent cheap labor outsourcing.',
            'Supply Chain Regionalization: Encourages companies to keep supply chains inside North America.',
          ],
        },
        {
          label: 'Criticism',
          tone: 'negative',
          items: [
            'Higher compliance costs, complex rules of origin, and protectionist bias against Asian/European exporters.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-usmca-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: Car Assembly in Mexico',
          content:
            'A carmaker making cars in Mexico must ensure 75% of the engine and parts come from the US, Mexico, or Canada, AND pay assembly workers at least $16/hour — otherwise, the car faces tariffs when exported to the US.',
        },
      ],
      tags: ['examples'],
    },
    {
      id: 'ch3-eu',
      chapterId: 'ch3',
      kicker: 'Part 3 · Regional Bloc 2',
      title: 'European Union (EU)',
      summary: 'Economic Union of 27 European member states with a single market, common external tariff, and shared monetary union.',
      facts: [
        { label: 'Type', value: 'Economic Union of 27 member states in Europe.' },
        { label: 'Objectives', value: 'Deep economic integration, single market, and monetary union.' },
        { label: 'Impact', value: 'Free movement of goods, services, capital, and labor; common external tariff.' },
      ],
      paragraphs: [
        'All 27 Member States: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden.',
      ],
      bulletGroups: [
        {
          label: 'Criticism',
          tone: 'negative',
          items: [
            'Heavy regulatory burden, Brexit (UK leaving), and economic disparities between rich and poorer member states.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-eu-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: French Student Across the EU',
          content:
            'A French student can study in Germany, use Euros to buy groceries, and work in Spain without customs checks or currency exchange fees.',
        },
      ],
      tags: ['examples'],
    },
    {
      id: 'ch3-brics',
      chapterId: 'ch3',
      kicker: 'Part 3 · Regional Bloc 3',
      title: 'BRICS',
      summary: 'Informal intergovernmental organization of emerging economies pushing NDB financing (2015), multipolarity, and de-dollarization.',
      facts: [
        { label: 'What It Is', value: 'An informal intergovernmental organization of major emerging economies.' },
        { label: 'Members', value: 'Brazil, Russia, India, China, South Africa (Est. June 16, 2009; South Africa joined 2010). In 2024, Egypt, Ethiopia, Iran, and UAE joined; Indonesia joined in January 2025.' },
        { label: 'Combined GDP', value: '~$30–$35 trillion (28–30% of global GDP)' },
        { label: 'Population', value: '45%–47% of the world’s population' },
        { label: 'Trade', value: 'China leads as the world’s second-largest economy.' },
      ],
      bulletGroups: [
        {
          label: 'Objectives',
          tone: 'accent',
          items: [
            '1. Economic Cooperation: Boost trade and investment among members.',
            '2. Financial Collaboration: Established the New Development Bank (NDB) in 2015 to fund infrastructure.',
            '3. Political Coordination: Push for a multipolar world, amplify the Global South’s voice, reform the IMF/World Bank, and promote “de-dollarization” (using local currencies instead of the US dollar).',
          ],
        },
        {
          label: 'Challenges',
          tone: 'negative',
          items: [
            'Economic diversity (huge differences in development levels) and geopolitical tensions (e.g., China–India border disputes).',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-brics-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: Bilateral Oil Trade',
          content:
            'Instead of using US Dollars for bilateral oil trade, BRICS members agree to trade using their own local currencies to reduce reliance on Western financial systems.',
        },
      ],
      tags: ['examples'],
    },
    {
      id: 'ch3-rcep',
      chapterId: 'ch3',
      kicker: 'Part 3 · Regional Bloc 4',
      title: 'RCEP (Regional Comprehensive Economic Partnership)',
      summary: 'The world’s largest FTA involving 15 Asia-Pacific countries (>$29.7T GDP, 2.3B people) — plus Bangladesh’s 2024 entry request.',
      examPriority: true,
      isBangladeshRelated: true,
      facts: [
        { label: 'What It Is', value: 'The world’s largest Free Trade Agreement (FTA), involving 15 Asia-Pacific countries.' },
        { label: 'Established / In Force', value: 'November 15, 2020; Came into Force: January 1, 2022.' },
        { label: 'GDP Coverage', value: 'Over $29.7 trillion (30% of global GDP)' },
        { label: 'Population', value: '2.3 billion people (30% of world population)' },
        { label: 'Trade Share', value: '27%–29% of global trade' },
      ],
      paragraphs: [
        'Members (15 in 2026): Brunei, Cambodia, Indonesia, Laos, Malaysia, Myanmar, Philippines, Singapore, Thailand, Vietnam, Australia, China, Japan, Republic of Korea, and New Zealand.',
        'Objectives: Facilitate trade and investment by reducing tariffs, harmonizing regulations, and strengthening regional supply chains.',
      ],
      bulletGroups: [
        {
          label: 'Criticism / Challenge',
          tone: 'negative',
          items: [
            'For a developing country like Bangladesh, aligning with strict RCEP standards requires major regulatory upgrades and risks exposing local industries to giant competitors like China.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-rcep-bd',
          kind: 'bangladesh',
          title: 'Bangladesh Connection to RCEP (2024)',
          content:
            'Bangladesh formally requested for entry in 2024 and is conducting gap analyses to align with RCEP standards.',
        },
        {
          id: 'ch3-rcep-ex',
          kind: 'example',
          title: 'Strictly Relevant Example: Japanese Electronics Supply Chain',
          content:
            'A Japanese electronics company can import raw parts from Vietnam, assemble them in Malaysia, and sell them in China with minimal tariffs because all three are in RCEP.',
        },
      ],
      tags: ['examples', 'bangladesh'],
    },
    {
      id: 'ch3-blocs-table',
      chapterId: 'ch3',
      kicker: 'Comparison Table',
      title: 'Comparing the Major Regional Blocs',
      summary: 'Side-by-side exam summary of USMCA, EU, BRICS, and RCEP.',
      examPriority: true,
      isBangladeshRelated: true,
      tables: [
        {
          id: 'ch3-table-blocs-compare',
          chapterId: 'ch3',
          sectionId: 'ch3-blocs-table',
          title: 'Table: Comparing the Major Regional Blocs',
          isMandatoryExam: true,
          headers: ['Bloc', 'Level of Integration', 'Members', 'Key Goal / Feature', 'Main Challenge / Criticism'],
          rows: [
            [
              'USMCA',
              'Free Trade Area',
              'USA, Mexico, Canada',
              '75% auto rule; $16/hr labor threshold; digital trade.',
              'High compliance costs; complex rules of origin; protectionism.',
            ],
            [
              'EU',
              'Economic Union',
              '27 European states',
              'Single market; common currency; free labor/capital movement.',
              'Regulatory burden; Brexit; economic disparities.',
            ],
            [
              'BRICS',
              'Informal Intergovernmental Bloc (Not traditional FTA)',
              'Brazil, Russia, India, China, South Africa + Egypt, Ethiopia, Iran, UAE, Indonesia',
              'Multipolar governance; NDB; de-dollarization; Global South voice.',
              'Economic diversity; geopolitical tensions (China-India).',
            ],
            [
              'RCEP',
              'Free Trade Area',
              '15 Asia-Pacific nations',
              'World’s largest FTA; harmonizing rules; regional supply chains.',
              'Strict standards for new entrants (e.g., Bangladesh gap analysis).',
            ],
          ],
        },
      ],
      tags: ['tables', 'bangladesh'],
    },
    {
      id: 'ch3-summary',
      chapterId: 'ch3',
      kicker: 'Summary / Takeaway',
      title: 'Quick Exam Recap & Final Tutor Tip',
      summary: 'Connect institutional rules directly to strategic business impact.',
      bulletGroups: [
        {
          label: 'Global Institutions (Backbone of International Commerce)',
          tone: 'neutral',
          items: [
            'WTO sets trade rules and resolves disputes (GATT, GATS, TRIPS, AoA, TRIMS).',
            'IMF stabilizes currencies and lends during crises (e.g., Bangladesh’s $4.7B loan).',
            'World Bank funds infrastructure and poverty reduction (e.g., Bay Terminal port in Bangladesh).',
            'UN promotes peace, human rights, and development, but struggles with developed vs. developing divides.',
          ],
        },
        {
          label: 'Regional Economic Integration (FTA → Customs Union → Common Market → Economic Union → Political Union)',
          tone: 'accent',
          items: [
            'USMCA is an FTA focused on regional manufacturing and labor rules.',
            'EU is an Economic Union with a single currency and deep integration.',
            'BRICS is an emerging-economy bloc pushing de-dollarization and multipolar power.',
            'RCEP is the world’s largest FTA (15 Asia-Pacific nations), which Bangladesh wants to join.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch3-tutor-tip',
          kind: 'exam-tip',
          title: 'Final Tutor Tip',
          content:
            'For your exam, always connect institutional rules to strategic business impact — how tariffs, loan conditions, or common markets change where companies build factories and how they trade! Good luck!',
        },
      ],
      tags: ['examples', 'bangladesh'],
    },
  ],
  flashcards: [
    {
      id: 'ch3-fc1',
      chapterId: 'ch3',
      category: 'WTO Agreements',
      front: 'List the 5 Major WTO Agreements and what each covers.',
      back: 'GATT — Goods\nGATS — Services\nTRIPS — Intellectual Property\nAoA — Agriculture\nTRIMS — Investment Measures',
    },
    {
      id: 'ch3-fc2',
      chapterId: 'ch3',
      category: 'WTO Facts',
      front: 'WTO: Established date, HQ, member count, trade coverage?',
      back: 'Established: January 1, 1995\nHQ: Geneva, Switzerland\nMembers: 166 countries covering >98% of global trade.',
    },
    {
      id: 'ch3-fc3',
      chapterId: 'ch3',
      category: 'Bangladesh Case',
      front: 'Details of the IMF loan to Bangladesh (2023–2025).',
      back: '$4.7 billion loan approved January 2023 (due to depleting reserves, rising energy/food import bills, Taka depreciation, post-COVID recovery). Released $645M fourth tranche in Dec 2024 and $1.15B third installment on Jan 20, 2025.',
    },
    {
      id: 'ch3-fc4',
      chapterId: 'ch3',
      category: 'Bangladesh Case',
      front: 'List the 3 World Bank 2025 projects in Bangladesh.',
      back: 'April 2025: $850M Bay Terminal deep-sea port.\nMay 2025: $270M B-STRONG Project (flood recovery & climate-resilient agriculture).\nJune 2025: $500M public sector transparency, accountability & financial stability.',
    },
    {
      id: 'ch3-fc5',
      chapterId: 'ch3',
      category: 'Integration Levels',
      front: 'Order the 5 Levels of Economic Integration from lowest to highest with examples.',
      back: '1. FTA (EFTA, USMCA)\n2. Customs Union (Andean Pact)\n3. Common Market (MERCOSUR)\n4. Economic Union (EU)\n5. Political Union (Theoretical end-goal).',
    },
    {
      id: 'ch3-fc6',
      chapterId: 'ch3',
      category: 'USMCA',
      front: 'What are USMCA’s two headline rules for North American auto manufacturing?',
      back: '75% Auto Content Rule (parts made in US/Mexico/Canada for tariff-free treatment) and $16/hour minimum auto worker labor threshold. Effective July 1, 2020 (replaced NAFTA 1994–2020).',
    },
    {
      id: 'ch3-fc7',
      chapterId: 'ch3',
      category: 'BRICS',
      front: 'Who joined BRICS in 2024 and Jan 2025, and what is its GDP/population scale?',
      back: 'Founders: Brazil, Russia, India, China (2009) + South Africa (2010).\n2024: Egypt, Ethiopia, Iran, UAE.\nJan 2025: Indonesia.\nScale: ~$30–$35T (28–30% global GDP), 45–47% world pop. NDB est. 2015.',
    },
    {
      id: 'ch3-fc8',
      chapterId: 'ch3',
      category: 'RCEP',
      front: 'Give RCEP’s key dates, scale, and Bangladesh connection.',
      back: '15 Asia-Pacific nations. Signed Nov 15, 2020; in force Jan 1, 2022. >$29.7T GDP (30% global), 2.3B people (30%), 27–29% global trade. Bangladesh formally requested entry in 2024 and is running gap analyses.',
    },
  ],
  quiz: [
    {
      id: 'ch3-q1',
      chapterId: 'ch3',
      question: 'Which WTO agreement specifically covers rules on local content requirements and investment barriers?',
      options: ['GATT', 'GATS', 'TRIPS', 'TRIMS'],
      correctIndex: 3,
      explanation:
        'TRIMS (Trade-Related Investment Measures) covers rules on local content requirements and investment barriers.',
    },
    {
      id: 'ch3-q2',
      chapterId: 'ch3',
      question: 'Which World Bank agreement signed in April 2025 funded Bangladesh’s Bay Terminal deep-sea port?',
      options: ['$270 million', '$500 million', '$645 million', '$850 million'],
      correctIndex: 3,
      explanation:
        'April 2025: $850M for Bay Terminal deep-sea port; May 2025: $270M B-STRONG; June 2025: $500M transparency & accountability.',
    },
    {
      id: 'ch3-q3',
      chapterId: 'ch3',
      question: 'Which country joined BRICS most recently in January 2025?',
      options: ['Egypt', 'Ethiopia', 'Indonesia', 'UAE'],
      correctIndex: 2,
      explanation:
        'Egypt, Ethiopia, Iran, and UAE joined BRICS in 2024, and Indonesia joined in January 2025.',
    },
    {
      id: 'ch3-q4',
      chapterId: 'ch3',
      question: 'MERCOSUR (Brazil, Argentina, Paraguay, Uruguay) is an example of which level of economic integration?',
      options: ['Free Trade Area', 'Customs Union', 'Common Market', 'Economic Union'],
      correctIndex: 2,
      explanation:
        'MERCOSUR is a Common Market: no internal barriers + common external policy + free movement of factors of production (labor & capital).',
    },
    {
      id: 'ch3-q5',
      chapterId: 'ch3',
      question: 'How many member states are in the EU and how many in RCEP?',
      options: ['27 in EU, 15 in RCEP', '28 in EU, 16 in RCEP', '25 in EU, 12 in RCEP', '27 in EU, 18 in RCEP'],
      correctIndex: 0,
      explanation: 'The European Union has 27 member states, and RCEP is the world’s largest FTA with 15 Asia-Pacific countries.',
    },
  ],
};
