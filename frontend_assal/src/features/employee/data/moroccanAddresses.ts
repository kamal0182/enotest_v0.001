/**
 * Moroccan Cities and Neighborhoods Data
 * Step A: Cities (Major Cities)
 * Step B: Neighborhoods/Places within each city
 */

export interface Neighborhood {
  id: string;
  name: string;
  coordinates?: [number, number]; // [latitude, longitude]
}

export interface City {
  id: string;
  name: string;
  coordinates?: [number, number];
  neighborhoods: Neighborhood[];
}

export const MOROCCAN_CITIES: City[] = [
  {
    id: 'casablanca',
    name: 'Casablanca',
    coordinates: [33.5731, -7.5898],
    neighborhoods: [
      { id: 'casa_medina', name: 'Medina (Old City)', coordinates: [33.5744, -7.5898] },
      { id: 'casa_anfa', name: 'Anfa', coordinates: [33.5635, -7.6208] },
      { id: 'casa_ain_diab', name: 'Aïn Diab', coordinates: [33.5532, -7.6549] },
      { id: 'casa_maârif', name: 'Maarif', coordinates: [33.5729, -7.6197] },
      { id: 'casa_gauthier', name: 'Gauthier', coordinates: [33.5678, -7.6298] },
      { id: 'casa_sidi_maarouf', name: 'Sidi Maarouf', coordinates: [33.5520, -7.5934] },
      { id: 'casa_derb_sultan', name: 'Derb Sultan', coordinates: [33.5816, -7.5789] },
      { id: 'casa_hay_hassani', name: 'Hay Hassani', coordinates: [33.5912, -7.5845] },
    ],
  },
  {
    id: 'fes',
    name: 'Fès',
    coordinates: [34.0341, -5.0058],
    neighborhoods: [
      { id: 'fes_medina', name: 'Medina (Old City)', coordinates: [34.0355, -5.0096] },
      { id: 'fes_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [34.0298, -4.9885] },
      { id: 'fes_saïs', name: 'Saïs', coordinates: [34.0156, -5.0234] },
      { id: 'fes_zouagha', name: 'Zouagha', coordinates: [34.0421, -4.9876] },
      { id: 'fes_ain_nokbi', name: 'Aïn Nokbi', coordinates: [34.0512, -5.0145] },
    ],
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    coordinates: [31.6295, -8.0089],
    neighborhoods: [
      { id: 'marr_medina', name: 'Medina (Old City)', coordinates: [31.6296, -8.0092] },
      { id: 'marr_gueliz', name: 'Gueliz (New City)', coordinates: [31.6378, -8.0063] },
      { id: 'marr_hivernage', name: 'Hivernage', coordinates: [31.6233, -8.0192] },
      { id: 'marr_kasbah', name: 'Kasbah', coordinates: [31.6201, -7.9954] },
      { id: 'marr_palmerie', name: 'Palmérie', coordinates: [31.6456, -7.9805] },
    ],
  },
  {
    id: 'rabat',
    name: 'Rabat',
    coordinates: [34.0209, -6.8416],
    neighborhoods: [
      { id: 'rabat_medina', name: 'Medina (Old City)', coordinates: [34.0230, -6.8468] },
      { id: 'rabat_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [34.0189, -6.8354] },
      { id: 'rabat_agdal', name: 'Agdal', coordinates: [34.0089, -6.8234] },
      { id: 'rabat_hassan', name: 'Hassan', coordinates: [34.0301, -6.8495] },
      { id: 'rabat_Ocean', name: 'Ocean', coordinates: [34.0267, -6.8612] },
    ],
  },
  {
    id: 'tangier',
    name: 'Tanger',
    coordinates: [35.7674, -5.8330],
    neighborhoods: [
      { id: 'tang_medina', name: 'Medina (Old City)', coordinates: [35.7688, -5.8372] },
      { id: 'tang_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [35.7654, -5.8234] },
      { id: 'tang_mountain', name: 'Mountain (Montagne)', coordinates: [35.7745, -5.8289] },
      { id: 'tang_beach', name: 'Beach Area', coordinates: [35.7612, -5.8456] },
      { id: 'tang_sakane', name: 'Sakane', coordinates: [35.7834, -5.8145] },
    ],
  },
  {
    id: 'agadir',
    name: 'Agadir',
    coordinates: [30.4278, -9.5981],
    neighborhoods: [
      { id: 'agadir_beach', name: 'Beach Area', coordinates: [30.4234, -9.6089] },
      { id: 'agadir_centre', name: 'City Centre', coordinates: [30.4312, -9.5876] },
      { id: 'agadir_drarga', name: 'Drarga', coordinates: [30.4156, -9.5745] },
      { id: 'agadir_talborjt', name: 'Talborjt', coordinates: [30.4401, -9.5645] },
      { id: 'agadir_zone_tourist', name: 'Tourist Zone', coordinates: [30.4367, -9.6234] },
    ],
  },
  {
    id: 'meknes',
    name: 'Meknes',
    coordinates: [33.8947, -5.5492],
    neighborhoods: [
      { id: 'mek_medina', name: 'Medina (Old City)', coordinates: [33.8934, -5.5534] },
      { id: 'mek_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [33.8967, -5.5378] },
      { id: 'mek_hamriya', name: 'Hamriya', coordinates: [33.9056, -5.5612] },
      { id: 'mek_sakane', name: 'Sakane', coordinates: [33.8876, -5.5234] },
    ],
  },
  {
    id: 'tetouan',
    name: 'Tétouan',
    coordinates: [35.5731, -5.3694],
    neighborhoods: [
      { id: 'tet_medina', name: 'Medina (Old City)', coordinates: [35.5744, -5.3745] },
      { id: 'tet_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [35.5712, -5.3612] },
      { id: 'tet_oued_martin', name: 'Oued Martin', coordinates: [35.5678, -5.3534] },
      { id: 'tet_sania', name: 'Sania', coordinates: [35.5834, -5.3767] },
    ],
  },
  {
    id: 'oujda',
    name: 'Oujda',
    coordinates: [34.6741, -1.9086],
    neighborhoods: [
      { id: 'ouj_medina', name: 'Medina (Old City)', coordinates: [34.6756, -1.9134] },
      { id: 'ouj_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [34.6723, -1.8956] },
      { id: 'ouj_cemetery', name: 'Cemetery Neighbourhood', coordinates: [34.6845, -1.9234] },
      { id: 'ouj_diour', name: 'Diour', coordinates: [34.6612, -1.8867] },
    ],
  },
  {
    id: 'el_jadida',
    name: 'El Jadida',
    coordinates: [33.2564, -8.3008],
    neighborhoods: [
      { id: 'el_port', name: 'Port Area', coordinates: [33.2534, -8.3089] },
      { id: 'el_medina', name: 'Medina', coordinates: [33.2567, -8.3045] },
      { id: 'el_beach', name: 'Beach Area', coordinates: [33.2612, -8.3156] },
      { id: 'el_nouvelle', name: 'New Town', coordinates: [33.2456, -8.2876] },
    ],
  },
  {
    id: 'taza',
    name: 'Taza',
    coordinates: [34.2256, -4.0086],
    neighborhoods: [
      { id: 'taza_medina', name: 'Medina (Old City)', coordinates: [34.2267, -4.0134] },
      { id: 'taza_ville_nouvelle', name: 'Ville Nouvelle', coordinates: [34.2234, -3.9945] },
      { id: 'taza_saada', name: 'Saada', coordinates: [34.2345, -4.0256] },
    ],
  },
];

/**
 * Get neighborhoods for a specific city
 */
export const getNeighborhoodsByCity = (cityId: string): Neighborhood[] => {
  const city = MOROCCAN_CITIES.find((c) => c.id === cityId);
  return city?.neighborhoods || [];
};

/**
 * Get city by ID
 */
export const getCityById = (cityId: string): City | undefined => {
  return MOROCCAN_CITIES.find((c) => c.id === cityId);
};

/**
 * Format full address from city and neighborhood
 */
export const formatAddress = (cityName: string, neighborhoodName: string): string => {
  return `${neighborhoodName}, ${cityName}`;
};
