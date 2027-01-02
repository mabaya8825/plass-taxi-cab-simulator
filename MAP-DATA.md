# Real-world map data

PLASS Taxi includes these 15 service areas from the user’s [PLASS World Driving Simulator](https://github.com/mabaya8825/PLASS-World-Driving-Simulator). Road centerlines, mapped directions, buildings, parks and water geometry are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/). The bundled datasets are machine-readable; they are loaded locally without live map tiles or routing requests.

| Service area | Source dataset | Bundled file |
|---|---|---|
| Sacramento, CA | [cities/sacramento.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/sacramento.json.gz) | sacramento-streets.json.gz |
| San Francisco, CA | [world.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/world.json.gz) | city-data/san-francisco.json.gz |
| Los Angeles, CA | [cities/los-angeles.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/los-angeles.json.gz) | city-data/los-angeles.json.gz |
| Las Vegas, NV | [cities/las-vegas.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/las-vegas.json.gz) | city-data/las-vegas.json.gz |
| Seattle, WA | [cities/seattle.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/seattle.json.gz) | city-data/seattle.json.gz |
| Chicago, IL | [cities/chicago.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/chicago.json.gz) | city-data/chicago.json.gz |
| New York City, NY | [cities/new-york.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/new-york.json.gz) | city-data/new-york.json.gz |
| Bislig City, Philippines | [cities/bislig.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/bislig.json.gz) | city-data/bislig.json.gz |
| Davao City, Philippines | [cities/davao.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/davao.json.gz) | city-data/davao.json.gz |
| Manila, Philippines | [cities/manila.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/manila.json.gz) | city-data/manila.json.gz |
| London, UK | [cities/london.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/london.json.gz) | city-data/london.json.gz |
| Paris, France | [cities/paris.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/paris.json.gz) | city-data/paris.json.gz |
| Rome, Italy | [cities/rome.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/rome.json.gz) | city-data/rome.json.gz |
| Tokyo, Japan | [cities/tokyo.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/tokyo.json.gz) | city-data/tokyo.json.gz |
| Sydney, Australia | [cities/sydney.json.gz](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/sydney.json.gz) | city-data/sydney.json.gz |

The app covers selected city districts, not full metropolitan areas. Pickup and destination markers are snapped to nearby connected mapped street nodes. Drivers follow stored one-way road directions and a modeled speed profile. Actual turn restrictions, closures, legal pickup zones, fares and live traffic conditions are not modeled. All bookings, vehicle movement and payments are simulated. Cities have independent fleets, ride histories and financial records; inactive cities pause until selected again.
