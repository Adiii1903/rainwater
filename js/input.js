
// Initialize map
const map = L.map('map').setView([19.0760, 72.8777], 18); // Mumbai coordinates

// Hybrid Tiles (Satellite + Labels)
L.tileLayer('https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
  maxZoom: 20,
  subdomains:['mt0','mt1','mt2','mt3']
}).addTo(map);


// FeatureGroup for drawn polygons
const drawnItems = new L.FeatureGroup();
map.addLayer(drawnItems);

// Draw control
const drawControl = new L.Control.Draw({
  draw: {
    polyline: false,
    rectangle: false,
    circle: false,
    marker: false,
    circlemarker: false,
    polygon: {
      allowIntersection: false,
      showArea: true,
      drawError: { color: '#e1e100', message: '<strong>Error!</strong> Invalid polygon!' },
      shapeOptions: { color: '#00bcd4', fillOpacity: 0.4 }
    }
  },
  edit: { featureGroup: drawnItems }
});
map.addControl(drawControl);

let roofArea = 0;

// Event: Polygon created
map.on(L.Draw.Event.CREATED, function(e){
  const layer = e.layer;
  drawnItems.clearLayers();
  drawnItems.addLayer(layer);

  // Calculate geodesic area
  roofArea = L.GeometryUtil.geodesicArea(layer.getLatLngs()[0]);
  document.getElementById('area').value = Math.round(roofArea);

  // Optional: floating alert
  alert(`Rooftop area measured: ${Math.round(roofArea)} m²`);
});

// Form submission
document.getElementById("roofForm").addEventListener("submit", function(e){
  e.preventDefault();
  const area = parseFloat(document.getElementById("area").value);
  const rainfall = parseFloat(document.getElementById("rainfall").value);
  const roofType = document.getElementById("roofType").value;

  if(isNaN(area) || isNaN(rainfall)){
    alert("Please draw rooftop and enter rainfall");
    return;
  }

  let coeff = 0.8;
  if(roofType==="Metal") coeff=0.9;
  else if(roofType==="Tile") coeff=0.7;

  const volume = area*rainfall*coeff;

  localStorage.setItem("result", JSON.stringify({area,rainfall,roofType,volume}));
  window.location.href = "results.html";
});

// L.tileLayer('https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
//   maxZoom: 20,
//   subdomains:['mt0','mt1','mt2','mt3']
// }).addTo(map);

