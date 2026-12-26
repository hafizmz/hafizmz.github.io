# Athens to Santorini through time

An interactive map of the sea route from Athens to Santorini, from the last Ice Age to a ferry crossing on 26 December 2026.

- Lower the sea to its Ice Age level and bring it back, with the year shown for each level.
- See Piraeus as an island, and how the 1610 BC eruption shaped Santorini.
- Run a 3D simulation of the 1610 BC eruption: ash cloud, collapse, waves and flooding.
- Compare maps from 1525, 1665, 1848 and 1886 with today's satellite picture.
- Follow the 2026 crossing with videos and photos, on the map or along a 3D coast.

There is also an [A3 poster](poster/athens-to-santorini-a3.pdf).

## Run it

It is a plain web page with no build step. Browsers block some of its files when it is opened directly from disk, so serve the folder:

    python3 -m http.server 8000

Then open http://localhost:8000.

## How exact it is

The map is approximate. Lowered seas are drawn on today's seabed, dates on the sea slider are estimates, and the 2026 route joins scattered GPS points, with long gaps in between. The notes in each period say more and link to the studies used. It is not for navigation.

In the eruption simulation, the settling ash and the wave travel times are computed in the browser with simple models. The older island is one reconstruction, and the clouds and wave heights are for the eye only.

## Sources and licences

No licence is given for the code, videos and photos in this repository. The material below keeps its own terms.

| Material | Source and terms |
| --- | --- |
| Satellite pictures | Contains modified Copernicus Sentinel data 2025–2026 |
| Sea depths | [EMODnet Bathymetry](https://emodnet.ec.europa.eu/en/bathymetry) |
| Land heights | [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) |
| Piri Reis maps, 1525 | Walters Art Museum W.658. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries, CC BY-NC-SA 3.0 |
| Aegean map in Blaeu's atlas, 1665, and Piraeus plan, 1886 | David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries, [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/): non-commercial use, with credit |
| Santorini chart, 1848 | Published with Leycester 1850, [Internet Archive](https://archive.org/details/jstor-1798015) |
| 3D drawing | [three.js](https://threejs.org), MIT licence |
