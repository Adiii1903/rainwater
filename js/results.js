// Fetch result from localStorage
const result = JSON.parse(localStorage.getItem("result"));

if(result){
  document.getElementById("area-text").innerText = result.area + " m²";
  document.getElementById("rainfall-text").innerText = result.rainfall + " mm";
  document.getElementById("volume-text").innerText = Math.round(result.volume) + " Litres";

  // Animate progress bar
  const fill = document.getElementById("volume-fill");
  fill.style.width = "0";
  setTimeout(() => {
    fill.style.width = Math.min(result.volume/1000,100) + "%"; // 100% max
  }, 100);
} else {
  alert("No data found! Please measure your rooftop first.");
  window.location.href = "input.html";
}
