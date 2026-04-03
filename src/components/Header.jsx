export default function Header() {
  return (
    <header className="hero">
      <div className="hero__content">
        <div className="eyebrow">Vacation Planner Pro · Version 2</div>
        <h1>Plan trips by budget, family size, destination, and travel style.</h1>
        <p>
          Generate a detailed itinerary, compare DIY vs guided tour options, and get a travel-ready checklist
          covering documents, visa, insurance, and forex notes.
        </p>
        <div className="hero__badges">
          <span>DIY itinerary</span>
          <span>SOTC / Thomas Cook comparison</span>
          <span>Budget planner</span>
          <span>Visa / forex readiness</span>
        </div>
      </div>
    </header>
  );
}
