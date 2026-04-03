import { currency } from '../utils/planner';

export default function SummaryCards({ destination, budget, packageOptions, readiness }) {
  const topPackage = packageOptions[0];
  const cards = [
    { title: 'Recommended destination', value: destination.name, sub: `${destination.type} · ${destination.bestMonths}` },
    { title: 'Estimated total cost', value: currency(budget.total), sub: budget.withinBudget ? 'Within entered budget' : 'Above entered budget' },
    { title: 'Top guided option', value: topPackage ? topPackage.operator : 'DIY focus', sub: topPackage ? topPackage.packageName : 'No package listed' },
    { title: 'Readiness score', value: `${readiness}%`, sub: 'Passport, budget, docs, planning fit' },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article className="summary-card" key={card.title}>
          <div className="summary-card__title">{card.title}</div>
          <div className="summary-card__value">{card.value}</div>
          <div className="summary-card__sub">{card.sub}</div>
        </article>
      ))}
    </section>
  );
}
