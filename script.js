const sampleDeals = [
  { route: "LON → BCN", airline: "Vueling", price: 74, stops: 0, tip: "Book Tue/Wed departure" },
  { route: "LON → JFK", airline: "Icelandair", price: 312, stops: 1, tip: "Cheaper via KEF" },
  { route: "LON → DXB", airline: "Wizz + partner", price: 228, stops: 1, tip: "Split ticket can save ~18%" },
  { route: "LON → BKK", airline: "Saudia", price: 402, stops: 1, tip: "Best value this month" }
];

const smartRoutes = {
  JFK: [
    "Try LHR → KEF → JFK (often cheaper than direct)",
    "Check nearby arrival airports: EWR can be cheaper than JFK",
    "Book outbound 6–8 weeks ahead for best fare windows"
  ],
  BKK: [
    "Compare one-stop via DOH vs IST; timings can reduce total cost",
    "Flexible +/-2 days often saves £60–£120",
    "Watch overnight layovers: cheaper but longer total travel"
  ]
};

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const from = document.getElementById("from").value.trim().toUpperCase();
  const to = document.getElementById("to").value.trim().toUpperCase();
  const budget = Number(document.getElementById("budget").value);

  const results = document.getElementById("results");
  const routes = document.getElementById("routes");
  results.innerHTML = "";
  routes.innerHTML = "";

  const filtered = sampleDeals
    .filter((d) => d.route.startsWith(from) && d.route.endsWith(to) ? d.price <= budget : d.price <= budget)
    .sort((a, b) => a.price - b.price)
    .slice(0, 4);

  if (filtered.length === 0) {
    results.innerHTML = "<li>No deals under your budget in demo data. Increase budget and retry.</li>";
  } else {
    filtered.forEach((deal) => {
      const li = document.createElement("li");
      li.innerHTML = `${deal.route} • ${deal.airline} • <span class="price">£${deal.price}</span> • ${deal.stops} stop(s) — ${deal.tip}`;
      results.appendChild(li);
    });
  }

  const tips = smartRoutes[to] || [
    "Compare direct vs 1-stop routes before booking",
    "Try nearby airports for better pricing",
    "Set fare alerts and monitor for 3–5 days"
  ];

  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    routes.appendChild(li);
  });

  document.getElementById("resultsCard").hidden = false;
  document.getElementById("routesCard").hidden = false;
});
