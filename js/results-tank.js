// Elements
const calculateBtn = document.getElementById("calculateBtn");
const tankCapacityInput = document.getElementById("tankCapacity");
const familySizeInput = document.getElementById("familySize");
const roofAreaInput = document.getElementById("roofArea");
const tankFill = document.getElementById("tank-fill");
const tankText = document.getElementById("tank-text");
const groundText = document.getElementById("ground-text");
const daysText = document.getElementById("days-text");

// Default roof type
let roofType = 'Concrete';

// Event listener
calculateBtn.addEventListener("click", () => {
    console.log("Button clicked!"); // Debug

    const tankCapacity = Number(tankCapacityInput.value);
    const familySize = Number(familySizeInput.value) || 1;
    const roofArea = Number(roofAreaInput.value);

    // Validation
    if (isNaN(tankCapacity) || tankCapacity <= 0) {
        alert("Enter a valid tank capacity!");
        return;
    }

    if (isNaN(roofArea) || roofArea <= 0) {
        alert("Enter a valid rooftop area!");
        return;
    }

    // Default annual rainfall in mm
    const rainfall = 1200;

    // Runoff coefficient
    let runoffCoeff = 0.8;
    switch (roofType.toLowerCase()) {
        case 'metal': runoffCoeff = 0.9; break;
        case 'tile': runoffCoeff = 0.7; break;
        default: runoffCoeff = 0.8;
    }

    // Harvested water in litres
    const harvestedWater = roofArea * rainfall * runoffCoeff; // 1 m² * 1 mm = 1 litre

    // Water in tank & overflow
    const waterInTank = Math.min(harvestedWater, tankCapacity);
    const overflowToGround = Math.max(harvestedWater - tankCapacity, 0);

    // Animate tank fill
    const fillPercent = (waterInTank / tankCapacity) * 100;
    tankFill.style.height = fillPercent + "%";

    // Update texts
    tankText.innerText = `Water stored in tank: ${Math.round(waterInTank)} L`;
    groundText.innerText = `Overflow to ground: ${Math.round(overflowToGround)} L`;

    // Days water lasts
    const dailyUsagePerPerson = 120; // L per day
    const totalDailyUsage = familySize * dailyUsagePerPerson;
    const daysWaterLasts = waterInTank / totalDailyUsage;
    daysText.innerText = `Water will last: ${Math.round(daysWaterLasts)} days`;

    // Suggestion
    let setupMsg = "";
    if (tankCapacity <= 10000) setupMsg = "Small RWH system recommended (~₹15,000–25,000).";
    else if (tankCapacity <= 30000) setupMsg = "Medium RWH system recommended (~₹25,000–40,000).";
    else setupMsg = "Large RWH system recommended (~₹40,000+).";

    alert(`Harvestable Water: ${Math.round(harvestedWater)} L\n${setupMsg}`);
});
