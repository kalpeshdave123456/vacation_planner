import { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import Header from './components/Header';
import PlannerForm from './components/PlannerForm';
import SummaryCards from './components/SummaryCards';
import Tabs from './components/Tabs';
import ResultsPanel from './components/ResultsPanel';
import {
  buildBudget,
  buildChecklist,
  buildItinerary,
  buildSummaryText,
  getPackageOptions,
  getSelectedDestination,
  scoreDestinations,
} from './utils/planner';

const initialForm = {
  destination: 'auto',
  tripType: 'Any',
  departureCity: 'Bengaluru',
  budget: 150000,
  adults: 2,
  children: 1,
  seniors: 0,
  days: 5,
  travelStyle: 'comfort',
  tripMode: 'Family Vacation',
  packagePreference: 'Hybrid',
  passportReady: 'Yes',
  interests: 'Family comfort, sightseeing, moderate budget',
};

function calculateReadiness(destination, form, budget, packageOptions) {
  let score = 35;
  if (form.passportReady === 'Yes' || destination.type === 'Domestic') score += 20;
  if (budget.withinBudget) score += 20;
  if (packageOptions.length || form.packagePreference === 'DIY') score += 10;
  if (form.interests) score += 10;
  if (Number(form.days) >= 3) score += 5;
  return Math.min(score, 100);
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [activeTab, setActiveTab] = useState('Overview');
  const [nonce, setNonce] = useState(0);

  const generated = useMemo(() => {
    const scored = scoreDestinations(form);
    const destination = getSelectedDestination(form, scored);
    const budget = buildBudget(destination, form);
    const itinerary = buildItinerary(destination, form);
    const packageOptions = getPackageOptions(destination, form);
    const checklist = buildChecklist(destination, form);
    const summaryText = buildSummaryText(destination, form, budget, packageOptions[0]);
    const readiness = calculateReadiness(destination, form, budget, packageOptions);
    return { scored, destination, budget, itinerary, packageOptions, checklist, summaryText, readiness, form };
  }, [form, nonce]);

  const exportPdf = () => {
    const doc = new jsPDF();
    const lines = [
      'Vacation Planner Pro - Trip Report',
      '',
      generated.summaryText,
      '',
      'Day-wise Itinerary',
      ...generated.itinerary.flatMap((item) => [
        `Day ${item.day}: ${item.theme}`,
        `Morning: ${item.morning}`,
        `Afternoon: ${item.afternoon}`,
        `Evening: ${item.evening}`,
        '',
      ]),
    ];

    let y = 14;
    lines.forEach((line) => {
      const split = doc.splitTextToSize(line, 180);
      split.forEach((segment) => {
        if (y > 280) {
          doc.addPage();
          y = 14;
        }
        doc.text(segment, 14, y);
        y += 7;
      });
    });

    doc.save('vacation-planner-v2-report.pdf');
  };

  return (
    <div className="app-shell">
      <Header />

      <main className="container">
        <PlannerForm
          form={form}
          setForm={setForm}
          onGenerate={() => {
            setNonce((n) => n + 1);
            setActiveTab('Overview');
          }}
        />

        <div className="top-actions">
          <div>
            <h2>Your generated travel plan</h2>
            <p className="muted">Version 2 focuses on fewer clicks and a richer output.</p>
          </div>
          <button className="btn btn-secondary" onClick={exportPdf}>Download PDF</button>
        </div>

        <SummaryCards
          destination={generated.destination}
          budget={generated.budget}
          packageOptions={generated.packageOptions}
          readiness={generated.readiness}
        />

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <ResultsPanel activeTab={activeTab} data={generated} />
      </main>

      <footer className="footer">
        <div>Built for GitHub Pages · Static React app</div>
        <div>Important: Package prices, visa rules, and forex requirements should be verified before booking.</div>
      </footer>
    </div>
  );
}
