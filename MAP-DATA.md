# Sacramento map data

`sacramento-streets.json.gz` is the Sacramento mapped city dataset reused from the user's
[PLASS World Driving Simulator](https://github.com/mabaya8825/PLASS-World-Driving-Simulator/blob/main/cities/sacramento.json.gz).
Its road centerlines, mapped road directions, building footprints and other geographic geometry
are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under the
[Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/).
The bundled dataset is provided in machine-readable form. The app does not fetch live map tiles or
call a public routing server.

The simulation routes between road nodes near seven selected landmarks in the mapped downtown
district, using a directed road graph and modeled travel speeds. It does not cover the entire
Sacramento metropolitan area, and does not model every turn restriction, real-time closure,
traffic condition, or legal pickup zone. All people, vehicle movement, bookings and money are
simulated. It is not a navigation or ride-hailing service.

Source data blob: 98245bc6c2890cdf3b4680c6abb342a9ec99a0e5.
