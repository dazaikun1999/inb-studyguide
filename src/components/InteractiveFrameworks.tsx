import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldAlert, Sliders, Target } from 'lucide-react';

type FrameworkTab = 'entry' | 'matrix' | 'rings' | 'policy';

interface EntryModeData {
  id: string;
  name: string;
  control: number;
  investment: number;
  risk: number;
  speed: number;
  simpleMeaning: string;
  tradeOff: string;
  example: string;
}

const ENTRY_MODES: EntryModeData[] = [
  {
    id: 'exporting',
    name: 'Exporting',
    control: 25,
    investment: 20,
    risk: 25,
    speed: 85,
    simpleMeaning: 'Make at home, sell abroad (Direct or Indirect).',
    tradeOff: 'Low risk and low cost, but low control plus shipping costs and tariffs.',
    example: 'Tesla exporting vehicles directly to Europe; small Bangladeshi garment maker using an export agent.',
  },
  {
    id: 'licensing',
    name: 'Licensing',
    control: 45,
    investment: 35,
    risk: 45,
    speed: 90,
    simpleMeaning: 'Grant IP rights (brand, patent, tech, trademark) for royalties.',
    tradeOff: 'Fast expansion and avoids trade barriers, but risks IP leakage and lower quality control.',
    example: 'Disney licensing characters worldwide in exchange for royalties.',
  },
  {
    id: 'franchising',
    name: 'Franchising',
    control: 60,
    investment: 45,
    risk: 50,
    speed: 85,
    simpleMeaning: 'License brand AND business model with strict operating rules.',
    tradeOff: 'Fast expansion with lower financial risk, but quality control across outlets is difficult.',
    example: 'McDonald’s, KFC, Starbucks; Café Amazon in Bangladesh (Bashundhara Group & PTT OR).',
  },
  {
    id: 'jv',
    name: 'Joint Venture',
    control: 70,
    investment: 68,
    risk: 60,
    speed: 60,
    simpleMeaning: 'Two or more firms jointly own a new business.',
    tradeOff: 'Gains local market knowledge and shared investment risk, but risks partner conflict.',
    example: 'Unilever Bangladesh (39.25% govt / 60.75% Unilever), Starbucks–Tata, Samsung–Fair Electronics, Hero–Honda, Maruti–Suzuki, Grameen UNIQLO Café.',
  },
  {
    id: 'wos',
    name: 'Wholly Owned Subsidiary',
    control: 100,
    investment: 95,
    risk: 92,
    speed: 35,
    simpleMeaning: 'Own 100% of foreign operations via Greenfield or Acquisition.',
    tradeOff: 'Full control over operations & secret technology, but high cost and high risk.',
    example: 'Facebook → Instagram (2012) & WhatsApp (2014), Microsoft → LinkedIn (2016), Marvel → Disney, Banglalink → Global Telecom Holding, Walton (40+ countries).',
  },
];

const MATRIX_QUADRANTS = [
  {
    id: 'global-std',
    title: 'Global Standardization',
    cost: 'High',
    local: 'Low',
    color: 'bg-[#C6F1DA] dark:bg-[#1D352B]',
    summary: 'Aim for global cost leadership with highly standardized products, centralized production, and economies of scale.',
    whenToUse: 'Customers everywhere want the same basic product and price is the main battleground.',
    examples: ['Apple iPhones (same core design & iOS globally)', 'Google services & Facebook platform'],
  },
  {
    id: 'transnational',
    title: 'Transnational Strategy',
    cost: 'High',
    local: 'High',
    color: 'bg-[#DDD4FC] dark:bg-[#28233D]',
    summary: 'The ultimate balancing act: combine global efficiency (low cost) with local responsiveness simultaneously.',
    whenToUse: 'Global coordination, sharing knowledge across subsidiaries, and dual cost + adaptation pressure.',
    examples: ['Samsung (standardized chips/screens + local tweaks)', 'Netflix (global platform + local-language shows)', 'Caterpillar (standard engines + local attachments)'],
  },
  {
    id: 'international',
    title: 'International Strategy',
    cost: 'Low',
    local: 'Low',
    color: 'bg-[#F6D7B0] dark:bg-[#382B1E]',
    summary: 'Take products developed in the home market and sell them abroad with minimal adaptation; decisions flow from HQ.',
    whenToUse: 'Foreign customers want essentially the same offering as home customers.',
    examples: ['Miniso (cute stationery & household items globally)', 'The Body Shop (standard ethical beauty range)'],
  },
  {
    id: 'localization',
    title: 'Localization Strategy',
    cost: 'Low',
    local: 'High',
    color: 'bg-[#F7C6C7] dark:bg-[#3A2327]',
    summary: 'Adapt products and operations heavily to match local tastes, culture, and regulations.',
    whenToUse: 'Strong cultural alignment is essential, even though operational costs are higher.',
    examples: ['McDonald’s (McSpicy Paneer in India)', 'Starbucks & Domino’s', 'Gloria Jean’s Coffee in Bangladesh'],
  },
];

