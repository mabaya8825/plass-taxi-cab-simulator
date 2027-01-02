// Curated real-world service areas from PLASS World Driving Simulator.
const TAXI_CITIES={
  "sacramento": {
    "id": "sacramento",
    "region": "United States",
    "name": "Sacramento",
    "label": "Sacramento, CA",
    "area": "Downtown · Capitol Park · Old Sacramento",
    "file": "sacramento-streets.json.gz",
    "metric": false,
    "destinations": [
      [
        "California State Capitol Park",
        38.576044,
        -121.49132
      ],
      [
        "Golden 1 Center",
        38.580342,
        -121.499583
      ],
      [
        "Old Sacramento Waterfront",
        38.581112,
        -121.506668
      ],
      [
        "Crocker Art Museum",
        38.577101,
        -121.50599
      ],
      [
        "Cathedral of the Blessed Sacrament",
        38.579048,
        -121.492071
      ],
      [
        "Memorial Auditorium",
        38.578927,
        -121.48563
      ],
      [
        "Sacramento Convention Center",
        38.578196,
        -121.488371
      ]
    ]
  },
  "san-francisco": {
    "id": "san-francisco",
    "region": "United States",
    "name": "San Francisco",
    "label": "San Francisco, CA",
    "area": "North Beach · Nob Hill · Waterfront",
    "file": "city-data/san-francisco.json.gz",
    "metric": false,
    "destinations": [
      [
        "Fisherman’s Wharf",
        37.808,
        -122.4155
      ],
      [
        "Pier 39",
        37.8081,
        -122.4101
      ],
      [
        "Washington Square",
        37.8009,
        -122.41
      ],
      [
        "Lombard Street",
        37.8021,
        -122.4187
      ],
      [
        "Nob Hill",
        37.7947,
        -122.4128
      ],
      [
        "Chinatown",
        37.7952,
        -122.4068
      ],
      [
        "Telegraph Hill",
        37.8021,
        -122.4059
      ],
      [
        "Embarcadero",
        37.7995,
        -122.4011
      ],
      [
        "Cable Car Museum",
        37.7947,
        -122.4117
      ],
      [
        "Transamerica Pyramid",
        37.7952,
        -122.4028
      ],
      [
        "Portsmouth Square",
        37.7947,
        -122.4051
      ]
    ]
  },
  "los-angeles": {
    "id": "los-angeles",
    "region": "United States",
    "name": "Los Angeles",
    "label": "Los Angeles, CA",
    "area": "Downtown LA · Bunker Hill · Civic Center",
    "file": "city-data/los-angeles.json.gz",
    "metric": false,
    "destinations": [
      [
        "Grand Central Market",
        34.050894,
        -118.249083
      ],
      [
        "Pershing Square",
        34.04868,
        -118.252711
      ],
      [
        "Los Angeles Central Library",
        34.05082,
        -118.255452
      ],
      [
        "The Broad",
        34.054384,
        -118.250579
      ],
      [
        "Walt Disney Concert Hall",
        34.055463,
        -118.249296
      ],
      [
        "Los Angeles City Hall",
        34.05388,
        -118.242673
      ],
      [
        "Grand Park",
        34.055412,
        -118.245784
      ]
    ]
  },
  "las-vegas": {
    "id": "las-vegas",
    "region": "United States",
    "name": "Las Vegas",
    "label": "Las Vegas, NV",
    "area": "The Strip · Paradise · Resort Corridor",
    "file": "city-data/las-vegas.json.gz",
    "metric": false,
    "destinations": [
      [
        "Bellagio Fountains",
        36.113129,
        -115.173896
      ],
      [
        "Caesars Palace",
        36.11659,
        -115.175648
      ],
      [
        "The Venetian",
        36.123545,
        -115.168985
      ],
      [
        "High Roller",
        36.117538,
        -115.168164
      ],
      [
        "Sphere / Sands Avenue",
        36.12227,
        -115.162269
      ],
      [
        "Paris Las Vegas",
        36.112215,
        -115.171104
      ],
      [
        "MGM Grand",
        36.102629,
        -115.169378
      ]
    ]
  },
  "seattle": {
    "id": "seattle",
    "region": "United States",
    "name": "Seattle",
    "label": "Seattle, WA",
    "area": "Pike Place · Belltown · Seattle Center",
    "file": "city-data/seattle.json.gz",
    "metric": false,
    "destinations": [
      [
        "Space Needle",
        47.6205,
        -122.349298
      ],
      [
        "Museum of Pop Culture",
        47.621481,
        -122.348255
      ],
      [
        "Seattle Center",
        47.622267,
        -122.351806
      ],
      [
        "Pike Place Market",
        47.609889,
        -122.3428
      ],
      [
        "Seattle Aquarium",
        47.607324,
        -122.342558
      ],
      [
        "Pier 57 / Waterfront",
        47.606078,
        -122.341655
      ],
      [
        "Seattle Central Library",
        47.606711,
        -122.332659
      ]
    ]
  },
  "chicago": {
    "id": "chicago",
    "region": "United States",
    "name": "Chicago",
    "label": "Chicago, IL",
    "area": "The Loop · Riverwalk · Magnificent Mile",
    "file": "city-data/chicago.json.gz",
    "metric": false,
    "destinations": [
      [
        "Millennium Park",
        41.882556,
        -87.622527
      ],
      [
        "Art Institute of Chicago",
        41.879414,
        -87.623957
      ],
      [
        "Willis Tower",
        41.878702,
        -87.635993
      ],
      [
        "Chicago Union Station",
        41.87869,
        -87.640389
      ],
      [
        "Chicago Theatre",
        41.885378,
        -87.627354
      ],
      [
        "Chicago Riverwalk",
        41.88656,
        -87.636568
      ],
      [
        "Tribune Tower / Magnificent Mile",
        41.890469,
        -87.62359
      ]
    ]
  },
  "new-york": {
    "id": "new-york",
    "region": "United States",
    "name": "New York City",
    "label": "New York City, NY",
    "area": "Midtown Manhattan · Theater District",
    "file": "city-data/new-york.json.gz",
    "metric": false,
    "destinations": [
      [
        "Times Square",
        40.758,
        -73.9855
      ],
      [
        "Bryant Park",
        40.753788,
        -73.983449
      ],
      [
        "Empire State Building",
        40.748524,
        -73.986038
      ],
      [
        "Madison Square Garden",
        40.750507,
        -73.993455
      ],
      [
        "Grand Central Terminal",
        40.752582,
        -73.977718
      ],
      [
        "Rockefeller Center",
        40.758845,
        -73.978801
      ],
      [
        "Herald Square",
        40.750296,
        -73.987815
      ]
    ]
  },
  "bislig": {
    "id": "bislig",
    "region": "Philippines",
    "name": "Bislig City",
    "label": "Bislig City, Philippines",
    "area": "Mangagoy · Marketsite · Tabon",
    "file": "city-data/bislig.json.gz",
    "metric": true,
    "destinations": [
      [
        "Mangagoy Public Market",
        8.189328,
        126.354324
      ],
      [
        "Mangagoy Barangay Hall",
        8.186022,
        126.354972
      ],
      [
        "Gaisano Capital Bislig",
        8.184515,
        126.35298
      ],
      [
        "Bachelor Express Bus Terminal",
        8.184926,
        126.352568
      ],
      [
        "St. Vincent de Paul Parish Church",
        8.182784,
        126.358071
      ],
      [
        "Tabon Barangay Hall",
        8.182164,
        126.361244
      ],
      [
        "Mangagoy Gymnasium",
        8.185835,
        126.355067
      ]
    ]
  },
  "davao": {
    "id": "davao",
    "region": "Philippines",
    "name": "Davao City",
    "label": "Davao City, Philippines",
    "area": "Poblacion · San Pedro · Roxas Avenue",
    "file": "city-data/davao.json.gz",
    "metric": true,
    "destinations": [
      [
        "People's Park",
        7.070749,
        125.608531
      ],
      [
        "Davao City Hall",
        7.064662,
        125.607961
      ],
      [
        "San Pedro Cathedral",
        7.064725,
        125.609481
      ],
      [
        "Roxas Night Market",
        7.070222,
        125.613549
      ],
      [
        "Ateneo de Davao University",
        7.072356,
        125.612864
      ],
      [
        "Davao City Library",
        7.072776,
        125.610956
      ],
      [
        "Gaisano Mall of Davao",
        7.077765,
        125.61411
      ]
    ]
  },
  "manila": {
    "id": "manila",
    "region": "Philippines",
    "name": "Manila",
    "label": "Manila, Philippines",
    "area": "Intramuros · Rizal Park · Binondo",
    "file": "city-data/manila.json.gz",
    "metric": true,
    "destinations": [
      [
        "Fort Santiago",
        14.594089,
        120.970603
      ],
      [
        "Manila Cathedral",
        14.591661,
        120.973556
      ],
      [
        "San Agustin Church",
        14.589018,
        120.975238
      ],
      [
        "Rizal Park",
        14.58156,
        120.976577
      ],
      [
        "National Museum",
        14.587072,
        120.980946
      ],
      [
        "Manila City Hall",
        14.589096,
        120.980675
      ],
      [
        "Binondo Church",
        14.600068,
        120.974618
      ]
    ]
  },
  "london": {
    "id": "london",
    "region": "Europe",
    "name": "London",
    "label": "London, UK",
    "area": "Westminster · Whitehall · South Bank",
    "file": "city-data/london.json.gz",
    "metric": false,
    "destinations": [
      [
        "Buckingham Palace",
        51.5014,
        -0.1419
      ],
      [
        "Westminster Abbey",
        51.499406,
        -0.127429
      ],
      [
        "Big Ben",
        51.500704,
        -0.124572
      ],
      [
        "Westminster Bridge / London Eye view",
        51.500826,
        -0.12099
      ],
      [
        "Trafalgar Square",
        51.508566,
        -0.127709
      ],
      [
        "Whitehall",
        51.504856,
        -0.126534
      ],
      [
        "St James’s Square",
        51.507107,
        -0.135231
      ]
    ]
  },
  "paris": {
    "id": "paris",
    "region": "Europe",
    "name": "Paris",
    "label": "Paris, France",
    "area": "Eiffel Tower · Trocadéro · Champs-Élysées",
    "file": "city-data/paris.json.gz",
    "metric": true,
    "destinations": [
      [
        "Eiffel Tower",
        48.858264,
        2.294512
      ],
      [
        "Place du Trocadéro",
        48.862106,
        2.288502
      ],
      [
        "Arc de Triomphe",
        48.873746,
        2.295029
      ],
      [
        "Avenue des Champs-Élysées",
        48.87236,
        2.299499
      ],
      [
        "Pont de l’Alma",
        48.863437,
        2.301851
      ],
      [
        "Palais de Tokyo",
        48.862974,
        2.295497
      ],
      [
        "École Militaire",
        48.854329,
        2.306003
      ]
    ]
  },
  "rome": {
    "id": "rome",
    "region": "Europe",
    "name": "Rome",
    "label": "Rome, Italy",
    "area": "Colosseum · Historic Centre · Spanish Steps",
    "file": "city-data/rome.json.gz",
    "metric": true,
    "destinations": [
      [
        "Colosseum",
        41.890393,
        12.492279
      ],
      [
        "Roman Forum",
        41.891457,
        12.484871
      ],
      [
        "Piazza Venezia",
        41.895993,
        12.482157
      ],
      [
        "Trevi Fountain",
        41.900902,
        12.48327
      ],
      [
        "Pantheon",
        41.8986,
        12.4768
      ],
      [
        "Piazza Navona",
        41.899051,
        12.473093
      ],
      [
        "Spanish Steps",
        41.905823,
        12.482519
      ]
    ]
  },
  "tokyo": {
    "id": "tokyo",
    "region": "Asia & Pacific",
    "name": "Tokyo",
    "label": "Tokyo, Japan",
    "area": "Shibuya · Miyashita Park · Omotesando",
    "file": "city-data/tokyo.json.gz",
    "metric": true,
    "destinations": [
      [
        "Shibuya Scramble Crossing",
        35.659482,
        139.700573
      ],
      [
        "Shibuya Stream",
        35.657218,
        139.702995
      ],
      [
        "Shibuya Hikarie",
        35.659054,
        139.703552
      ],
      [
        "Miyashita Park",
        35.662094,
        139.701807
      ],
      [
        "Omotesando Hills",
        35.66714,
        139.708931
      ],
      [
        "Shibuya Scramble Square",
        35.658441,
        139.70213
      ],
      [
        "Shibuya Hachiko Statue",
        35.65906,
        139.700628
      ]
    ]
  },
  "sydney": {
    "id": "sydney",
    "region": "Asia & Pacific",
    "name": "Sydney",
    "label": "Sydney, Australia",
    "area": "Circular Quay · The Rocks · CBD",
    "file": "city-data/sydney.json.gz",
    "metric": true,
    "destinations": [
      [
        "Opera House / Macquarie Street",
        -33.858941,
        151.213528
      ],
      [
        "Circular Quay",
        -33.861629,
        151.212167
      ],
      [
        "Museum of Contemporary Art / The Rocks",
        -33.859867,
        151.209071
      ],
      [
        "Royal Botanic Gardens",
        -33.864819,
        151.212771
      ],
      [
        "Hyde Park",
        -33.871629,
        151.211398
      ],
      [
        "Sydney Town Hall",
        -33.873206,
        151.206211
      ],
      [
        "Darling Harbour",
        -33.874232,
        151.201049
      ]
    ]
  }
};
