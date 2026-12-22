const MARKETS = [
    {
        "name": "APMC Pune Market",
        "district": "Pune",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2180
            },
            {
                "name": "Bajra (Pearl Millet)",
                "price": 2500
            },
            {
                "name": "Wheat (Lokwan)",
                "price": 2480
            },
            {
                "name": "Jowar (Sorghum)",
                "price": 3150
            },
            {
                "name": "Onion",
                "price": 1850
            }
        ]
    },
    {
        "name": "APMC Solapur Market",
        "district": "Solapur",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2120
            },
            {
                "name": "Jowar (Sorghum)",
                "price": 3200
            },
            {
                "name": "Bajra (Pearl Millet)",
                "price": 2520
            },
            {
                "name": "Gram (Chana)",
                "price": 5350
            },
            {
                "name": "Soybean",
                "price": 4550
            }
        ]
    },
    {
        "name": "APMC Latur Market",
        "district": "Latur",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2150
            },
            {
                "name": "Soybean",
                "price": 4600
            },
            {
                "name": "Tur (Pigeon Pea)",
                "price": 7150
            },
            {
                "name": "Gram (Chana)",
                "price": 5400
            },
            {
                "name": "Wheat (Lokwan)",
                "price": 2450
            }
        ]
    },
    {
        "name": "APMC Nashik Market",
        "district": "Nashik",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2100
            },
            {
                "name": "Onion",
                "price": 1800
            },
            {
                "name": "Wheat (Lokwan)",
                "price": 2420
            },
            {
                "name": "Bajra (Pearl Millet)",
                "price": 2480
            },
            {
                "name": "Soybean",
                "price": 4520
            }
        ]
    },
    {
        "name": "APMC Nagpur Market",
        "district": "Nagpur",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2140
            },
            {
                "name": "Paddy (Rice)",
                "price": 2850
            },
            {
                "name": "Tur (Pigeon Pea)",
                "price": 7100
            },
            {
                "name": "Soybean",
                "price": 4580
            },
            {
                "name": "Gram (Chana)",
                "price": 5380
            }
        ]
    },
    {
        "name": "APMC Akola Market",
        "district": "Akola",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2130
            },
            {
                "name": "Tur (Pigeon Pea)",
                "price": 7100
            },
            {
                "name": "Soybean",
                "price": 4590
            },
            {
                "name": "Gram (Chana)",
                "price": 5420
            },
            {
                "name": "Wheat (Lokwan)",
                "price": 2440
            }
        ]
    },
    {
        "name": "APMC Mumbai Market (Vashi)",
        "district": "Mumbai",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2220
            },
            {
                "name": "Wheat (Lokwan)",
                "price": 2550
            },
            {
                "name": "Onion",
                "price": 1950
            },
            {
                "name": "Potato",
                "price": 1750
            },
            {
                "name": "Sugar",
                "price": 3800
            }
        ]
    },
    {
        "name": "APMC Kolhapur Market",
        "district": "Kolhapur",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2160
            },
            {
                "name": "Jaggery (Gur)",
                "price": 4100
            },
            {
                "name": "Soybean",
                "price": 4560
            },
            {
                "name": "Turmeric",
                "price": 12500
            },
            {
                "name": "Rice (Indrayani)",
                "price": 3600
            }
        ]
    },
    {
        "name": "APMC Aurangabad Market",
        "district": "Aurangabad",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2110
            },
            {
                "name": "Bajra (Pearl Millet)",
                "price": 2490
            },
            {
                "name": "Cotton",
                "price": 7200
            },
            {
                "name": "Wheat",
                "price": 2430
            },
            {
                "name": "Gram (Chana)",
                "price": 5360
            }
        ]
    },
    {
        "name": "APMC Amravati Market",
        "district": "Amravati",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2125
            },
            {
                "name": "Cotton",
                "price": 7150
            },
            {
                "name": "Soybean",
                "price": 4570
            },
            {
                "name": "Tur (Pigeon Pea)",
                "price": 7120
            },
            {
                "name": "Gram (Chana)",
                "price": 5390
            }
        ]
    },
    {
        "name": "APMC Jalgaon Market",
        "district": "Jalgaon",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2090
            },
            {
                "name": "Banana",
                "price": 1200
            },
            {
                "name": "Wheat",
                "price": 2410
            },
            {
                "name": "Bajra",
                "price": 2460
            },
            {
                "name": "Cotton",
                "price": 7180
            }
        ]
    },
    {
        "name": "APMC Nanded Market",
        "district": "Nanded",
        "crops": [
            {
                "name": "Maize (Corn)",
                "price": 2115
            },
            {
                "name": "Jowar",
                "price": 3140
            },
            {
                "name": "Soybean",
                "price": 4540
            },
            {
                "name": "Tur (Pigeon Pea)",
                "price": 7080
            },
            {
                "name": "Cotton",
                "price": 7120
            }
        ]
    }
];
