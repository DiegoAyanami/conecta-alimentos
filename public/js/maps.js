const location = { lat: 25.6866, lng: -100.3161 }

const map = new google.maps.Map(document.getElementById("map"), {
  zoom: 14,
  center: location,
})

new google.maps.Marker({
  position: location,
  map: map
})
