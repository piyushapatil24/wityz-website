// Longitude/latitude ko map ke x/y mein badalta hai (Miller projection, 1200 x 595)
export const MAP_W = 1200;
export const MAP_H = 595;
const S = MAP_W / 354;
const miller = (lat) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * (Math.PI / 180))) * (180 / Math.PI);
export const project = (lon, lat) => [(lon + 173) * S, (miller(80.5) - miller(lat)) * S];
