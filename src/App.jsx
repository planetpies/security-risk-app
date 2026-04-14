import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'security-risk-app-reviews-v1';

const defaultReviews = [
  {
    id: '1',
    name: 'FET ASI One Model',
    category: 'AI / Agent App',
    purpose: 'Model interaction and experimentation',
    website: 'https://example.com',
    score: 58,
    ownershipKnown: 55,
    privacyClarity: 45,
    dataSharingRisk: 52,
    walletRisk: 70,
    reputationRisk: 60,
    notes:
      'Moderate caution. Ownership and purpose appear partially knowable, but wallet linkage and unclear data-sharing language raise the overall risk profile.',
    verdict: 'Manageable with caution'
  },
  {
    id: '2',
    name: 'Generic AI Note Tool',
    category: 'AI SaaS',
    purpose: 'Prompting and note summarisation',
    website: 'https://example.com',
    score: 81,
    ownershipKnown: 84,
    privacyClarity: 78,
    dataSharingRisk: 74,
    walletRisk: 92,
    reputationRisk: 77,
    notes:
      'Reasonable for light use. No wallet permissions, clear policy language, and lower direct financial risk.',
    verdict: 'Safe viable'
  },
  {
    id: '3',
    name: 'Unknown Wallet Extension',
    category: 'Web3 Extension',
    purpose: 'Wallet connection and token approvals',
    website: 'https://example.com',
    score: 24,
    ownershipKnown: 18,
    privacyClarity: 25,
    dataSharingRisk: 20,
    walletRisk: 12,
    reputationRisk: 28,
    notes:
      'Avoid. Opaque operator profile, weak policy language, and high wallet interaction risk.',
    verdict: 'Do not use'
  }
];

const bandLabels = [
  { label: 'Do not use', max: 20 },
  { label: 'High caution', max: 40 },
  { label: 'Use with caution', max: 60 },
  { label: 'Manageable', max: 80 },
  { label: 'Safe viable', max: 100 }
];

function getBand(score) {
  return bandLabels.find((item) => score <= item.max)?.label ?? 'Unknown';
}

function scoreToHue(score) {
  return Math.round((score / 100) * 120);
}

function RiskMeter({ score }) {
  const left = `${score}%`;
  return (
    <div>
      <div className="meter-label-row">
        <span>DO NOT USE</span>
        <span>SAFE VIABLE</span>
      </div>
      <div className="meter-track">
        <div className="meter-pin" style={{ left }}>
          <div className="meter-pin-dot" />
          <div className="meter-pin-score">{score}</div>
        </div>
      </div>
      <div className="band-chip" style={{ borderColor: `hsl(${scoreToHue(score)} 70% 45%)` }}>
        {getBand(score)}
      </div>
    </div>
  );
}

function FactorBar({ label, value }) {
  return (
    <div className="factor-row">
      <div className="factor-head">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="factor-track">
        <div
          className="factor-fill"
          style={{ width: `${value}%`, background: `hsl(${scoreToHue(value)} 75% 45%)` }}
        />
      </div>
    </div>
  );
}

