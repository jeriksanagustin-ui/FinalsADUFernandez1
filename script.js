const vehicles = {
  "sedan": {
    "name": "Toyota Vios",
    "type": "Sedan",
    "seats": 5,
    "bags": 2,
    "trans": "Automatic",
    "fuel": "Gasoline",
    "rate": 1800
  },
  "suv": {
    "name": "Toyota Innova",
    "type": "SUV",
    "seats": 7,
    "bags": 4,
    "trans": "Automatic",
    "fuel": "Diesel",
    "rate": 3200
  },
  "van": {
    "name": "Toyota Grandia",
    "type": "Van",
    "seats": 15,
    "bags": 8,
    "trans": "Manual",
    "fuel": "Diesel",
    "rate": 4000
  },
  "hatch": {
    "name": "Compact Hatchback",
    "type": "Hatchback",
    "seats": 5,
    "bags": 1,
    "trans": "Manual",
    "fuel": "Gasoline",
    "rate": 1500
  }
};
const DRIVER_FEE = 1000;
const peso = n => "₱" + n.toLocaleString("en-PH");
const $ = id => document.getElementById(id);

// Cost estimator
if ($("total")) {
  const chosen = new URLSearchParams(location.search).get("vehicle");
  if (vehicles[chosen]) $("vehicle").value = chosen;
  const update = () => {
    const v = vehicles[$("vehicle").value];
    const days = Number($("days").value);
    if (!Number.isInteger(days) || days < 1) {
      $("total").textContent = "-";
      $("breakdown").textContent = "Enter a whole number of days (1 or more).";
      return;
    }
    const rate = v.rate + ($("driver").value === "yes" ? DRIVER_FEE : 0);
    $("total").textContent = peso(rate * days);
    $("breakdown").textContent = `${peso(rate)} per day x ${days} day(s)`;
  };
  ["vehicle", "days", "driver"].forEach(id => $(id).addEventListener("input", update));
  update();
}

// Side-by-side comparison (maximum of three)
if ($("table")) {
  const boxes = [...document.querySelectorAll(".pick")];
  const render = () => {
    const list = boxes.filter(b => b.checked).map(b => vehicles[b.value]);
    const row = (label, fn) => `<tr><th>${label}</th>${list.map(v => `<td>${fn(v)}</td>`).join("")}</tr>`;
    $("table").innerHTML = list.length ? [
      row("Vehicle", v => `<strong>${v.name}</strong>`), row("Type", v => v.type),
      row("Seats", v => v.seats), row("Luggage (bags)", v => v.bags),
      row("Transmission", v => v.trans), row("Fuel", v => v.fuel),
      row("Self-drive / day", v => peso(v.rate)), row("With driver / day", v => peso(v.rate + DRIVER_FEE))
    ].join("") : "<tr><td>Select a vehicle to compare.</td></tr>";
  };
  boxes.forEach(b => b.addEventListener("change", () => {
    const over = boxes.filter(x => x.checked).length > 3;
    if (over) b.checked = false;
    $("limit").textContent = over ? "You can compare up to three vehicles. Untick one first." : "";
    render();
  }));
  render();
}
