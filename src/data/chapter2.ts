import { ChapterData } from '../types/study';

export const chapter2Data: ChapterData = {
  id: 'ch2',
  theme: {
    id: 'ch2',
    tabLabel: 'Trade Policy',
    shortTitle: 'Trade Policy Instruments',
    title: 'Instruments of Trade Policy',
    subtitle: 'All 9 government trade instruments, real geopolitical cases, and MNC strategic responses',
    lectureRef: 'Chapter 05 · Trade Policy',
    cardBg: '#F6D7B0',
    softBg: '#FEF2E2',
    pillBg: '#FAE3C6',
    darkBg: '#382B1E',
    darkAccent: '#E2B074',
    accentHex: '#C27D2C',
    barHex: '#F6D7B0',
    badgeText: '9 Instruments · 4 Tables',
  },
  sections: [
    {
      id: 'ch2-intro',
      chapterId: 'ch2',
      kicker: 'Sections 1–3',
      title: 'Introduction, Learning Objectives & Why Trade Instruments Matter',
      summary:
        'Governments deliberately intervene in trade to protect domestic industries, control prices, protect national security, support tech leadership, and respond to geopolitical tensions.',
      paragraphs: [
        'Trade policy instruments are the tools governments use to influence what a country imports and exports. They can be taxes, bans, quotas, subsidies, local-content rules, financial restrictions, or complete trade bans.',
        'This topic matters because global trade is not just about “buying and selling.” Governments deliberately intervene to protect domestic industries, control prices, protect national security, support technology leadership, and respond to geopolitical tensions. For multinational firms, these instruments change cost structures, supply-chain choices, pricing, and market access.',
      ],
      bulletGroups: [
        {
          label: '2. Learning Objectives',
          tone: 'accent',
          items: [
            'Differentiate the major trade policy instruments and explain their mechanisms.',
            'Assess how multinational firms strategically respond to trade policy.',
            'Apply trade policy analysis to contemporary geopolitical cases.',
          ],
        },
        {
          label: '3. Why Trade Instruments Matter',
          tone: 'neutral',
          items: [
            'Global trade is shaped by strategic state intervention. Governments do not leave trade purely to markets. Example: India’s 2022 wheat export ban was a political and food-security decision, not just an economic one.',
            'Trade policy is linked to national security and technology leadership. Example: The U.S. CHIPS and Science Act used subsidies to support semiconductor manufacturing and R&D.',
            'Cost structures are politically influenced. Tariffs, subsidies, and quotas can make a product artificially cheaper or more expensive. Example: A tariff on imported garments raises costs for importers and consumers.',
            'Supply-chain resilience competes with efficiency. Firms may choose safer but more expensive supply chains. Example: Local-content rules for EV batteries force firms to source more components from North America.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch2-mba-insight',
          kind: 'insight',
          title: 'MBA Insight from the Lecture',
          content:
            'Trade instruments drive competitive strategy. A firm that ignores trade policy can be beaten by a firm that anticipates it.',
        },
      ],
      tags: ['examples'],
    },
    {
      id: 'ch2-big-picture',
      chapterId: 'ch2',
      kicker: 'Section 4',
      title: 'Major Instruments of Trade Policy: Big-Picture Table',
      summary: 'All 9 trade policy instruments with definitions, main purpose/effect, and exact lecture examples.',
      examPriority: true,
      isBangladeshRelated: true,
      tables: [
        {
          id: 'ch2-table-big-picture',
          chapterId: 'ch2',
          sectionId: 'ch2-big-picture',
          title: 'Big-Picture Summary: All 9 Trade Policy Instruments',
          isMandatoryExam: true,
          headers: ['Instrument', 'Simple Definition', 'Main Purpose / Effect', 'File Example'],
          rows: [
            ['Tariffs', 'Tax on imported goods', 'Raise domestic price, protect producers, generate revenue', 'U.S.–Bangladesh garment tariffs in 2025'],
            ['Export Tariffs', 'Tax on exported goods', 'Control domestic supply, prevent inflation, raise revenue', 'Indonesia palm oil export tariff, 2022'],
            ['Export Bans', 'Prohibition/restriction on exports', 'Ensure domestic availability, protect national interests', 'India wheat ban, 2022'],
            ['Subsidies', 'Government financial support', 'Improve competitiveness; may trigger WTO disputes', 'U.S. CHIPS Act, EU CAP, Bangladesh RMG incentives'],
            ['Quotas', 'Quantitative limit on imports/exports', 'Raise prices, protect domestic industries', 'U.S. textile quotas on China, 2005'],
            ['Local Content Requirements', 'Minimum domestic sourcing rule', 'Promote domestic value chains', 'U.S. IRA EV battery rules'],
            ['Anti-Dumping Duties', 'Tariff on goods sold below fair value', 'Prevent predatory pricing', 'U.S. duties on Chinese steel'],
            ['Sanctions', 'Targeted trade/financial restrictions', 'Influence political behavior', 'Russia sanctions after 2022'],
            ['Embargoes', 'Comprehensive trade ban', 'Political pressure, national security', 'U.S. embargo on Cuba since 1962'],
          ],
        },
      ],
      tags: ['definitions', 'tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch2-5-1-tariffs',
      chapterId: 'ch2',
      kicker: 'Section 5.1',
      title: 'Tariffs (Ad Valorem, Specific, Compound)',
      summary: 'A tax imposed on imported goods — raises domestic price, protects domestic producers, and generates government revenue.',
      examPriority: true,
      isBangladeshRelated: true,
      tables: [
        {
          id: 'ch2-table-tariff-types',
          chapterId: 'ch2',
          sectionId: 'ch2-5-1-tariffs',
          title: 'Types of Tariffs',
          headers: ['Type', 'Meaning', 'Simple Illustration'],
          rows: [
            ['Ad Valorem Tariff', 'Percentage of the good’s value', '10% tariff on a $100 import = $10 tax'],
            ['Specific Tariff', 'Fixed fee per unit', '$5 tax per imported unit'],
            ['Compound Tariff', 'Combination of ad valorem and specific', '10% of value + $5 per unit'],
          ],
        },
      ],
      facts: [
        { label: 'Mechanism', value: 'A tariff raises the domestic price of the imported good. This protects domestic producers and generates government revenue.' },
        { label: 'Distributional effect', value: 'Producers gain; consumers lose. Producers get protection from foreign competition, but consumers pay higher prices.' },
        { label: 'Managerial response', value: 'Firms may adjust pricing, relocate production, or redesign supply chains.' },
      ],
      callouts: [
        {
          id: 'ch2-5-1-def',
          kind: 'definition',
          title: 'Definition: Tariff',
          content: 'A tariff is a tax imposed on imported goods.',
        },
        {
          id: 'ch2-5-1-ex',
          kind: 'bangladesh',
          title: 'File Examples: U.S.–Bangladesh (2025) & U.S.–India (2025–2026)',
          content: 'Recent bilateral tariff escalations and negotiated reductions:',
          bullets: [
            'U.S.–Bangladesh Tariff, 2025: The U.S. initially imposed higher tariffs on Bangladeshi exports, especially garments. Reciprocal tariff proposals reached 35% mid-2025, later negotiated down to 20%.',
            'U.S.–India Tariff Escalation, 2025: The U.S. imposed punitive tariffs on Indian goods amid trade tensions. The highest applied tariff on many Indian exports reached 50% in 2025.',
            'U.S.–India Tariff Reduction, 2026: Following negotiations, the U.S. agreed to reduce tariffs. The revised U.S. tariff rate was set at 18% as part of a new trade deal in Feb 2026.',
          ],
        },
        {
          id: 'ch2-5-1-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'A tariff is not just a tax. It is a strategic signal. It can protect a domestic industry, punish a trading partner, or raise negotiating leverage.',
        },
      ],
      tags: ['definitions', 'tables', 'examples', 'bangladesh', 'teachers-notes'],
    },
    {
      id: 'ch2-5-2-export-tariffs',
      chapterId: 'ch2',
      kicker: 'Section 5.2',
      title: 'Export Tariffs',
      summary: 'A tax imposed on exported goods to control domestic supply, prevent inflation, and raise revenue.',
      facts: [
        { label: 'Purpose', value: 'Control domestic supply, prevent inflation, and raise revenue.' },
        { label: 'Strategic effect', value: 'It can create global price volatility because reducing exports affects world supply.' },
        { label: 'Why this matters', value: 'Export tariffs are often used when a country wants to keep an important product at home. But they can reduce global supply and raise world prices.' },
      ],
      callouts: [
        {
          id: 'ch2-5-2-def',
          kind: 'definition',
          title: 'Definition: Export Tariff',
          content: 'An export tariff is a tax imposed on exported goods.',
        },
        {
          id: 'ch2-5-2-ex',
          kind: 'example',
          title: 'File Example: Indonesia’s Export Tariff on Palm Oil (2022)',
          content:
            'The government imposed export tariffs on palm oil to control domestic cooking-oil prices and ensure local availability. The levy ranged up to USD 200 per metric ton at its peak.',
        },
      ],
      tags: ['definitions', 'examples'],
    },
    {
      id: 'ch2-5-3-export-bans',
      chapterId: 'ch2',
      kicker: 'Section 5.3',
      title: 'Export Bans',
      summary: 'A restriction or prohibition on exports to ensure domestic availability and protect national interests.',
      facts: [
        { label: 'Purpose', value: 'Ensure domestic availability and protect national interests.' },
        { label: 'Impact', value: 'Global supply shocks and price spikes.' },
      ],
      callouts: [
        {
          id: 'ch2-5-3-def',
          kind: 'definition',
          title: 'Definition: Export Ban',
          content: 'An export ban is a restriction or prohibition on exports.',
        },
        {
          id: 'ch2-5-3-ex',
          kind: 'example',
          title: 'File Examples: India Wheat, Russia Wheat & Nigeria Raw Shea Nut',
          content: 'Three major global export bans from the lecture:',
          bullets: [
            'India’s Export Ban on Wheat, 2022: India banned wheat exports amid rising global food insecurity caused by the Russia–Ukraine war.',
            'Russia’s Wheat Export Ban, 2010: Due to a severe drought, Russia banned wheat exports to stabilize domestic supply and control food prices.',
            'Nigeria’s Raw Shea Nut Export Ban, 2025: Nigeria banned exports of raw shea nuts for six months from Aug 2025 to develop local processing and boost domestic industry. Nigeria supplies 40% of world raw shea.',
          ],
        },
        {
          id: 'ch2-5-3-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'An export ban can be a domestic welfare tool, but it can also create international shortages. That is why food export bans during crises are politically sensitive.',
        },
      ],
      tags: ['definitions', 'examples', 'teachers-notes'],
    },
    {
      id: 'ch2-5-4-subsidies',
      chapterId: 'ch2',
      kicker: 'Section 5.4',
      title: 'Subsidies',
      summary: 'Government financial support to domestic industries (export, production, and R&D subsidies).',
      isBangladeshRelated: true,
      facts: [
        { label: 'Types', value: 'Export subsidies, production subsidies, and R&D subsidies.' },
        { label: 'Strategic effect', value: 'Subsidies alter competitiveness and may trigger WTO disputes.' },
      ],
      callouts: [
        {
          id: 'ch2-5-4-def',
          kind: 'definition',
          title: 'Definition: Subsidies',
          content: 'Subsidies are government financial support to domestic industries.',
        },
        {
          id: 'ch2-5-4-ex',
          kind: 'bangladesh',
          title: 'File Examples: U.S. CHIPS Act, EU CAP, Bangladesh RMG & Pharma',
          content: 'Four major subsidy programs covered in the lecture:',
          bullets: [
            'U.S.A — CHIPS and Science Act, 2022: Allocated approximately $52.7 billion in subsidies and incentives to support domestic semiconductor manufacturing and R&D.',
            'EU — Common Agricultural Policy (CAP): Provides roughly €50–60 billion annually in subsidies to farmers.',
            'Bangladesh — RMG export incentives: The government has provided cash export incentives, generally 1%–4%, depending on product category and market diversification, to garment exporters.',
            'Bangladesh — Pharmaceuticals: Offers cash incentives, typically around 5% for pharmaceutical exports to new markets, along with policy support under LDC-related TRIPS flexibilities.',
          ],
        },
        {
          id: 'ch2-5-4-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'Subsidies can help domestic firms compete globally, but they can also be seen as unfair by trading partners. That is why they often lead to trade disputes.',
        },
      ],
      tags: ['definitions', 'examples', 'bangladesh', 'teachers-notes'],
    },
    {
      id: 'ch2-5-5-quotas',
      chapterId: 'ch2',
      kicker: 'Section 5.5',
      title: 'Quotas',
      summary: 'Quantitative restrictions on imports or exports — including Bangladesh hilsa exports and the 2022 foreign liquor import limit.',
      examPriority: true,
      isBangladeshRelated: true,
      facts: [
        { label: 'Economic effect', value: 'Raises prices and protects domestic industries from foreign competition.' },
        { label: 'Managerial risk', value: 'Allocation uncertainty and lobbying pressure. Firms may not know who gets quota rights, and firms may lobby government for favorable allocation.' },
      ],
      tables: [
        {
          id: 'ch2-table-quotas',
          chapterId: 'ch2',
          sectionId: 'ch2-5-5-quotas',
          title: 'Quota Comparison Table',
          headers: ['Quota Example', 'What It Restricts', 'Effect'],
          rows: [
            ['U.S. textile quotas on China, 2005', 'Import quantity', 'Protected U.S. textile producers'],
            ['China beef import quota, 2026', 'Import quantity', 'Protected domestic cattle industry'],
            ['Bangladesh hilsa export to India', 'Export quantity', 'Controlled export volume'],
            ['Bangladesh foreign liquor limit', 'Import share', 'Favored local manufacturers; created black-market risk'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch2-5-5-def',
          kind: 'definition',
          title: 'Definition: Quota',
          content: 'A quota is a quantitative restriction on imports or exports.',
        },
        {
          id: 'ch2-5-5-ex',
          kind: 'bangladesh',
          title: 'File Examples: U.S., China & Bangladesh Quotas',
          content: 'Exact quota figures from the lecture:',
          bullets: [
            'U.S. Textile Import Quotas, 2005: Restricted textile imports from China to protect domestic producers.',
            'China Beef Import Quotas, 2026: China set an annual beef import quota at 2.7 million metric tons for 2026 to protect its domestic cattle industry.',
            'Bangladesh hilsa export to India: The Bangladeshi government approved export of 1,200 tonnes of hilsa to India for the Durga Puja season. This is an export-quantity restriction.',
            'Foreign liquor import limit in Bangladesh, 2022: The government amended alcohol control guidelines by imposing an import limit on foreign liquor up to 40% of total demand, with the remaining 60% to be met through local manufacturers. Social clubs with 200 or more members can import 40% of total demand. Earlier, there was no limit on selling foreign liquor for bars, restaurants, or clubs. High import duty and import limitations also created a black market for foreign liquor.',
          ],
        },
      ],
      tags: ['definitions', 'tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch2-5-6-lcr',
      chapterId: 'ch2',
      kicker: 'Section 5.6',
      title: 'Local Content Requirements (LCR)',
      summary: 'Mandates a minimum amount of domestic sourcing to promote domestic value chains.',
      facts: [
        { label: 'Objective', value: 'Promote domestic value chains.' },
        { label: 'Trade-off', value: 'Compliance cost vs market access. Firms must decide whether meeting local-content rules is worth the extra cost.' },
      ],
      callouts: [
        {
          id: 'ch2-5-6-def',
          kind: 'definition',
          title: 'Definition: Local Content Requirements',
          content: 'Local content requirements mandate a minimum amount of domestic sourcing.',
        },
        {
          id: 'ch2-5-6-ex',
          kind: 'example',
          title: 'File Examples: U.S. IRA, India Electronics PLI & Brazil Oil & Gas',
          content: 'Key local-content thresholds from the lecture:',
          bullets: [
            'United States — Inflation Reduction Act, 2022: EVs qualify for a $7,500 tax credit only if at least 50% of battery components are manufactured or assembled in North America in 2023, rising to 100% by 2029.',
            'India — Electronics PLI Scheme: Smartphone manufacturers must meet increasing domestic production/value-addition thresholds to access incentives under the ₹38,000 crore Production Linked Incentive program.',
            'Brazil — Oil & Gas Sector: Offshore oil projects were required to source 55–65% of goods and services locally, with penalties for non-compliance.',
          ],
        },
        {
          id: 'ch2-5-6-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'LCRs are popular because they create local jobs and build domestic industries. But they can raise costs and make products less competitive.',
        },
      ],
      tags: ['definitions', 'examples', 'teachers-notes'],
    },
    {
      id: 'ch2-5-7-anti-dumping',
      chapterId: 'ch2',
      kicker: 'Section 5.7',
      title: 'Anti-Dumping Duties',
      summary: 'Tariffs on goods sold below fair value to prevent predatory pricing.',
      facts: [
        { label: 'Purpose', value: 'Prevent predatory pricing.' },
        { label: 'Risk', value: 'Escalation into trade disputes.' },
      ],
      callouts: [
        {
          id: 'ch2-5-7-def',
          kind: 'definition',
          title: 'Definition: Anti-Dumping Duties',
          content: 'Anti-dumping duties are tariffs on goods sold below fair value.',
        },
        {
          id: 'ch2-5-7-ex',
          kind: 'example',
          title: 'File Examples: U.S. Steel, EU Chinese EVs & India Chemicals/Steel',
          content: 'Anti-dumping actions from the lecture:',
          bullets: [
            'United States — Steel from China: The U.S. imposed anti-dumping duties exceeding 100% on certain Chinese steel products to counter below-cost pricing and protect domestic producers.',
            'European Union — Chinese Electric Vehicles, 2024: The EU imposed provisional anti-dumping duties ranging roughly from 17% to 38% on Chinese EV imports after investigating state-backed price distortions.',
            'India — Chinese Chemicals & Steel Products: India has frequently imposed anti-dumping duties ranging between 20% and over 100% on selected Chinese chemical and steel imports to prevent injury to domestic industries.',
          ],
        },
        {
          id: 'ch2-5-7-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'Dumping means selling abroad below fair value. Anti-dumping duties are defensive tariffs, but they can quickly become political trade disputes.',
        },
      ],
      tags: ['definitions', 'examples', 'teachers-notes'],
    },
    {
      id: 'ch2-5-8-sanctions',
      chapterId: 'ch2',
      kicker: 'Section 5.8',
      title: 'Sanctions',
      summary: 'Targeted trade or financial restrictions designed to influence political behavior.',
      facts: [
        { label: 'Purpose', value: 'Influence political behavior.' },
        { label: 'Business impact', value: 'Asset freezes, restricted financial access, and significant legal and monitoring costs to ensure sanctions compliance.' },
      ],
      callouts: [
        {
          id: 'ch2-5-8-def',
          kind: 'definition',
          title: 'Definition: Sanctions',
          content: 'Sanctions are targeted trade or financial restrictions.',
        },
        {
          id: 'ch2-5-8-ex',
          kind: 'example',
          title: 'File Examples: Russia, Iran & North Korea',
          content: 'Three major sanctions regimes from the lecture:',
          bullets: [
            'Russia — Post-2022 Ukraine invasion: The U.S., EU, and allies imposed financial sanctions freezing hundreds of billions of dollars in Russian central bank assets and restricting major banks from the SWIFT system.',
            'Iran — U.S. Sanctions Regime: U.S. sanctions restrict Iranian oil exports and prohibit dollar-based transactions, significantly limiting Iran’s access to global financial markets.',
            'North Korea — UN Sanctions: UN sanctions prohibit exports of coal, iron, and seafood and restrict fuel imports to curb North Korea’s nuclear program financing.',
          ],
        },
        {
          id: 'ch2-5-8-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'Sanctions are not always traditional tariffs. They often target finance, shipping, technology, and individuals. Firms need compliance teams because sanctions can create legal risk.',
        },
      ],
      tags: ['definitions', 'examples', 'teachers-notes'],
    },
    {
      id: 'ch2-5-9-embargoes',
      chapterId: 'ch2',
      kicker: 'Section 5.9',
      title: 'Embargoes',
      summary: 'A comprehensive ban on trade for political pressure and national security, creating severe market isolation.',
      facts: [
        { label: 'Purpose', value: 'Political pressure and national security.' },
        { label: 'Impact', value: 'Severe market isolation.' },
      ],
      callouts: [
        {
          id: 'ch2-5-9-def',
          kind: 'definition',
          title: 'Definition: Embargo',
          content: 'An embargo is a comprehensive ban on trade.',
        },
        {
          id: 'ch2-5-9-ex',
          kind: 'example',
          title: 'File Examples: Cuba, North Korea Arms & Syria',
          content: 'Three comprehensive embargo examples from the lecture:',
          bullets: [
            'United States–Cuba Embargo: The U.S. has maintained a comprehensive trade embargo on Cuba since 1962, broadly prohibiting most trade and financial transactions.',
            'UN Arms Embargo on North Korea: The UN prohibits the supply of weapons and military-related materials to North Korea under multiple Security Council resolutions.',
            'U.S. Comprehensive Embargo on Syria — Caesar Act: The U.S. enforces broad economic restrictions targeting trade, reconstruction, and financial dealings with the Syrian government.',
          ],
        },
        {
          id: 'ch2-5-9-tn',
          kind: 'teachers-note',
          title: 'Teacher’s Note',
          content:
            'An embargo is stronger than a tariff or quota. It is a near-total block on trade with a country.',
        },
      ],
      tags: ['definitions', 'examples', 'teachers-notes'],
    },
    {
      id: 'ch2-responses',
      chapterId: 'ch2',
      kicker: 'Section 6',
      title: 'Strategic Responses of Multinational Firms',
      summary: 'How firms respond proactively and strategically to each trade policy instrument.',
      examPriority: true,
      isBangladeshRelated: true,
      paragraphs: [
        'The lecture emphasizes that firms respond strategically to trade instruments. Here is a simple summary table:',
      ],
      tables: [
        {
          id: 'ch2-table-mnc-responses',
          chapterId: 'ch2',
          sectionId: 'ch2-responses',
          title: 'Strategic Responses of Multinational Firms',
          isMandatoryExam: true,
          headers: ['Trade Instrument', 'Likely Firm Response'],
          rows: [
            ['Tariff', 'Adjust pricing, relocate production, redesign supply chains'],
            ['Export Tariff / Ban', 'Secure alternative supply sources; lobby government; diversify markets'],
            ['Subsidy', 'Apply for incentives; invest in local R&D or production'],
            ['Quota', 'Lobby for quota allocation; diversify suppliers; manage allocation uncertainty'],
            ['Local Content Requirement', 'Increase local sourcing; redesign product; calculate compliance cost vs market access'],
            ['Anti-Dumping Duty', 'Re-price exports; shift markets; challenge through trade authorities'],
            ['Sanctions', 'Strengthen compliance; freeze assets; exit risky markets'],
            ['Embargo', 'Exit market; restructure operations; manage legal and reputational risk'],
          ],
        },
      ],
      callouts: [
        {
          id: 'ch2-resp-ex',
          kind: 'example',
          title: 'Example: Garment Exporter Facing a Higher U.S. Tariff',
          content:
            'A garment exporter facing a higher U.S. tariff may not simply “pay the tariff.” It may negotiate with buyers, shift some production to another country, change product mix, or focus on new markets. That is strategic response.',
        },
      ],
      tags: ['tables', 'examples', 'bangladesh'],
    },
    {
      id: 'ch2-case-discussion',
      chapterId: 'ch2',
      kicker: 'Section 7',
      title: 'Case Discussion: Impact of Trade Policy Instruments on Global Markets',
      summary: 'Full revision answers to Q1, Q2, and Q3 from the lecture discussion.',
      examPriority: true,
      paragraphs: [
        'The lecture ends with three discussion questions. Here are clear answers you can use for revision.',
      ],
      caseDiscussions: [
        {
          id: 'ch2-q1-case',
          question: 'Q1. How do tariffs and local content requirements jointly protect domestic industries while increasing costs for consumers in the EV market?',
          answer:
            'Tariffs make imported EVs and imported components more expensive. Local content requirements force EV makers to use more domestic battery components. Together, they protect domestic producers and battery manufacturers, but they also raise compliance and production costs. Firms often pass part of these costs to consumers, so EV prices may rise and choices may shrink.',
          example:
            'U.S. EV tax credits under the Inflation Reduction Act require North American battery components; this supports local battery chains but raises costs for firms that relied on imported components.',
        },
        {
          id: 'ch2-q2-case',
          question: 'Q2. In what ways did subsidies help U.S. firms remain competitive despite higher production costs caused by tariffs?',
          answer:
            'Subsidies lower the effective cost of investment and production. For example, the CHIPS Act provided $52.7 billion in subsidies and incentives for semiconductor manufacturing and R&D. This helps U.S. firms build domestic capacity despite higher costs. In the EV market, subsidies and tax credits can offset some cost increases caused by tariffs and local-content rules, helping domestic firms compete.',
        },
        {
          id: 'ch2-q3-case',
          question: 'Q3. How might affected countries like China strategically respond to such trade policies, based on the instruments discussed in this chapter?',
          answer: 'China could respond using several instruments from the chapter:',
          bullets: [
            'Export tariffs or export bans on critical inputs to create pressure.',
            'Subsidies to support domestic firms and exporters.',
            'Quotas to restrict imports or manage trade volumes.',
            'Anti-dumping duties against foreign goods.',
            'Local content requirements to build domestic supply chains.',
            'Sanctions or embargoes in extreme geopolitical cases.',
            'Diversification toward other markets and supply-chain redesign.',
          ],
        },
      ],
      tags: ['examples'],
    },
    {
      id: 'ch2-summary',
      chapterId: 'ch2',
      kicker: 'Section 8',
      title: 'Summary / Takeaway & Quick Recap',
      summary: 'Final exam framework: What does it do? Who gains? Who loses? How should a multinational firm respond?',
      paragraphs: [
        'Trade policy instruments are government tools that shape international business. They can protect domestic industries, raise revenue, control domestic supply, support technology, or apply political pressure. But they also create costs, uncertainty, and strategic risk for firms.',
      ],
      bulletGroups: [
        {
          label: 'Quick Recap',
          tone: 'neutral',
          items: [
            'Tariffs tax imports and protect producers but raise consumer prices.',
            'Export tariffs and bans control outgoing goods and can cause global price shocks.',
            'Subsidies support domestic competitiveness but may trigger WTO disputes.',
            'Quotas limit quantities and create allocation/lobbying risk.',
            'Local content requirements build domestic value chains but raise compliance costs.',
            'Anti-dumping duties fight below-cost pricing but risk trade disputes.',
            'Sanctions target finance and trade to influence political behavior.',
            'Embargoes are comprehensive bans that isolate markets.',
          ],
        },
      ],
      callouts: [
        {
          id: 'ch2-final-tip',
          kind: 'exam-tip',
          title: 'Final Exam-Style Takeaway',
          content:
            'Do not just memorize the definitions. For each instrument, ask: What does it do? Who gains? Who loses? How should a multinational firm respond?',
        },
      ],
      tags: ['definitions'],
    },
  ],
  flashcards: [
    {
      id: 'ch2-fc1',
      chapterId: 'ch2',
      category: 'Tariffs',
      front: 'Compare Ad Valorem, Specific, and Compound Tariffs.',
      back: 'Ad Valorem: % of good’s value (10% of $100 = $10).\nSpecific: Fixed fee per unit ($5/unit).\nCompound: Both combined (10% of value + $5/unit).',
    },
    {
      id: 'ch2-fc2',
      chapterId: 'ch2',
      category: 'Tariff Rates',
      front: 'What happened with U.S.–Bangladesh (2025) and U.S.–India (2025–2026) tariffs?',
      back: 'U.S.–Bangladesh 2025: proposed 35% mid-2025, negotiated down to 20%.\nU.S.–India: punitive peak 50% in 2025, reduced to 18% in Feb 2026 trade deal.',
    },
    {
      id: 'ch2-fc3',
      chapterId: 'ch2',
      category: 'Export Measures',
      front: 'Key figures for Indonesia Palm Oil (2022) and Nigeria Raw Shea Nut (2025)?',
      back: 'Indonesia export tariff on palm oil: up to USD 200 per metric ton.\nNigeria raw shea nut export ban: 6 months from Aug 2025 (Nigeria supplies 40% of world raw shea).',
    },
    {
      id: 'ch2-fc4',
      chapterId: 'ch2',
      category: 'Subsidies',
      front: 'Name the exact subsidy figures for U.S. CHIPS Act, EU CAP, Bangladesh RMG & Pharma.',
      back: 'U.S. CHIPS Act (2022): ~$52.7 billion.\nEU CAP: ~€50–60 billion/year.\nBangladesh RMG cash incentives: 1%–4%.\nBangladesh Pharma: ~5% for new markets + LDC TRIPS flexibilities.',
    },
    {
      id: 'ch2-fc5',
      chapterId: 'ch2',
      category: 'Quotas',
      front: 'Explain Bangladesh’s 2022 foreign liquor import limit & hilsa export quota.',
      back: 'Foreign liquor limit (2022): 40% foreign import / 60% local manufacturers (clubs with 200+ members can import 40% of demand; created black-market risk).\nHilsa export to India: 1,200 tonnes approved for Durga Puja.',
    },
    {
      id: 'ch2-fc6',
      chapterId: 'ch2',
      category: 'LCR',
      front: 'What are the exact LCR rules in the U.S. IRA (2022), India PLI, and Brazil Oil & Gas?',
      back: 'U.S. IRA: $7,500 EV tax credit requiring ≥50% North American battery components in 2023, rising to 100% by 2029.\nIndia Electronics PLI: ₹38,000 crore incentive program.\nBrazil Oil & Gas: 55–65% local sourcing.',
    },
    {
      id: 'ch2-fc7',
      chapterId: 'ch2',
      category: 'Anti-Dumping',
      front: 'Give the exact anti-dumping duty percentages for U.S., EU, and India.',
      back: 'U.S. Chinese steel: >100%.\nEU Chinese EVs (2024): ~17% to 38% (provisional).\nIndia Chinese chemicals & steel: 20% to >100%.',
    },
    {
      id: 'ch2-fc8',
      chapterId: 'ch2',
      category: 'Sanctions vs Embargoes',
      front: 'Distinguish Sanctions from Embargoes with lecture examples.',
      back: 'Sanctions: targeted trade/financial restrictions (Russia SWIFT/assets post-2022, Iran oil/dollar, UN North Korea coal/iron/seafood/fuel).\nEmbargoes: comprehensive trade ban (U.S.–Cuba since 1962, UN North Korea Arms, U.S. Syria Caesar Act).',
    },
  ],
  quiz: [
    {
      id: 'ch2-q1',
      chapterId: 'ch2',
      question: 'Under the U.S. Inflation Reduction Act (2022), EVs qualify for a $7,500 tax credit if North American battery components are at least:',
      options: [
        '40% in 2023, rising to 80% by 2030',
        '50% in 2023, rising to 100% by 2029',
        '55–65% across all offshore projects',
        '75% immediately with a $16/hr labor rule',
      ],
      correctIndex: 1,
      explanation:
        'The U.S. IRA (2022) requires ≥50% of EV battery components to be made/assembled in North America in 2023, rising to 100% by 2029.',
    },
    {
      id: 'ch2-q2',
      chapterId: 'ch2',
      question: 'What was the peak export tariff Indonesia imposed on palm oil in 2022?',
      options: ['USD 50 per metric ton', 'USD 100 per metric ton', 'USD 200 per metric ton', 'USD 350 per metric ton'],
      correctIndex: 2,
      explanation:
        'Indonesia imposed export tariffs up to USD 200 per metric ton at its peak in 2022 to control domestic cooking-oil prices.',
    },
    {
      id: 'ch2-q3',
      chapterId: 'ch2',
      question: 'Which share of the world’s raw shea nuts does Nigeria supply (context for its Aug 2025 6-month export ban)?',
      options: ['20%', '30%', '40%', '60%'],
      correctIndex: 2,
      explanation:
        'Nigeria supplies 40% of the world’s raw shea and banned raw shea nut exports for six months starting August 2025 to promote local processing.',
    },
    {
      id: 'ch2-q4',
      chapterId: 'ch2',
      question: 'What provisional anti-dumping duties did the EU impose on Chinese EV imports in 2024?',
      options: ['5% to 12%', '17% to 38%', '50% to 75%', 'Exceeding 100%'],
      correctIndex: 1,
      explanation:
        'The EU imposed provisional anti-dumping duties ranging roughly from 17% to 38% on Chinese EV imports in 2024.',
    },
    {
      id: 'ch2-q5',
      chapterId: 'ch2',
      question: 'Under Bangladesh’s 2022 foreign liquor import guideline, what percentage must be met by local manufacturers?',
      options: ['40%', '50%', '60%', '75%'],
      correctIndex: 2,
      explanation:
        'Foreign liquor imports were limited to up to 40% of total demand, with the remaining 60% met through local manufacturers (clubs with 200+ members can import 40%).',
    },
  ],
};