const INTEGRATION_RINGS = [
  {
    level: 5,
    name: 'Political Union',
    short: 'Central political authority',
    features: 'A central political authority coordinates the economic, social, and foreign policy of member states.',
    example: 'Theoretical end-goal; the EU is moving toward closer political coordination.',
    realCase: 'Full coordination of law, foreign affairs, and governance across states.',
    radiusClass: 'w-[300px] h-[300px] sm:w-[340px] sm:h-[340px]',
    color: 'bg-[#F7C6C7]/55 dark:bg-[#3A2327]/70 border-[#D98286]/60',
  },
  {
    level: 4,
    name: 'Economic Union',
    short: 'Common currency & fiscal policy',
    features: 'Free flow of products and factors + common external policy + common currency, harmonized tax rates, and common monetary & fiscal policy.',
    example: 'European Union (EU — 27 member states).',
    realCase: 'A French student can study in Germany, use Euros to buy groceries, and work in Spain without customs checks or currency exchange fees.',
    radiusClass: 'w-[244px] h-[244px] sm:w-[276px] sm:h-[276px]',
    color: 'bg-[#DDD4FC]/70 dark:bg-[#28233D]/85 border-[#A695E8]/70',
  },
  {
    level: 3,
    name: 'Common Market',
    short: 'Free labor & capital movement',
    features: 'No internal barriers + common external policy + free movement of factors of production (people can work and capital can invest freely).',
    example: 'MERCOSUR (Brazil, Argentina, Paraguay, Uruguay).',
    realCase: 'A Brazilian engineer can move to Argentina and work without needing a special work visa.',
    radiusClass: 'w-[190px] h-[190px] sm:w-[214px] sm:h-[214px]',
    color: 'bg-[#C6F1DA]/80 dark:bg-[#1D352B]/90 border-[#6EC496]/70',
  },
  {
    level: 2,
    name: 'Customs Union',
    short: 'Common external tariff',
    features: 'Eliminates internal trade barriers plus adopts a common external trade policy (all members charge the same tariff to non-members).',
    example: 'Andean Pact (Bolivia, Colombia, Ecuador, Peru).',
    realCase: 'All members apply identical tariffs on goods entering from outside the pact.',
    radiusClass: 'w-[136px] h-[136px] sm:w-[152px] sm:h-[152px]',
    color: 'bg-[#F6D7B0]/85 dark:bg-[#382B1E]/95 border-[#D9A468]/70',
  },
  {
    level: 1,
    name: 'Free Trade Area',
    short: 'No internal barriers',
    features: 'Eliminates all tariff and non-tariff barriers to goods and services among members, but each member keeps its own external tariffs against outsiders.',
    example: 'EFTA (Iceland, Liechtenstein, Norway, Switzerland), USMCA (USA, Mexico, Canada), & RCEP (15 nations).',
    realCase: 'In EFTA, Norway trades freely with Iceland, but sets its own tariff on Chinese cars.',
    radiusClass: 'w-[84px] h-[84px] sm:w-[94px] sm:h-[94px]',
    color: 'bg-white dark:bg-[#141413] border-[#141413] dark:border-[#F3EFE9]',
  },
];

