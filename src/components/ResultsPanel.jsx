import { currency } from '../utils/planner';

function Overview({ destination, summaryText, form }) {
  return (
    <div className="content-grid">
      <article className="panel soft-panel">
        <h3>Trip Snapshot</h3>
        <pre className="summary-pre">{summaryText}</pre>
      </article>
      <article className="panel soft-panel">
        <h3>Why this destination fits</h3>
        <ul className="bullet-list">
          <li>Best for: {destination.tags.join(', ')}</li>
          <li>Family score: {destination.familyScore}/10</li>
          <li>Senior score: {destination.seniorScore}/10</li>
          <li>Package support: {destination.packageAvailable ? 'Available' : 'Limited'}</li>
          <li>Interests considered: {form.interests || 'General travel fit'}</li>
        </ul>
      </article>
    </div>
  );
}

function Recommendations({ scored }) {
  return (
    <div className="card-grid">
      {scored.slice(0, 4).map((item) => (
        <article key={item.id} className="panel soft-panel card-hover">
          <div className="pill-row">
            <span className="pill">{item.type}</span>
            <span className="pill pill--accent">Fit Score {item.finalScore}</span>
          </div>
          <h3>{item.name}</h3>
          <p>{item.country} · Best months: {item.bestMonths}</p>
          <p>Ideal duration: {item.idealDays} days · Visa: {item.visaComplexity}</p>
          <p>Top attractions: {item.attractions.slice(0, 3).join(', ')}</p>
        </article>
      ))}
    </div>
  );
}

function Itinerary({ itinerary }) {
  return (
    <div className="stack">
      {itinerary.map((day) => (
        <article key={day.day} className="panel soft-panel itinerary-day">
          <div className="itinerary-day__head">
            <h3>Day {day.day}</h3>
            <span className="pill">{day.theme}</span>
          </div>
          <div className="grid grid-3">
            <div><strong>Morning</strong><p>{day.morning}</p></div>
            <div><strong>Afternoon</strong><p>{day.afternoon}</p></div>
            <div><strong>Evening</strong><p>{day.evening}</p></div>
          </div>
          <div className="muted">Approx spend level: {day.spend}</div>
        </article>
      ))}
    </div>
  );
}

function Budget({ budget, form }) {
  const rows = [
    ['Hotels', budget.hotel],
    ['Transport', budget.transport],
    ['Activities', budget.activities],
    ['Food', budget.food],
    ['Docs / Visa / Forex', budget.docsVisaForex],
    ['Reserve', budget.reserve],
  ];

  return (
    <article className="panel soft-panel">
      <h3>Budget Planner</h3>
      <table className="table">
        <thead><tr><th>Component</th><th>Amount</th></tr></thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}><td>{label}</td><td>{currency(value)}</td></tr>
          ))}
          <tr className="table-total"><td>Total</td><td>{currency(budget.total)}</td></tr>
          <tr><td>Entered budget</td><td>{currency(form.budget)}</td></tr>
          <tr><td>Status</td><td>{budget.withinBudget ? 'Within budget' : `Over by ${currency(Math.abs(budget.variance))}`}</td></tr>
        </tbody>
      </table>
    </article>
  );
}

function Packages({ packageOptions }) {
  if (!packageOptions.length) {
    return <article className="panel soft-panel"><h3>Package comparison</h3><p>No guided package template available for this destination yet. DIY plan is recommended.</p></article>;
  }

  return (
    <div className="card-grid">
      {packageOptions.map((pack) => (
        <article className="panel soft-panel card-hover" key={`${pack.operator}-${pack.packageName}`}>
          <div className="pill-row">
            <span className="pill">{pack.operator}</span>
            <span className="pill pill--accent">Value {pack.valueScore}</span>
          </div>
          <h3>{pack.packageName}</h3>
          <p>{pack.days} days · {pack.guidedLevel} guidance</p>
          <p><strong>Per person:</strong> {currency(pack.pricePerPerson)}</p>
          <p><strong>Total:</strong> {currency(pack.totalCost)}</p>
          <p><strong>Includes:</strong> {pack.includes.join(', ')}</p>
          <p><strong>Excludes:</strong> {pack.excludes.join(', ')}</p>
          <p>Visa support: {pack.visaSupport ? 'Yes' : 'No'} · Forex support: {pack.forexSupport ? 'Yes' : 'No'}</p>
        </article>
      ))}
    </div>
  );
}

function Checklist({ checklist, destination, form }) {
  const sections = Object.entries(checklist);
  return (
    <div className="content-grid">
      <article className="panel soft-panel">
        <h3>Travel checklist</h3>
        {sections.map(([section, items]) => (
          <div key={section} className="checklist-block">
            <h4>{section}</h4>
            <ul className="check-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </article>
      <article className="panel soft-panel">
        <h3>Travel readiness notes</h3>
        <ul className="bullet-list">
          <li>Destination type: {destination.type}</li>
          <li>Passport ready: {form.passportReady}</li>
          <li>Visa complexity: {destination.visaComplexity}</li>
          <li>Forex likely needed: {destination.forexNeeded ? 'Yes' : 'No'}</li>
          <li>Always verify visa, forex, and package details on official provider sites before booking.</li>
        </ul>
      </article>
    </div>
  );
}

export default function ResultsPanel({ activeTab, data }) {
  const { destination, summaryText, form, scored, itinerary, budget, packageOptions, checklist } = data;

  if (activeTab === 'Overview') return <Overview destination={destination} summaryText={summaryText} form={form} />;
  if (activeTab === 'Recommendations') return <Recommendations scored={scored} />;
  if (activeTab === 'Itinerary') return <Itinerary itinerary={itinerary} />;
  if (activeTab === 'Budget') return <Budget budget={budget} form={form} />;
  if (activeTab === 'Packages') return <Packages packageOptions={packageOptions} />;
  return <Checklist checklist={checklist} destination={destination} form={form} />;
}
