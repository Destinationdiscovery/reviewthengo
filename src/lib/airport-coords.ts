// Approximate airport coordinates (degrees) for deriving the checker
// distance band from a board flight's route. Band-level accuracy only:
// the pre-filled band stays editable in the checker. Third value marks
// airports inside the EU, for the intra-EU question. Unknown airports
// simply leave distance unselected, never guessed.

// [latitude, longitude, insideEU]
export const AIRPORT_COORDS: Record<string, [number, number, boolean]> = {
  // Europe launch airports
  CDG: [49.01, 2.55, true], AMS: [52.31, 4.76, true], MAD: [40.47, -3.57, true],
  FRA: [50.03, 8.56, true], BCN: [41.3, 2.08, true], FCO: [41.8, 12.25, true],
  MUC: [48.35, 11.79, true], LIS: [38.77, -9.13, true], DUB: [53.42, -6.27, true],
  PMI: [39.55, 2.73, true], ORY: [48.72, 2.36, true], ATH: [37.94, 23.94, true],
  VIE: [48.11, 16.57, true], ZRH: [47.46, 8.55, false], CPH: [55.62, 12.66, true],
  // UK launch airports
  LHR: [51.47, -0.45, false], LGW: [51.15, -0.18, false], MAN: [53.35, -2.28, false],
  STN: [51.89, 0.24, false], LTN: [51.87, -0.37, false], EDI: [55.95, -3.36, false],
  BHX: [52.45, -1.75, false], BRS: [51.38, -2.72, false], GLA: [55.87, -4.43, false],
  BFS: [54.66, -6.22, false], LPL: [53.33, -2.85, false], NCL: [55.04, -1.69, false],
  // Canada launch airports
  YYZ: [43.68, -79.63, false], YVR: [49.19, -123.18, false], YUL: [45.47, -73.74, false],
  YYC: [51.13, -114.01, false], YEG: [53.31, -113.58, false], YOW: [45.32, -75.67, false],
  YWG: [49.91, -97.24, false], YHZ: [44.88, -63.51, false], YLW: [49.96, -119.38, false],
  YYJ: [48.65, -123.43, false], YQB: [46.79, -71.39, false], YTZ: [43.63, -79.4, false],
  // USA launch airports
  ATL: [33.64, -84.43, false], DFW: [32.9, -97.04, false], DEN: [39.86, -104.67, false],
  ORD: [41.97, -87.91, false], LAX: [33.94, -118.41, false], JFK: [40.64, -73.78, false],
  CLT: [35.21, -80.94, false], LAS: [36.08, -115.15, false], MCO: [28.55, -81.31, false],
  MIA: [25.79, -80.29, false], SEA: [47.45, -122.31, false], PHX: [33.44, -112.07, false],
  SFO: [37.62, -122.38, false], EWR: [40.69, -74.17, false], IAH: [29.99, -95.34, false],
  // Other European airports seen on the board
  BER: [52.36, 13.5, true], HAM: [53.63, 9.99, true], CGN: [50.87, 7.14, true],
  STR: [48.69, 9.22, true], DUS: [51.28, 6.77, true], MXP: [45.63, 8.72, true],
  LIN: [45.45, 9.28, true], BGY: [45.67, 9.7, true], VCE: [45.51, 12.35, true],
  NAP: [40.88, 14.29, true], PSA: [43.68, 10.39, true], BLQ: [44.53, 11.29, true],
  FLR: [43.81, 11.2, true], CTA: [37.47, 15.07, true], PMO: [38.18, 13.1, true],
  AGP: [36.67, -4.5, true], ALC: [38.28, -0.56, true], VLC: [39.49, -0.48, true],
  SVQ: [37.42, -5.89, true], BIO: [43.3, -2.91, true], OPO: [41.25, -8.68, true],
  FAO: [37.01, -7.97, true], ARN: [59.65, 17.92, true], GOT: [57.66, 12.28, true],
  OSL: [60.19, 11.1, true], BGO: [60.29, 5.22, true], HEL: [60.32, 24.96, true],
  RIX: [56.92, 23.97, true], TLL: [59.41, 24.83, true], VNO: [54.63, 25.29, true],
  WAW: [52.17, 20.97, true], WMI: [52.45, 20.65, true], KRK: [50.08, 19.78, true],
  GDN: [54.38, 18.47, true], PRG: [50.1, 14.26, true], BUD: [47.44, 19.26, true],
  OTP: [44.57, 26.1, true], SOF: [42.7, 23.41, true], ZAG: [45.74, 16.07, true],
  BEG: [44.82, 20.31, false], SKG: [40.52, 22.97, true], LCA: [34.88, 33.62, true],
  MLA: [35.86, 14.48, true], KEF: [63.99, -22.61, false], BHD: [54.62, -5.87, false],
  LCY: [51.51, 0.05, false], ABZ: [57.2, -2.2, false], GVA: [46.24, 6.11, false],
  BSL: [47.59, 7.53, false], LUX: [49.62, 6.2, true], BRU: [50.9, 4.48, true],
  CRL: [50.46, 4.45, true], EIN: [51.45, 5.37, true], RTM: [51.96, 4.44, true],
  NCE: [43.67, 7.22, true], TLS: [43.63, 1.36, true], BOD: [44.83, -0.72, true],
  MRS: [43.44, 5.22, true], LYS: [45.73, 5.08, true], NTE: [47.16, -1.61, true],
  // North America beyond launch
  BOS: [42.36, -71.01, false], LGA: [40.78, -73.87, false], DCA: [38.85, -77.04, false],
  IAD: [38.95, -77.46, false], BWI: [39.18, -76.67, false], PHL: [39.87, -75.24, false],
  PIT: [40.49, -80.23, false], DTW: [42.22, -83.35, false], MSP: [44.88, -93.22, false],
  STL: [38.75, -90.37, false], MCI: [39.3, -94.71, false], BNA: [36.12, -86.68, false],
  AUS: [30.19, -97.67, false], SAT: [29.53, -98.47, false], MSY: [29.99, -90.26, false],
  TPA: [27.98, -82.53, false], RSW: [26.54, -81.76, false], PBI: [26.68, -80.1, false],
  FLL: [26.07, -80.15, false], BDL: [41.94, -72.68, false], BUF: [42.94, -78.73, false],
  RDU: [35.88, -78.79, false], CHS: [32.9, -80.04, false], JAX: [30.49, -81.69, false],
  IND: [39.72, -86.29, false], CMH: [39.99, -82.89, false], CLE: [41.41, -81.85, false],
  CVG: [39.05, -84.66, false], MKE: [42.95, -87.9, false], GRR: [42.88, -85.52, false],
  OMA: [41.3, -95.89, false], OKC: [35.39, -97.6, false], ABQ: [35.04, -106.61, false],
  TUS: [32.12, -110.94, false], ELP: [31.81, -106.38, false], SLC: [40.79, -111.98, false],
  BOI: [43.56, -116.22, false], RNO: [39.5, -119.77, false], SMF: [38.7, -121.59, false],
  SJC: [37.36, -121.93, false], OAK: [37.71, -122.22, false], BUR: [34.2, -118.36, false],
  SNA: [33.68, -117.87, false], ONT: [34.06, -117.6, false], PSP: [33.83, -116.51, false],
  PDX: [45.59, -122.6, false], ANC: [61.17, -149.98, false], HNL: [21.32, -157.92, false],
  OGG: [20.9, -156.43, false], KOA: [19.74, -156.05, false], LIH: [21.98, -159.34, false],
  YXE: [52.17, -106.7, false], YQR: [50.43, -104.67, false], YQT: [48.37, -89.32, false],
  YFC: [45.87, -66.54, false], YQM: [46.11, -64.68, false], YYT: [47.62, -52.75, false],
  YCD: [49.05, -123.87, false], YXS: [53.88, -122.68, false], YKA: [50.7, -120.44, false],
  // Mexico, Caribbean, Central and South America
  MEX: [19.44, -99.07, false], CUN: [21.04, -86.87, false], SJD: [23.15, -109.72, false],
  PVR: [20.68, -105.25, false], GDL: [20.52, -103.31, false], MTY: [25.78, -100.11, false],
  TIJ: [32.54, -116.97, false], CZM: [20.52, -86.93, false], MID: [20.94, -89.66, false],
  PUJ: [18.57, -68.36, false], SDQ: [18.43, -69.67, false], HAV: [22.99, -82.41, false],
  SJU: [18.44, -66.0, false], STT: [18.34, -64.97, false], GND: [12.0, -61.79, false],
  BGI: [13.07, -59.49, false], BDA: [32.36, -64.68, false], NAS: [25.04, -77.47, false],
  MBJ: [18.5, -77.91, false], AUA: [12.5, -70.02, false], CUR: [12.19, -68.96, false],
  PLS: [21.77, -72.27, false], GCM: [19.29, -81.36, false], PAP: [18.58, -72.29, false],
  GUA: [14.58, -90.53, false], PTY: [9.07, -79.38, false], SJO: [9.99, -84.2, false],
  LIR: [10.59, -85.54, false], MGA: [12.14, -86.17, false], SAL: [13.44, -89.06, false],
  BOG: [4.7, -74.14, false], MDE: [6.16, -75.42, false], CLO: [3.54, -76.38, false],
  UIO: [-0.13, -78.36, false], LIM: [-12.02, -77.11, false], SCL: [-33.39, -70.79, false],
  EZE: [-34.82, -58.54, false], GRU: [-23.44, -46.47, false], GIG: [-22.81, -43.25, false],
  // Middle East, Africa, Asia, Oceania
  DXB: [25.25, 55.36, false], DOH: [25.27, 51.61, false], IST: [41.26, 28.74, false],
  TLV: [32.01, 34.89, false], CAI: [30.12, 31.41, false], CMN: [33.37, -7.59, false],
  ALG: [36.69, 3.22, false], TUN: [36.85, 10.23, false], RAK: [31.61, -8.04, false],
  AGA: [30.33, -9.41, false], DSS: [14.67, -17.07, false], LOS: [6.58, 3.32, false],
  ACC: [5.61, -0.19, false], NBO: [-1.32, 36.93, false], ADD: [8.98, 38.8, false],
  JNB: [-26.14, 28.24, false], CPT: [-33.97, 18.6, false], BKK: [13.69, 100.75, false],
  SIN: [1.36, 103.99, false], HKG: [22.31, 113.91, false], NRT: [35.77, 140.39, false],
  HND: [35.55, 139.78, false], ICN: [37.46, 126.44, false], DEL: [28.57, 77.1, false],
  BOM: [19.09, 72.87, false], BLR: [13.2, 77.71, false], HYD: [17.23, 78.43, false],
  MAA: [13.06, 80.17, false], CCU: [22.65, 88.45, false], KHI: [24.91, 67.16, false],
  LHE: [31.52, 74.4, false], ISB: [33.55, 73.1, false], DAC: [23.84, 90.4, false],
  KUL: [2.75, 101.71, false], DPS: [-8.75, 115.17, false], CGK: [-6.13, 106.66, false],
  MNL: [14.51, 121.02, false], SGN: [10.82, 106.65, false], HAN: [21.21, 105.8, false],
  SYD: [-33.95, 151.18, false], MEL: [-37.67, 144.84, false], BNE: [-27.38, 153.12, false],
  PER: [-31.94, 115.97, false], AKL: [-37.01, 174.79, false], WLG: [-41.33, 174.81, false],
  NAN: [-17.78, 177.44, false], PPT: [-17.56, -149.61, false],
};

export type DistanceBand = "short" | "medium" | "long";

// Great-circle distance band for a route, or null when either airport
// is not in the table (leave the checker question unselected then).
export function distanceBandForRoute(
  origin: string,
  destination: string,
): DistanceBand | null {
  const a = AIRPORT_COORDS[origin.toUpperCase()];
  const b = AIRPORT_COORDS[destination.toUpperCase()];
  if (!a || !b) return null;
  const rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad;
  const dLon = (b[1] - a[1]) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  const km = 6371 * 2 * Math.asin(Math.sqrt(h));
  return km <= 1500 ? "short" : km <= 3500 ? "medium" : "long";
}

// Both airports inside the EU, or null when either is unknown.
export function intraEuForRoute(
  origin: string,
  destination: string,
): boolean | null {
  const a = AIRPORT_COORDS[origin.toUpperCase()];
  const b = AIRPORT_COORDS[destination.toUpperCase()];
  if (!a || !b) return null;
  return a[2] && b[2];
}