const TRADE_INSTRUMENTS = [
  {
    id: 'tariffs',
    name: 'Tariffs',
    definition: 'Tax imposed on imported goods (Ad Valorem, Specific, or Compound).',
    mechanism: 'Raises the domestic price of imported goods to protect domestic producers and generate government revenue.',
    gains: 'Domestic producers & government (tax revenue).',
    loses: 'Consumers (higher prices) & foreign exporters.',
    mncResponse: 'Adjust pricing, relocate production, redesign supply chains.',
    example: 'U.S.–Bangladesh 2025 (35% proposed → 20% negotiated); U.S.–India (50% peak 2025 → 18% Feb 2026).',
  },
  {
    id: 'export-tariffs',
    name: 'Export Tariffs',
    definition: 'Tax imposed on exported goods.',
    mechanism: 'Keeps important products at home to control domestic supply, prevent inflation, and raise revenue.',
    gains: 'Domestic consumers (lower local prices) & government revenue.',
    loses: 'Domestic exporters & foreign buyers (global price volatility).',
    mncResponse: 'Secure alternative supply sources; lobby government; diversify markets.',
    example: 'Indonesia Palm Oil 2022 — export levy up to USD 200 per metric ton at peak.',
  },
  {
    id: 'export-bans',
    name: 'Export Bans',
    definition: 'Restriction or complete prohibition on exports.',
    mechanism: 'Directly secures domestic availability during droughts, wars, or local industrialization drives.',
    gains: 'Domestic consumers / local processors.',
    loses: 'Importing countries (global supply shocks & price spikes).',
    mncResponse: 'Secure alternative supply sources; lobby government; diversify markets.',
    example: 'India Wheat (2022); Russia Wheat (2010); Nigeria Raw Shea Nut (6 months Aug 2025; 40% world raw shea).',
  },
  {
    id: 'subsidies',
    name: 'Subsidies',
    definition: 'Government financial support (export, production, or R&D subsidies).',
    mechanism: 'Lowers effective production/investment costs so domestic firms become more competitive globally.',
    gains: 'Subsidized domestic firms & strategic tech/export sectors.',
    loses: 'Taxpayers & competing foreign firms (may trigger WTO disputes).',
    mncResponse: 'Apply for incentives; invest in local R&D or production.',
    example: 'U.S. CHIPS Act ($52.7B); EU CAP (€50–60B/yr); Bangladesh RMG (1%–4%) & Pharma (~5% + LDC TRIPS).',
  },
  {
    id: 'quotas',
    name: 'Quotas',
    definition: 'Quantitative limit on imports or exports.',
    mechanism: 'Caps physical volume or market share, raising prices and creating allocation uncertainty.',
    gains: 'Protected domestic producers & quota-rights holders.',
    loses: 'Consumers (higher prices), excluded exporters, black-market risk.',
    mncResponse: 'Lobby for quota allocation; diversify suppliers; manage allocation uncertainty.',
    example: 'U.S. textile quota on China (2005); China beef quota (2.7M metric tons 2026); Bangladesh hilsa (1,200 tonnes) & liquor limit (40% import / 60% local).',
  },
  {
    id: 'lcr',
    name: 'Local Content Requirements',
    definition: 'Mandate requiring a minimum percentage of domestic sourcing.',
    mechanism: 'Forces firms to buy local parts/services to qualify for incentives or avoid penalties.',
    gains: 'Local suppliers, jobs & domestic value chains.',
    loses: 'Firms facing higher compliance costs & consumers paying higher prices.',
    mncResponse: 'Increase local sourcing; redesign product; calculate compliance cost vs market access.',
    example: 'U.S. IRA 2022 ($7,500 EV credit; 50% → 100% by 2029); India Electronics PLI (₹38,000 crore); Brazil Oil & Gas (55–65%).',
  },
  {
    id: 'anti-dumping',
    name: 'Anti-Dumping Duties',
    definition: 'Defensive tariffs on goods sold abroad below fair value.',
    mechanism: 'Counters predatory pricing and state-backed price distortions.',
    gains: 'Domestic manufacturers facing below-cost foreign rivals.',
    loses: 'Consumers & targeted foreign exporters (risk of trade dispute escalation).',
    mncResponse: 'Re-price exports; shift markets; challenge through trade authorities.',
    example: 'U.S. Chinese steel (>100%); EU Chinese EVs 2024 (17%–38%); India chemicals & steel (20% to >100%).',
  },
  {
    id: 'sanctions',
    name: 'Sanctions',
    definition: 'Targeted trade or financial restrictions.',
    mechanism: 'Freezes assets, restricts SWIFT/dollar access, and limits strategic exports to influence political behavior.',
    gains: 'Geopolitical leverage for sanctioning coalition.',
    loses: 'Targeted state/firms & MNCs facing heavy compliance costs and legal risk.',
    mncResponse: 'Strengthen compliance; freeze assets; exit risky markets.',
    example: 'Russia (post-2022 SWIFT & central bank assets); Iran (oil & dollar ban); UN North Korea (coal, iron, seafood, fuel).',
  },
  {
    id: 'embargoes',
    name: 'Embargoes',
    definition: 'Comprehensive, near-total ban on trade.',
    mechanism: 'Severe market isolation for political pressure and national security.',
    gains: 'Strategic political signaling.',
    loses: 'Virtually all trade & financial participants (severe isolation).',
    mncResponse: 'Exit market; restructure operations; manage legal and reputational risk.',
    example: 'U.S.–Cuba since 1962; UN Arms Embargo on North Korea; U.S. Syria Caesar Act.',
  },
];

