export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ['Overview', 'Recommendations', 'Itinerary', 'Budget', 'Packages', 'Checklist'];
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab ${activeTab === tab ? 'tab--active' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
