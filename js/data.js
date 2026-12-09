/*
  Newborn screening data for the 22 Arab League countries (edit here; the map, panel, table and timeline update).

  order      the order countries are stepped through with the arrow keys (and listed in guess mode)

  For each country (ISO-style code):
    count      number of conditions on the official national panel (0 = no national programme)
    status     "national" or "none"
    since      year the national programme started (null if none)
    headline   sentence shown beside the blood spot after the reveal
    timeline   [{ y: year, n: panel size from that year, t: what changed }]  - drives the timeline
    groups     [[group name, [disorders...]], ...]                            - the full list
    partialList  true if the published list is incomplete (Qatar)
    note       context shown under the list
    sources    [{ label, doi }] or [{ label, url }]
*/
window.NBS_DATA = {
  "asOf": "December 2026",
  "countries": {
    "MRT": {
      "name": "Mauritania",
      "ar": "موريتانيا",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "No programme or plans have been reported.",
      "timeline": [],
      "groups": [],
      "note": "Studies have documented G6PD deficiency and haemoglobin disorders and support screening, but the 2024 global review found no effort to start a national programme.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "MAR": {
      "name": "Morocco",
      "ar": "المغرب",
      "count": 1,
      "status": "national",
      "since": 2012,
      "headline": "1 condition: CH, rolled out region by region",
      "timeline": [
        {
          "y": 2012,
          "n": 1,
          "t": "Ministry CH screening starts in the Rabat region"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism"
          ]
        ]
      ],
      "note": "Ministry circulars in 2013 asked all birth facilities to screen for CH, but rollout is still regional: the Oriental region began sampling only in March 2024.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Wahoud et al. 2025, Int J Neonatal Screen 11:55",
          "doi": "10.3390/ijns11030055"
        },
        {
          "label": "Maniar et al. 2018, East Mediterr Health J 24:1066",
          "doi": "10.26719/2018.24.11.1066"
        }
      ]
    },
    "DZA": {
      "name": "Algeria",
      "ar": "الجزائر",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "No national programme; CH is often found late.",
      "timeline": [],
      "groups": [],
      "note": "Without screening, CH is often diagnosed late, and Algerian paediatricians have called for national CH screening. A 2026 press report mentions a pilot for CH and PKU, with no published details.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Djermane et al. 2025, Int J Neonatal Screen 11:78",
          "doi": "10.3390/ijns11030078"
        },
        {
          "label": "Algérie360 press report (18 Feb 2026)",
          "url": "https://www.algerie360.com/sante-en-algerie-le-defi-colossal-des-maladies-rares-et-de-lacces-aux-soins/"
        }
      ]
    },
    "TUN": {
      "name": "Tunisia",
      "ar": "تونس",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Pilot studies only; no national programme.",
      "timeline": [],
      "groups": [],
      "note": "A 1990s IAEA-backed CH pilot planned nine screening centres that were never built. Later pilots, such as cord-blood haemoglobin screening in Bizerte (published 2025), have not led to a national programme.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Ouragini et al. 2025, Int J Neonatal Screen 11:107",
          "doi": "10.3390/ijns11040107"
        }
      ]
    },
    "LBY": {
      "name": "Libya",
      "ar": "ليبيا",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Only targeted testing of high-risk babies.",
      "timeline": [],
      "groups": [],
      "note": "Babies of diabetic mothers are tested for CH and babies with cataracts for galactosaemia. A 2019 committee planned a central screening laboratory in Tripoli, but it has not been funded.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "AlObaidy 2013, Qatar Med J 2013:18",
          "doi": "10.5339/qmj.2013.18"
        }
      ]
    },
    "EGY": {
      "name": "Egypt",
      "ar": "مصر",
      "count": 19,
      "status": "national",
      "since": 2000,
      "headline": "19 disorders on the national panel (Presidential initiative, 2021)",
      "timeline": [
        {
          "y": 2000,
          "n": 1,
          "t": "National congenital hypothyroidism screening begins"
        },
        {
          "y": 2015,
          "n": 2,
          "t": "PKU added"
        },
        {
          "y": 2021,
          "n": 19,
          "t": "Presidential initiative expands the panel to 19"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism",
            "Congenital adrenal hyperplasia"
          ]
        ],
        [
          "Red cell",
          [
            "G6PD deficiency (favism)"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria",
            "Tetrahydrobiopterin (BH4) deficiency",
            "Maple syrup urine disease",
            "Tyrosinaemia type I",
            "Homocystinuria"
          ]
        ],
        [
          "Urea cycle",
          [
            "Citrullinaemia",
            "Argininaemia",
            "OTC deficiency"
          ]
        ],
        [
          "Organic acid",
          [
            "Isovaleric acidaemia",
            "Propionic / methylmalonic acidaemia",
            "Organic acidaemia (as listed by MOHP)"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "Fatty acid oxidation disorders"
          ]
        ],
        [
          "Other enzyme",
          [
            "Galactosaemia",
            "Biotinidase deficiency"
          ]
        ],
        [
          "Other",
          [
            "Cystic fibrosis",
            "Hereditary hyperlipidaemia (as listed by MOHP)"
          ]
        ]
      ],
      "note": "Phase 1 (since July 2021) covers newborns in Ministry of Health NICUs; universal coverage is Phase 2. Other newborns get routine CH and PKU screening.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "MOHP list of 19 diseases (Egypt Today, 23 May 2023)",
          "url": "https://www.egypttoday.com/Article/1/124588/Egypt-s-health-initiative-targets-early-detection-of-19-genetic"
        },
        {
          "label": "MOHP update, Phase 1 still in NICUs (Egypt Today, 15 Aug 2026)",
          "url": "https://www.egypttoday.com/Article/1/148902/100M-Healthy-Lives-Initiative-792K-newborns-screened-for-genetic-diseases"
        }
      ]
    },
    "SDN": {
      "name": "Sudan",
      "ar": "السودان",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Screening happens only in research studies.",
      "timeline": [],
      "groups": [],
      "note": "Research studies only. Paediatricians have called for national CH screening since 2012.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38 (Table 10: studies, no programme)",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Babiker et al. 2012, Sudan J Paediatr 12(2):7-16 (PMC4949903)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4949903/"
        }
      ]
    },
    "DJI": {
      "name": "Djibouti",
      "ar": "جيبوتي",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "No information on any screening.",
      "timeline": [],
      "groups": [],
      "note": "The 2024 global review could not obtain any information on newborn screening, for about 25,000 births a year.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38 (Table 10: no information)",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "SOM": {
      "name": "Somalia",
      "ar": "الصومال",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "No information on any screening.",
      "timeline": [],
      "groups": [],
      "note": "The 2024 global review could not obtain any information, for a country with about 775,000 births a year and an infant mortality of 68 per 1,000.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38 (Table 10: no information)",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "COM": {
      "name": "Comoros",
      "ar": "جزر القمر",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Interest in sickle cell screening, but no programme.",
      "timeline": [],
      "groups": [],
      "note": "Partner organisations have shown interest in sickle cell screening, but the 2024 global review found no newborn screening programme of any kind.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38 (Table 10: interest, no programme)",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "PSE": {
      "name": "Palestine",
      "ar": "فلسطين",
      "count": 2,
      "status": "national",
      "since": 1994,
      "headline": "2 conditions: CH and PKU",
      "timeline": [
        {
          "y": 1994,
          "n": 2,
          "t": "CH and PKU screening begins (West Bank and Gaza)"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria"
          ]
        ]
      ],
      "note": "Separate labs serve the West Bank and Gaza. Reagent shortages interrupted testing in 2015 and 2021, and newborn services in Gaza have been severely disrupted since October 2023.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "UN/WHO: Gaza screening reagent shortage (Nov 2015)",
          "url": "https://www.un.org/unispal/?p=201567"
        },
        {
          "label": "WHO EMRO: health services in the Gaza war",
          "url": "https://www.emro.who.int/opt/priority-areas/feed/atom.html"
        }
      ]
    },
    "LBN": {
      "name": "Lebanon",
      "ar": "لبنان",
      "count": 1,
      "status": "national",
      "since": 2018,
      "headline": "1 condition, SCID, on the government programme",
      "timeline": [
        {
          "y": 2018,
          "n": 1,
          "t": "Government programme for immune deficiency (SCID) screening"
        }
      ],
      "groups": [
        [
          "Immune",
          [
            "Severe combined immunodeficiency (SCID)"
          ]
        ]
      ],
      "note": "Since the mid-1990s, university laboratories have offered fee-based screening for up to about 30 disorders (including CH, PKU, G6PD deficiency and tandem-MS disorders), reaching over half of babies. It is not a mandated national panel, so it is not counted.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Skrinska et al. 2020, Int J Neonatal Screen 6:12",
          "doi": "10.3390/ijns6010012"
        },
        {
          "label": "Khneisser et al. 2015, J Med Screen 22:182",
          "doi": "10.1177/0969141315590675"
        },
        {
          "label": "MOPH Lebanon: national immune-deficiency screening launch (Jan 2018)",
          "url": "https://moph.gov.lb/en/Pages/0/15501/launching-of-the-national-campaign-for-early-detection-of-primary-immune-deficiency-"
        }
      ]
    },
    "SYR": {
      "name": "Syria",
      "ar": "سوريا",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Only military-hospital newborns get a limited panel.",
      "timeline": [],
      "groups": [],
      "note": "Since early 2019 a limited panel has been offered to newborns in military hospitals only. Hospital studies report a high CH incidence.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Al Saoud et al. 2019, Qatar Med J 2019:7",
          "doi": "10.5339/qmj.2019.7"
        }
      ]
    },
    "JOR": {
      "name": "Jordan",
      "ar": "الأردن",
      "count": 3,
      "status": "national",
      "since": 2006,
      "headline": "3 conditions on the Ministry of Health panel",
      "timeline": [
        {
          "y": 2006,
          "n": 1,
          "t": "National PKU screening"
        },
        {
          "y": 2008,
          "n": 2,
          "t": "Congenital hypothyroidism added"
        },
        {
          "y": 2012,
          "n": 3,
          "t": "G6PD deficiency added"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism"
          ]
        ],
        [
          "Red cell",
          [
            "G6PD deficiency (favism)"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria"
          ]
        ]
      ],
      "note": "Covers all newborns, including refugees. A 2024 global review lists 29 conditions, but the Ministry of Health programme manual (2022) covers these 3.",
      "sources": [
        {
          "label": "Dababneh et al. 2022, Children 9:402",
          "doi": "10.3390/children9030402"
        },
        {
          "label": "MOH-UNICEF Newborn Screening Programme Manual (2022)",
          "url": "https://www.unicef.org/jordan/reports/newborns-screening-program-manual"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "IRQ": {
      "name": "Iraq",
      "ar": "العراق",
      "count": 3,
      "status": "national",
      "since": 2013,
      "headline": "3 conditions: CH, PKU and galactosaemia",
      "timeline": [
        {
          "y": 2013,
          "n": 3,
          "t": "Ministry pilot in Baghdad and Karbala: CH, PKU, galactosaemia"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria"
          ]
        ],
        [
          "Other enzyme",
          [
            "Galactosaemia (classical)"
          ]
        ]
      ],
      "note": "Began as a 2013 Ministry of Health pilot in Baghdad and Karbala; the 2024 global review marks coverage below 50%. A fee-based project in Duhok has offered a wider panel since 2018.",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Jameel & Mehe 2024, Mil Med Sci Lett 93:39",
          "doi": "10.31482/mmsl.2022.057"
        },
        {
          "label": "MOH & USAID, National Guideline of Newborn Screening (2014)",
          "url": "https://pdf.usaid.gov/pdf_docs/PA00KBT5.pdf"
        }
      ]
    },
    "KWT": {
      "name": "Kuwait",
      "ar": "الكويت",
      "count": 22,
      "status": "national",
      "since": 2005,
      "headline": "22 disorders, with every newborn covered since 2019",
      "timeline": [
        {
          "y": 2005,
          "n": 2,
          "t": "National PKU and CH screening in public hospitals"
        },
        {
          "y": 2014,
          "n": 22,
          "t": "Tandem MS expansion to 22 disorders"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism",
            "Congenital adrenal hyperplasia"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria",
            "Maple syrup urine disease",
            "Tyrosinaemia type I",
            "Homocystinuria"
          ]
        ],
        [
          "Urea cycle",
          [
            "Argininosuccinic aciduria",
            "Citrullinaemia type I"
          ]
        ],
        [
          "Organic acid",
          [
            "Propionic acidaemia",
            "Methylmalonic acidaemia",
            "Isovaleric acidaemia",
            "Glutaric acidaemia type I",
            "3-MCC deficiency",
            "HMG-CoA lyase deficiency",
            "Beta-ketothiolase deficiency",
            "Multiple carboxylase deficiency"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "MCAD deficiency",
            "VLCAD deficiency",
            "LCHAD deficiency",
            "Trifunctional protein deficiency"
          ]
        ],
        [
          "Other enzyme",
          [
            "Galactosaemia (classic)",
            "Biotinidase deficiency"
          ]
        ]
      ],
      "note": "Expanded in October 2014; private hospitals joined in 2015, and all newborns have been covered since May 2019. Hearing and pulse-oximetry screening are also part of the programme.",
      "sources": [
        {
          "label": "Alsharhan et al. 2021, Int J Neonatal Screen 7:56",
          "doi": "10.3390/ijns7030056"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "SAU": {
      "name": "Saudi Arabia",
      "ar": "السعودية",
      "count": 21,
      "status": "national",
      "since": 2005,
      "headline": "21 disorders on the national panel",
      "timeline": [
        {
          "y": 2005,
          "n": 16,
          "t": "National programme launched with 16 disorders"
        },
        {
          "y": 2024,
          "n": 21,
          "t": "Panel reaches 21, now including blood disorders"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism",
            "Congenital adrenal hyperplasia"
          ]
        ],
        [
          "Haemoglobin & red cell",
          [
            "Sickle cell disease",
            "Thalassaemia",
            "G6PD deficiency"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria",
            "Maple syrup urine disease",
            "Homocystinuria"
          ]
        ],
        [
          "Urea cycle",
          [
            "Argininosuccinic aciduria",
            "Citrullinaemia"
          ]
        ],
        [
          "Organic acid",
          [
            "Propionic acidaemia",
            "Methylmalonic acidaemia",
            "3-MCC deficiency",
            "Glutaric acidaemia type I",
            "Isovaleric acidaemia",
            "HMG-CoA lyase deficiency",
            "Beta-ketothiolase deficiency"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "MCAD deficiency",
            "VLCAD deficiency"
          ]
        ],
        [
          "Other enzyme",
          [
            "Galactosaemia",
            "Biotinidase deficiency"
          ]
        ]
      ],
      "note": "As listed by the Ministry of Health (updated September 2024). A 2026 review counts the 2024 panel as 20; the difference is grouping.",
      "sources": [
        {
          "label": "Saudi MOH, National Newborn Screening Program (21 diseases)",
          "url": "https://www.moh.gov.sa/en/awarenessplateform/ChildsHealth/Pages/NewbornBabies.aspx"
        },
        {
          "label": "Alfadhel et al. 2017, J Paediatr Child Health 53:585",
          "doi": "10.1111/jpc.13469"
        },
        {
          "label": "Mujamammi 2026, Int J Neonatal Screen 12:35",
          "doi": "10.3390/ijns12020035"
        }
      ]
    },
    "BHR": {
      "name": "Bahrain",
      "ar": "البحرين",
      "count": 2,
      "status": "national",
      "since": 2007,
      "headline": "2 conditions, both red-cell disorders",
      "timeline": [
        {
          "y": 2007,
          "n": 2,
          "t": "MOH screening for haemoglobinopathies and G6PD deficiency"
        }
      ],
      "groups": [
        [
          "Haemoglobin & red cell",
          [
            "Sickle cell disease (incl. sickle-beta-thalassaemia)",
            "G6PD deficiency"
          ]
        ]
      ],
      "note": "Runs in Ministry of Health maternity units. There is no government-wide mandate; private hospitals use their own panels.",
      "sources": [
        {
          "label": "Al Arrayed & Al Hajeri 2012, Adv Hematol 2012:903219",
          "doi": "10.1155/2012/903219"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "QAT": {
      "name": "Qatar",
      "ar": "قطر",
      "count": 72,
      "status": "national",
      "since": 2003,
      "headline": "72 disorders, the largest panel in the region",
      "timeline": [
        {
          "y": 1996,
          "n": 1,
          "t": "Cord-blood congenital hypothyroidism screening"
        },
        {
          "y": 2003,
          "n": 28,
          "t": "Expanded tandem MS programme with Heidelberg (28 conditions)"
        },
        {
          "y": 2023,
          "n": 72,
          "t": "Panel reaches 72 disorders"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism"
          ]
        ],
        [
          "Haemoglobin & red cell",
          [
            "Haemoglobinopathies (added 2014)"
          ]
        ],
        [
          "Amino acid",
          [
            "Classical homocystinuria",
            "Phenylketonuria",
            "Maple syrup urine disease",
            "Tyrosinaemia type I",
            "Tyrosinaemia type II",
            "Tyrosinaemia type III"
          ]
        ],
        [
          "Urea cycle",
          [
            "Citrin deficiency",
            "Argininosuccinic aciduria",
            "Citrullinaemia type I"
          ]
        ],
        [
          "Organic acid",
          [
            "3-MCC deficiency",
            "Methylmalonic acidaemia",
            "Glutaric acidaemia type I",
            "Propionic acidaemia",
            "HMG-CoA lyase deficiency",
            "Malonyl-CoA decarboxylase deficiency",
            "Isovaleric acidaemia",
            "SBCAD deficiency"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "Primary carnitine deficiency",
            "MCAD deficiency",
            "SCAD deficiency",
            "VLCAD deficiency",
            "Glutaric acidaemia type II"
          ]
        ],
        [
          "Other enzyme",
          [
            "Galactosaemia (GALT)",
            "Galactosaemia (GALK)",
            "Biotinidase deficiency (partial & profound)"
          ]
        ]
      ],
      "partialList": true,
      "note": "No itemised list of all 72 is published. Shown: disorders the programme detected in 2010 to 2023, plus CH and haemoglobin screening. Earlier counts: 28 to 32 at launch, over 80 in 2019.",
      "sources": [
        {
          "label": "Jamaleddin et al. 2025, Int J Neonatal Screen 11:50",
          "doi": "10.3390/ijns11030050"
        },
        {
          "label": "Lindner et al. 2007, J Inherit Metab Dis 30:522",
          "doi": "10.1007/s10545-007-0553-7"
        },
        {
          "label": "HMC statement: 72 disorders (Gulf Times, 21 Dec 2023)",
          "url": "https://www.gulf-times.com/article/673988/qatar/over-428000-newborns-screened-in-20-years"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "ARE": {
      "name": "United Arab Emirates",
      "short": "UAE",
      "ar": "الإمارات",
      "count": 36,
      "status": "national",
      "since": 1995,
      "headline": "36 blood-spot disorders in the 2024 standard",
      "timeline": [
        {
          "y": 1995,
          "n": 1,
          "t": "National programme starts with PKU"
        },
        {
          "y": 1998,
          "n": 2,
          "t": "Congenital hypothyroidism added"
        },
        {
          "y": 2011,
          "n": 16,
          "t": "Tandem MS introduced: 16 disorders"
        },
        {
          "y": 2024,
          "n": 36,
          "t": "36 disorders listed in the 2024 screening standard"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism",
            "Congenital adrenal hyperplasia"
          ]
        ],
        [
          "Haemoglobin & red cell",
          [
            "Sickle cell anaemia (Hb SS)",
            "Sickle cell disease (Hb SC)",
            "Hb S/beta-thalassaemia",
            "Thalassaemia major",
            "Variant haemoglobinopathies (incl. Hb E)",
            "G6PD deficiency"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria",
            "Tyrosinaemia types I–III",
            "Maple syrup urine disease",
            "Biopterin cofactor defects",
            "Classic homocystinuria",
            "Hypermethioninaemia"
          ]
        ],
        [
          "Urea cycle",
          [
            "Argininosuccinic aciduria",
            "Citrullinaemia types I & II",
            "Argininaemia"
          ]
        ],
        [
          "Organic acid",
          [
            "Glutaric acidaemia type I",
            "Isovaleric acidaemia",
            "Methylmalonic acidaemia (MUT, cblA, cblB)",
            "Propionic acidaemia",
            "HMG-CoA lyase deficiency",
            "Beta-ketothiolase deficiency",
            "Holocarboxylase synthetase deficiency"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "MCAD deficiency",
            "VLCAD deficiency",
            "LCHAD deficiency",
            "Trifunctional protein deficiency",
            "Carnitine uptake defect",
            "Glutaric acidaemia type II",
            "CPT I deficiency",
            "CPT II deficiency",
            "Carnitine-acylcarnitine translocase deficiency"
          ]
        ],
        [
          "Other enzyme",
          [
            "Biotinidase deficiency",
            "Galactosaemia"
          ]
        ],
        [
          "Other",
          [
            "Cystic fibrosis"
          ]
        ]
      ],
      "note": "From Appendix 7 of the Abu Dhabi DoH standard (v4, 2024); samples are tested at the federal EHS screening centre. A 2024 global review counts 49 blood-spot conditions.",
      "sources": [
        {
          "label": "DoH Abu Dhabi, Standard for Newborn Screening Requirements v4 (2024)",
          "url": "https://www.doh.gov.ae/-/media/5CF37EB2567A4964843F5BC9D83DD156.ashx"
        },
        {
          "label": "Al Hosani et al. 2014, East Mediterr Health J 20:17",
          "doi": "10.26719/2014.20.1.17"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "OMN": {
      "name": "Oman",
      "ar": "عمان",
      "count": 23,
      "status": "national",
      "since": 2005,
      "headline": "23 disorders since 2025, starting in Muscat",
      "timeline": [
        {
          "y": 2005,
          "n": 1,
          "t": "National congenital hypothyroidism screening (cord blood)"
        },
        {
          "y": 2025,
          "n": 23,
          "t": "Expanded programme starts in Muscat: 23 disorders"
        }
      ],
      "groups": [
        [
          "Endocrine",
          [
            "Congenital hypothyroidism",
            "Congenital adrenal hyperplasia"
          ]
        ],
        [
          "Amino acid",
          [
            "Phenylketonuria",
            "Maple syrup urine disease",
            "Tyrosinaemia type I",
            "Homocystinuria"
          ]
        ],
        [
          "Urea cycle",
          [
            "Citrullinaemia type I",
            "Argininosuccinic aciduria"
          ]
        ],
        [
          "Organic acid",
          [
            "Propionic acidaemia",
            "Methylmalonic acidaemia",
            "Isovaleric acidaemia",
            "Glutaric aciduria type I",
            "HMG-CoA lyase deficiency",
            "Beta-ketothiolase deficiency"
          ]
        ],
        [
          "Fatty acid oxidation",
          [
            "Carnitine uptake defect",
            "CPT I deficiency",
            "CPT II deficiency",
            "Carnitine-acylcarnitine translocase deficiency",
            "MCAD deficiency",
            "LCHAD / trifunctional protein deficiency",
            "VLCAD deficiency"
          ]
        ],
        [
          "Other enzyme",
          [
            "Biotinidase deficiency",
            "Galactosaemia"
          ]
        ]
      ],
      "note": "The expanded programme began in Muscat Governorate on 16 February 2025 and will reach other governorates in phases. List from the Ministry's 2025 operating procedures; other sources cite 22, 26 or 62 conditions.",
      "sources": [
        {
          "label": "Oman MOH, National SOP for Expanded Newborn Screening (2025)",
          "url": "https://moh.gov.om/media/duhdu3pp/national-standard-operating-procedures-for-expanded-newborn-screening.pdf"
        },
        {
          "label": "WHO EMRO: Expansion of newborn screening in Oman (2025)",
          "url": "https://www.emro.who.int/omn/oman-news/expansion-of-newborn-screening-in-oman.html"
        },
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        }
      ]
    },
    "YEM": {
      "name": "Yemen",
      "ar": "اليمن",
      "count": 0,
      "status": "none",
      "since": null,
      "headline": "Only hospital-based studies have been published.",
      "timeline": [],
      "groups": [],
      "note": "A 2025 worldwide review lists Yemen among the few countries with no newborn screening for congenital hypothyroidism, and the 2024 global review found no information on any screening activity, citing poverty and conflict. Published newborn data come from hospital studies, such as G6PD testing in eight Sana'a hospitals (2020).",
      "sources": [
        {
          "label": "Therrell et al. 2024, Int J Neonatal Screen 10:38",
          "doi": "10.3390/ijns10020038"
        },
        {
          "label": "Arrigoni et al. 2025, Eur Thyroid J 14:e240327",
          "doi": "10.1530/ETJ-24-0327"
        },
        {
          "label": "Nassar et al. 2020, Zagazig Univ Med J 26:806",
          "doi": "10.21608/zumj.2020.32403.1876"
        }
      ]
    }
  },
  "order": [
    "MRT",
    "MAR",
    "DZA",
    "TUN",
    "LBY",
    "EGY",
    "SDN",
    "DJI",
    "SOM",
    "COM",
    "PSE",
    "LBN",
    "SYR",
    "JOR",
    "IRQ",
    "KWT",
    "SAU",
    "BHR",
    "QAT",
    "ARE",
    "OMN",
    "YEM"
  ]
};