export const InteractiveFrameworks: React.FC = () => {
  const [tab, setTab] = useState<FrameworkTab>('entry');

  // Entry Mode Explorer sliders
  const [desiredControl, setDesiredControl] = useState(65);
  const [riskTolerance, setRiskTolerance] = useState(55);
  const [selectedModeId, setSelectedModeId] = useState<string>('jv');

  // Matrix selection
  const [selectedQuadrantId, setSelectedQuadrantId] = useState<string>('transnational');

  // Integration ring selection
  const [selectedLevel, setSelectedLevel] = useState<number>(4);

  // Trade policy simulator
  const [selectedInstrumentId, setSelectedInstrumentId] = useState<string>('tariffs');

  const recommendedMode = useMemo(() => {
    let best = ENTRY_MODES[0];
    let bestScore = Infinity;
    for (const mode of ENTRY_MODES) {
      const dist =
        Math.abs(mode.control - desiredControl) * 1.2 +
        Math.abs(mode.risk - riskTolerance);
      if (dist < bestScore) {
        bestScore = dist;
        best = mode;
      }
    }
    return best;
  }, [desiredControl, riskTolerance]);

  const activeMode =
    ENTRY_MODES.find((m) => m.id === selectedModeId) ?? recommendedMode;
  const activeQuadrant =
    MATRIX_QUADRANTS.find((q) => q.id === selectedQuadrantId) ?? MATRIX_QUADRANTS[1];
  const activeRing =
    INTEGRATION_RINGS.find((r) => r.level === selectedLevel) ?? INTEGRATION_RINGS[1];
  const activeInstrument =
    TRADE_INSTRUMENTS.find((i) => i.id === selectedInstrumentId) ?? TRADE_INSTRUMENTS[0];

  const TABS: { id: FrameworkTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'entry', label: 'Entry Mode Trade-Off', icon: Sliders },
    { id: 'matrix', label: '2×2 IB Strategy Matrix', icon: Target },
    { id: 'rings', label: '5 Integration Rings', icon: Layers },
    { id: 'policy', label: 'Trade Policy Simulator', icon: ShieldAlert },
  ];

  return (
    <div className="flex flex-col gap-6 animate-rise-in">
      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              tab === id
                ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                : 'bg-[#F2EDE6] dark:bg-[#1E222B] text-[#5C5852] dark:text-[#B9B3A9] hover:text-[#141413] dark:hover:text-[#F3EFE9]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* 1. Entry Mode Trade-Off Explorer */}
      {tab === 'entry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-[#FDECEC] dark:bg-[#2F1E22] p-6 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold text-[#A34248] dark:text-[#E29094] mb-1">
                Chapter 1 · Interactive Explorer
              </p>
              <h3 className="font-display text-xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                Match Your Strategy to an Entry Mode
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]">
                  <span>Desired Control</span>
                  <span className="tabular-nums font-mono">{desiredControl}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={desiredControl}
                  onChange={(e) => {
                    setDesiredControl(Number(e.target.value));
                  }}
                  className="accent-[#141413] dark:accent-[#F7C6C7] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-semibold text-[#141413] dark:text-[#F3EFE9]">
                  <span>Investment & Risk Tolerance</span>
                  <span className="tabular-nums font-mono">{riskTolerance}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={riskTolerance}
                  onChange={(e) => {
                    setRiskTolerance(Number(e.target.value));
                  }}
                  className="accent-[#141413] dark:accent-[#F7C6C7] cursor-pointer"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => setSelectedModeId(recommendedMode.id)}
              className="rounded-2xl bg-white dark:bg-[#1C2029] p-4 text-left shadow-sm hover:scale-[1.01] transition-transform cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#A34248] dark:text-[#E29094] mb-1">
                <span>Best Match for Sliders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <p className="font-display text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                {recommendedMode.name}
              </p>
              <p className="text-xs text-[#5C5852] dark:text-[#A9A399] mt-1">
                {recommendedMode.simpleMeaning}
              </p>
            </button>

            <div className="flex flex-wrap gap-2 mt-auto">
              {ENTRY_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedModeId(m.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeMode.id === m.id
                      ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                      : 'bg-white/80 dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] hover:bg-white'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1C2029] border border-black/[0.06] dark:border-white/[0.08] p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
                  {activeMode.name}
                </h4>
                <p className="text-sm text-[#5C5852] dark:text-[#B9B3A9] mt-1">
                  {activeMode.simpleMeaning}
                </p>
              </div>
              {activeMode.id === recommendedMode.id && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6FAEF] dark:bg-[#1D352B] text-[#1B6B44] dark:text-[#7BD0A2] px-3 py-1 text-xs font-semibold whitespace-nowrap">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Recommended
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Control Over Operations', value: activeMode.control, color: '#F7C6C7' },
                { label: 'Financial Investment', value: activeMode.investment, color: '#F6D7B0' },
                { label: 'Risk Exposure', value: activeMode.risk, color: '#DDD4FC' },
                { label: 'Speed of Entry', value: activeMode.speed, color: '#C6F1DA' },
              ].map((metric) => (
                <div key={metric.label} className="rounded-2xl bg-[#FAF8F5] dark:bg-[#232833] p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#141413] dark:text-[#F3EFE9] mb-2">
                    <span>{metric.label}</span>
                    <span className="font-mono tabular-nums">{metric.value}%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
              <div className="rounded-2xl bg-[#FEF2E2] dark:bg-[#382B1E] p-4">
                <p className="text-xs font-bold text-[#8E5718] dark:text-[#E2B074] mb-1">
                  Strategic Trade-Off
                </p>
                <p className="text-xs text-[#3A3733] dark:text-[#EAE3D9] leading-relaxed">
                  {activeMode.tradeOff}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0ECFE] dark:bg-[#28233D] p-4">
                <p className="text-xs font-bold text-[#5A42AD] dark:text-[#C5B8F5] mb-1">
                  Lecture Examples
                </p>
                <p className="text-xs text-[#3A3733] dark:text-[#EAE3D9] leading-relaxed">
                  {activeMode.example}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Interactive 2×2 IB Strategy Matrix */}
      {tab === 'matrix' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1C2029] border border-black/[0.06] dark:border-white/[0.08] p-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5C5852] dark:text-[#A9A399] mb-3 px-2">
              <span>↑ High Cost Reduction Pressure</span>
              <span>Local Responsiveness →</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {MATRIX_QUADRANTS.map((q) => {
                const active = q.id === activeQuadrant.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSelectedQuadrantId(q.id)}
                    className={`rounded-3xl p-5 text-left transition-all duration-200 cursor-pointer min-h-[150px] flex flex-col justify-between ${
                      q.color
                    } ${
                      active
                        ? 'ring-2 ring-[#141413] dark:ring-[#F3EFE9] scale-[1.01] shadow-md'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      <span className="bg-white/90 dark:bg-[#141413]/85 text-[#141413] dark:text-[#F3EFE9] rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        Cost: {q.cost}
                      </span>
                      <span className="bg-white/90 dark:bg-[#141413]/85 text-[#141413] dark:text-[#F3EFE9] rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        Local: {q.local}
                      </span>
                    </div>
                    <div className="mt-4">
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#141413] dark:text-[#F3EFE9]">
                        {q.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#5C5852] dark:text-[#A9A399] mt-3 px-2">
              <span>↓ Low Cost Reduction Pressure</span>
              <span>Low → High Local Adaptation</span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#E6FAEF] dark:bg-[#1D352B] p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-3 py-1 text-xs font-semibold">
                Cost: {activeQuadrant.cost}
              </span>
              <span className="bg-white dark:bg-[#141413] text-[#141413] dark:text-[#F3EFE9] rounded-full px-3 py-1 text-xs font-semibold">
                Local: {activeQuadrant.local}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]">
              {activeQuadrant.title}
            </h3>
            <p className="text-sm text-[#2A332E] dark:text-[#E0EFE6] leading-relaxed">
              {activeQuadrant.summary}
            </p>
            <div className="rounded-2xl bg-white/85 dark:bg-[#141413]/50 p-4">
              <p className="text-xs font-bold text-[#1B6B44] dark:text-[#7BD0A2] mb-1">
                When to Use
              </p>
              <p className="text-xs text-[#3A3733] dark:text-[#D5CFC6] leading-relaxed">
                {activeQuadrant.whenToUse}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 dark:bg-[#141413]/50 p-4 mt-auto">
              <p className="text-xs font-bold text-[#1B6B44] dark:text-[#7BD0A2] mb-2">
                Exact Lecture Examples
              </p>
              <ul className="space-y-1.5 text-xs text-[#141413] dark:text-[#F3EFE9]">
                {activeQuadrant.examples.map((ex, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#258758] dark:bg-[#7BD0A2] shrink-0" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 3. Interactive 5 Levels of Economic Integration Concentric Rings */}
      {tab === 'rings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#1C2029] border border-black/[0.06] dark:border-white/[0.08] p-6 flex flex-col items-center justify-center min-h-[380px]">
            <p className="text-xs font-semibold text-[#5C5852] dark:text-[#A9A399] mb-4">
              Click any concentric ring (1 = lowest, 5 = highest integration)
            </p>
            <div className="relative flex items-center justify-center w-[310px] h-[310px] sm:w-[350px] sm:h-[350px]">
              {INTEGRATION_RINGS.map((ring) => {
                const isSelected = ring.level === activeRing.level;
                return (
                  <button
                    key={ring.level}
                    type="button"
                    onClick={() => setSelectedLevel(ring.level)}
                    aria-label={`Level ${ring.level}: ${ring.name}`}
                    className={`absolute rounded-full border-2 flex items-start justify-center pt-2.5 transition-all duration-200 cursor-pointer ${
                      ring.radiusClass
                    } ${ring.color} ${
                      isSelected
                        ? 'ring-4 ring-[#141413]/25 dark:ring-[#F3EFE9]/35 scale-[1.02] shadow-md'
                        : 'hover:brightness-95'
                    }`}
                  >
                    {ring.level > 1 && (
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#141413] dark:text-[#F3EFE9] px-2">
                        {ring.level}. {ring.name.split(' ')[0]}
                      </span>
                    )}
                    {ring.level === 1 && (
                      <span className="mt-4 text-[10px] font-bold text-[#141413] dark:text-[#F3EFE9] text-center leading-tight">
                        1. FTA
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#F0ECFE] dark:bg-[#28233D] p-6 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer tabular-nums ${
                    activeRing.level === lvl
                      ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413]'
                      : 'bg-white/80 dark:bg-[#1C2029] text-[#141413] dark:text-[#F3EFE9]'
                  }`}
                >
                  Level {lvl}
                </button>
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#5A42AD] dark:text-[#C5B8F5]">
                Level {activeRing.level} of 5 · {activeRing.short}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9] mt-0.5">
                {activeRing.name}
              </h3>
            </div>

            <div className="rounded-2xl bg-white/85 dark:bg-[#141413]/45 p-4">
              <p className="text-xs font-bold text-[#5A42AD] dark:text-[#C5B8F5] mb-1">
                Key Features
              </p>
              <p className="text-sm text-[#141413] dark:text-[#F3EFE9] leading-relaxed">
                {activeRing.features}
              </p>
            </div>

            <div className="rounded-2xl bg-white/85 dark:bg-[#141413]/45 p-4">
              <p className="text-xs font-bold text-[#5A42AD] dark:text-[#C5B8F5] mb-1">
                Blocs at This Level
              </p>
              <p className="text-sm font-semibold text-[#141413] dark:text-[#F3EFE9]">
                {activeRing.example}
              </p>
            </div>

            <div className="rounded-2xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] p-4 mt-auto">
              <p className="text-xs font-semibold opacity-75 mb-1">Real-World Example</p>
              <p className="text-sm leading-relaxed">{activeRing.realCase}</p>
            </div>
          </div>
        </div>
      )}

      {/* 4. Trade Policy Impact Simulator */}
      {tab === 'policy' && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {TRADE_INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                onClick={() => setSelectedInstrumentId(inst.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeInstrument.id === inst.id
                    ? 'bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] shadow-sm'
                    : 'bg-[#FEF2E2] dark:bg-[#382B1E] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#F6D7B0] dark:hover:bg-[#493725]'
                }`}
              >
                {inst.name}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#FEF2E2] dark:bg-[#2F241A] p-6 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold text-[#8E5718] dark:text-[#E2B074]">
                Chapter 2 · Trade Policy Simulator (9 Instruments)
              </p>
              <h3 className="font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9] mt-0.5">
                {activeInstrument.name}
              </h3>
              <p className="text-sm text-[#3A3733] dark:text-[#EAE3D9] mt-1">
                {activeInstrument.definition}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#1C2029] p-4">
                <p className="text-xs font-bold text-[#8E5718] dark:text-[#E2B074] mb-1.5">
                  Mechanism
                </p>
                <p className="text-xs text-[#3A3733] dark:text-[#D5CFC6] leading-relaxed">
                  {activeInstrument.mechanism}
                </p>
              </div>
              <div className="rounded-2xl bg-[#E6FAEF] dark:bg-[#1D352B] p-4">
                <p className="text-xs font-bold text-[#1B6B44] dark:text-[#7BD0A2] mb-1.5">
                  Who Gains
                </p>
                <p className="text-xs text-[#141413] dark:text-[#E0EFE6] leading-relaxed">
                  {activeInstrument.gains}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FDECEC] dark:bg-[#3A2327] p-4">
                <p className="text-xs font-bold text-[#A34248] dark:text-[#E29094] mb-1.5">
                  Who Loses / Risk
                </p>
                <p className="text-xs text-[#141413] dark:text-[#F3DFDF] leading-relaxed">
                  {activeInstrument.loses}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0ECFE] dark:bg-[#28233D] p-4">
                <p className="text-xs font-bold text-[#5A42AD] dark:text-[#C5B8F5] mb-1.5">
                  MNC Strategic Response
                </p>
                <p className="text-xs text-[#141413] dark:text-[#E8E2FC] leading-relaxed">
                  {activeInstrument.mncResponse}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] p-4">
              <p className="text-xs font-semibold opacity-75 mb-1">Exact Lecture Examples</p>
              <p className="text-sm leading-relaxed tabular-nums">{activeInstrument.example}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
