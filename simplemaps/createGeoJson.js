#!/usr/bin/env node
// This script creates city.json and map.geojson. It has to be run once only.
import fs from 'fs/promises';
const features = [].concat(...await Promise.all(['cn', 'tw', 'vn', 'la', 'kh', 'th', 'mm', 'bd', 'bt', 'np', 'in', 'pk', 'lk', 'mv', 'ph', 'mp', 'gu', 'pw', 'my', 'sg', 'bn', 'id', 'pg', 'jp', 'kr', 'kp', 'mn', 'af', 'ir', 'tj', 'kg', 'tm', 'uz', 'kz'].map(async c => { // The json files were downloaded from https://www.simplemaps.com/
	const { features } = await fs.readFile(`${c}.json`).then(JSON.parse);
	return features;
})));
await fs.writeFile('city.json', JSON.stringify(features.map(feature => ({ city: `${feature.properties.id} ${feature.properties.name}` })), null, '	')); // Prepend id to name, to avoid conflicts: Punjab appears in both India and Pakistan, National Capital appears in both Philippines and Papua New Guinea.
await fs.writeFile('map.geojson', [ '{"type":"FeatureCollection","features":[', ...features.map((f, i) => `${JSON.stringify({type: f.type, properties: { name: `${f.properties.id} ${f.properties.name}` }, geometry: f.geometry})}${i + 1 < features.length ? ',' : ''}`), ']}' ].join('\n')); // Output each feature at a separate line.
