import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// This setup should only run once in your application.

// Fix Leaflet default marker icon issue which can happen with bundlers like Webpack/Vite
if (L && L.Icon && L.Icon.Default && L.Icon.Default.prototype._getIconUrl) {
  try {
    delete L.Icon.Default.prototype._getIconUrl;
  } catch (e) {
    console.warn('Could not delete L.Icon.Default.prototype._getIconUrl', e);
  }
}

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export const detailMarkerIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [30, 46],
  iconAnchor: [15, 46],
  popupAnchor: [1, -34],
  shadowSize: [46, 46],
});