function SummaryCard({ review }) {
  const factors = [
    ['Ownership known', review.ownershipKnown],
    ['Privacy clarity', review.privacyClarity],
    ['Data sharing safety', review.dataSharingRisk],
    ['Wallet / permissions safety', review.walletRisk],
    ['Reputation / intent', review.reputationRisk]
  ];

  return (
    <section className="card summary-card">
      <div className="summary-top">
        <div>
          <p className="eyebrow">Live assessment</p>
          <h2>{review.name}</h2>
          <p className="muted">{review.category} · {review.purpose}</p>
        </div>
        <div className="score-badge" style={{ borderColor: `hsl(${scoreToHue(review.score)} 75% 42%)` }}>
          <span>Overall</span>
          <strong>{review.score}/100</strong>
        </div>
      </div>

      <RiskMeter score={review.score} />

      <div className="summary-grid">
        <div>
          <h3>Assessment summary</h3>
          <p className="notes">{review.notes}</p>
          <div className="meta-grid">
            <div>
              <span className="meta-label">Verdict</span>
              <strong>{review.verdict || getBand(review.score)}</strong>
            </div>
            <div>
              <span className="meta-label">Website</span>
              <strong>{review.website || 'Not added'}</strong>
            </div>
          </div>
        </div>
        <div>
          <h3>Risk dimensions</h3>
          <div className="factor-stack">
            {factors.map(([label, value]) => (
              <FactorBar key={label} label={label} value={value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewList({ reviews, activeId, setActiveId }) {
  return (
    <section className="card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Review library</p>
          <h3>Tracked tools</h3>
        </div>
        <span className="pill">{reviews.length} items</span>
      </div>
      <div className="review-list">
        {reviews.map((review) => (
          <button
            key={review.id}
            className={`review-item ${review.id === activeId ? 'active' : ''}`}
            onClick={() => setActiveId(review.id)}
          >
            <div>
              <strong>{review.name}</strong>
              <p>{review.category}</p>
            </div>
            <div className="mini-score" style={{ color: `hsl(${scoreToHue(review.score)} 75% 38%)` }}>
              {review.score}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function AddReviewForm({ onAdd }) {
  const [form, setForm] = useState({
    name: '',
    category: 'AI app',
    purpose: '',
    website: '',
    notes: '',
    ownershipKnown: 50,
    privacyClarity: 50,
    dataSharingRisk: 50,
    walletRisk: 50,
    reputationRisk: 50
  });

  const computedScore = Math.round(
    (Number(form.ownershipKnown) +
      Number(form.privacyClarity) +
      Number(form.dataSharingRisk) +
      Number(form.walletRisk) +
      Number(form.reputationRisk)) /
      5
  );

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submitForm(event) {
    event.preventDefault();
    if (!form.name.trim()) return;

    onAdd({
      ...form,
      id: crypto.randomUUID(),
      score: computedScore,
      verdict: getBand(computedScore)
    });

    setForm({
      name: '',
      category: 'AI app',
      purpose: '',
      website: '',
      notes: '',
      ownershipKnown: 50,
      privacyClarity: 50,
      dataSharingRisk: 50,
      walletRisk: 50,
      reputationRisk: 50
    });
  }

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <p className="eyebrow">New entry</p>
          <h3>Add an app review</h3>
        </div>
        <div className="pill">Live score: {computedScore}</div>
      </div>

      <form className="form-grid" onSubmit={submitForm}>
        <label>
          App name
          <input value={form.name} onChange={(e) => updateField('name', e.target.value)} placeholder="e.g. FET ASI One" />
        </label>
        <label>
          Category
          <input value={form.category} onChange={(e) => updateField('category', e.target.value)} placeholder="AI app / wallet / extension" />
        </label>
        <label className="full">
          Purpose
          <input value={form.purpose} onChange={(e) => updateField('purpose', e.target.value)} placeholder="What are you using it for?" />
        </label>
        <label className="full">
          Website
          <input value={form.website} onChange={(e) => updateField('website', e.target.value)} placeholder="https://..." />
        </label>
        <label className="full">
          Notes
          <textarea value={form.notes} onChange={(e) => updateField('notes', e.target.value)} placeholder="Add a short review summary or red flags." rows="4" />
        </label>

        {[
          ['ownershipKnown', 'Ownership known'],
          ['privacyClarity', 'Privacy clarity'],
          ['dataSharingRisk', 'Data sharing safety'],
          ['walletRisk', 'Wallet / permissions safety'],
          ['reputationRisk', 'Reputation / intent']
        ].map(([key, label]) => (
          <label key={key} className="slider-wrap full">
            <div className="slider-head">
              <span>{label}</span>
              <strong>{form[key]}</strong>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={form[key]}
              onChange={(e) => updateField(key, e.target.value)}
            />
          </label>
        ))}

        <div className="full form-actions">
          <button type="submit">Save review</button>
        </div>
      </form>
    </section>
  );
}

export default function App() {
  const [reviews, setReviews] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultReviews;
  });
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(reviews[0]?.id ?? null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return reviews;
    return reviews.filter((review) =>
      [review.name, review.category, review.purpose, review.notes].some((field) =>
        String(field || '').toLowerCase().includes(term)
      )
    );
  }, [reviews, search]);

  const activeReview =
    filteredReviews.find((item) => item.id === activeId) ?? filteredReviews[0] ?? reviews[0];

  useEffect(() => {
    if (activeReview && activeReview.id !== activeId) {
      setActiveId(activeReview.id);
    }
  }, [activeId, activeReview]);

  function handleAddReview(review) {
    setReviews((current) => [review, ...current]);
    setActiveId(review.id);
  }

  return (
    <div className="app-shell">
      <header className="hero card">
        <div>
          <p className="eyebrow">AI + Web3 Security Review Desk</p>
          <h1>Risk spectrum dashboard for app due diligence</h1>
          <p className="hero-copy">
            Log any AI tool, wallet app, extension, or Web3 platform. Score it across ownership,
            privacy, data sharing, permissions, and reputation. The colour spectrum makes the call fast.
          </p>
        </div>
        <div className="hero-side">
          <div className="hero-stat">
            <span>Tracked apps</span>
            <strong>{reviews.length}</strong>
          </div>
          <div className="hero-stat">
            <span>Lowest score</span>
            <strong>{Math.min(...reviews.map((r) => r.score))}</strong>
          </div>
          <div className="hero-stat">
            <span>Highest score</span>
            <strong>{Math.max(...reviews.map((r) => r.score))}</strong>
          </div>
        </div>
      </header>

      <section className="toolbar card">
        <input
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search apps, categories, use cases, or notes..."
        />
      </section>

      {activeReview ? <SummaryCard review={activeReview} /> : null}

      <div className="two-col">
        <ReviewList reviews={filteredReviews} activeId={activeId} setActiveId={setActiveId} />
        <AddReviewForm onAdd={handleAddReview} />
      </div>
    </div>
  );
}
