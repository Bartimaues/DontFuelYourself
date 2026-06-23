document
  .getElementById("userinfo")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const electricityRate = Number(
      document.getElementById("electricityrate").value,
    );
    const batterySize = Number(document.getElementById("batterysize").value);
    const evRange = Number(document.getElementById("evrange").value);

    const fuelCost = Number(document.getElementById("fuelcost").value);
    const mpg = Number(document.getElementById("mpg").value);
    const tankSize = Number(document.getElementById("tanksize").value);

    const annualMiles = Number(document.getElementById("annualmiles").value);

    if (
      isNaN(electricityRate) ||
      isNaN(batterySize) ||
      isNaN(evRange) ||
      isNaN(fuelCost) ||
      isNaN(mpg) ||
      isNaN(tankSize) ||
      isNaN(annualMiles)
    ) {
      console.log("Invalid input");
      return;
    }

    const chargeCost = fullChargeCost(electricityRate, batterySize);
    const tankCost = fullTankCost(fuelCost, tankSize);

    const evPerMile = evCostPerMile(chargeCost, evRange);
    const fuelPerMile = fuelCostPerMile(fuelCost, mpg);

    const evAnnual = annualEvCost(evPerMile, annualMiles);
    const fuelAnnual = annualFuelCost(fuelPerMile, annualMiles);

    const savings = annualSavings(evAnnual, fuelAnnual);

    renderResults({
      chargeCost,
      tankCost,
      evPerMile,
      fuelPerMile,
      evAnnual,
      fuelAnnual,
      savings,
    });
  });

/* =========================
   CALCULATION FUNCTIONS
========================= */

function fullChargeCost(rate, batterySize) {
  return rate * batterySize;
}

function fullTankCost(fuelCostPerLitre, tankSize) {
  return fuelCostPerLitre * tankSize;
}

function fuelCostPerMile(fuelCostPerLitre, mpg) {
  const litresPerGallon = 4.546;
  const litresPerMile = litresPerGallon / mpg;
  return litresPerMile * fuelCostPerLitre;
}

function evCostPerMile(fullChargeCost, evRange) {
  return fullChargeCost / evRange;
}

function annualFuelCost(costPerMile, annualMiles) {
  return costPerMile * annualMiles;
}

function annualEvCost(costPerMile, annualMiles) {
  return costPerMile * annualMiles;
}

function annualSavings(evAnnual, fuelAnnual) {
  return fuelAnnual - evAnnual;
}

//Output to UI

function renderResults(data) {
  let results = document.getElementById("results");

  if (!results) {
    results = document.createElement("div");
    results.id = "results";
    document.body.appendChild(results);
  }

  results.innerHTML = `
    <h2>Results</h2>
    <p>Full EV Charge Cost: £${data.chargeCost.toFixed(2)}</p>
    <p>Full Fuel Tank Cost: £${data.tankCost.toFixed(2)}</p>
    <p>EV Cost Per Mile: £${data.evPerMile.toFixed(3)}</p>
    <p>Fuel Cost Per Mile: £${data.fuelPerMile.toFixed(3)}</p>
    <p>EV Annual Cost: £${data.evAnnual.toFixed(2)}</p>
    <p>Fuel Annual Cost: £${data.fuelAnnual.toFixed(2)}</p>
    <p><strong>Annual Savings: £${data.savings.toFixed(2)}</strong></p>
  `;
}
