import { destinations } from '../data/destinations';

export default function PlannerForm({ form, setForm, onGenerate }) {
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="panel form-panel">
      <div className="section-head">
        <h2>Trip Inputs</h2>
        <p>Fill once. Generate a near-complete travel plan.</p>
      </div>

      <div className="grid grid-4">
        <label>
          Destination
          <select value={form.destination} onChange={(e) => update('destination', e.target.value)}>
            <option value="auto">Help me choose</option>
            {destinations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Domestic / International
          <select value={form.tripType} onChange={(e) => update('tripType', e.target.value)}>
            <option>Any</option>
            <option>Domestic</option>
            <option>International</option>
          </select>
        </label>

        <label>
          Departure city
          <input value={form.departureCity} onChange={(e) => update('departureCity', e.target.value)} placeholder="Bengaluru" />
        </label>

        <label>
          Total budget (₹)
          <input type="number" value={form.budget} onChange={(e) => update('budget', e.target.value)} />
        </label>

        <label>
          Adults
          <input type="number" min="1" value={form.adults} onChange={(e) => update('adults', e.target.value)} />
        </label>

        <label>
          Children
          <input type="number" min="0" value={form.children} onChange={(e) => update('children', e.target.value)} />
        </label>

        <label>
          Seniors
          <input type="number" min="0" value={form.seniors} onChange={(e) => update('seniors', e.target.value)} />
        </label>

        <label>
          Trip days
          <input type="number" min="2" max="14" value={form.days} onChange={(e) => update('days', e.target.value)} />
        </label>

        <label>
          Travel style
          <select value={form.travelStyle} onChange={(e) => update('travelStyle', e.target.value)}>
            <option value="budget">Budget</option>
            <option value="comfort">Comfort</option>
            <option value="luxury">Luxury</option>
          </select>
        </label>

        <label>
          Travel purpose
          <select value={form.tripMode} onChange={(e) => update('tripMode', e.target.value)}>
            <option>Leisure</option>
            <option>Business</option>
            <option>Family Vacation</option>
            <option>Couple</option>
          </select>
        </label>

        <label>
          Package preference
          <select value={form.packagePreference} onChange={(e) => update('packagePreference', e.target.value)}>
            <option>DIY</option>
            <option>Guided</option>
            <option>Hybrid</option>
          </select>
        </label>

        <label>
          Passport ready
          <select value={form.passportReady} onChange={(e) => update('passportReady', e.target.value)}>
            <option>Yes</option>
            <option>No</option>
          </select>
        </label>
      </div>

      <label className="full-width">
        Must-have interests
        <input value={form.interests} onChange={(e) => update('interests', e.target.value)} placeholder="Beach, kids activities, shopping, slow pace" />
      </label>

      <div className="actions">
        <button className="btn btn-primary" onClick={onGenerate}>Generate Plan</button>
      </div>
    </section>
  );
}
