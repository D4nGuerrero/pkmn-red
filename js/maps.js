window.GameMaps = {
  "MAPS": {
    "reds_house_2f": {
      "name": "RED's HOUSE 2F",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#P__V___d#",
        "#________#",
        "#________#",
        "#__t_____#",
        "#________#",
        "#E_______#",
        "##########"
      ],
      "warps": [
        {
          "x": 8,
          "y": 1,
          "to": "reds_house_1f",
          "toX": 7,
          "toY": 1,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 1,
          "text": [
            "{PLAYER} booted up the PC.",
            "Press ENTER anytime for the START MENU to SAVE your game!"
          ]
        },
        {
          "x": 4,
          "y": 1,
          "text": [
            "{PLAYER} is playing the SNES!",
            "...Okay! It's time to go!"
          ]
        }
      ],
      "npcs": []
    },
    "reds_house_1f": {
      "name": "RED's HOUSE 1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#bb_V___U#",
        "#________#",
        "#___tt___#",
        "#________#",
        "#________#",
        "#__mm____#",
        "##########"
      ],
      "warps": [
        {
          "x": 8,
          "y": 1,
          "to": "reds_house_2f",
          "toX": 7,
          "toY": 1,
          "dir": "left"
        },
        {
          "x": 3,
          "y": 6,
          "to": "pallet_town",
          "toX": 5,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "pallet_town",
          "toX": 5,
          "toY": 6,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 4,
          "y": 1,
          "text": [
            "There's a movie on TV. Four boys are walking on railroad tracks.",
            "I better go too."
          ]
        }
      ],
      "npcs": [
        {
          "id": "mom",
          "style": "mom",
          "x": 6,
          "y": 4,
          "dir": "left",
          "onInteract": "mom"
        }
      ]
    },
    "pallet_town": {
      "name": "PALLET TOWN",
      "music": "town",
      "outdoor": true,
      "grid": [
        "...T.....TggT.....T.",
        "TTTTTTTTTTggTTTTTTTT",
        "T.pppppppppppppppp.T",
        "T.ppRRRRppppBBBBpp.T",
        "T.ppRRRRppppBBBBpp.T",
        "T.p!wDWwppp!wDWwpp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppppppppppp.T",
        "T.ppppppppMMMMMMpp.T",
        "T.pp===!ppMMMMMMpp.T",
        "T.pp+*+*ppwwwwwwpp.T",
        "T.pp*+*+ppWWDWWWpp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppp===!==pp.T",
        "T...~~~~pp+*+*..pp.T",
        "T...~~~~pp*+*+..pp.T",
        "T...~~~~pppppppppp.T",
        "TT..~~~~TTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 5,
          "y": 5,
          "to": "reds_house_1f",
          "toX": 3,
          "toY": 5,
          "dir": "up"
        },
        {
          "x": 12,
          "y": 11,
          "to": "oaks_lab",
          "toX": 5,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "route_1",
          "toX": 10,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "route_1",
          "toX": 11,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 17,
          "to": "route_21",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 17,
          "to": "route_21",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 17,
          "to": "route_21",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 17,
          "to": "route_21",
          "toX": 12,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 5,
          "text": [
            "{PLAYER}'s house"
          ]
        },
        {
          "x": 11,
          "y": 5,
          "text": [
            "{RIVAL}'s house"
          ]
        },
        {
          "x": 13,
          "y": 5,
          "text": [
            "{RIVAL}'s house. DAISY is inside organizing TOWN MAPs."
          ]
        },
        {
          "x": 7,
          "y": 9,
          "text": [
            "PALLET TOWN",
            "Shades of your journey await!"
          ]
        },
        {
          "x": 13,
          "y": 13,
          "text": [
            "OAK POKéMON RESEARCH LAB"
          ]
        }
      ],
      "npcs": [
        {
          "id": "pallet_girl",
          "style": "girl",
          "x": 3,
          "y": 8,
          "dir": "down",
          "text": [
            "I'm raising POKéMON too!",
            "When they get strong, they can protect me!"
          ]
        },
        {
          "id": "pallet_fisher",
          "style": "youngster",
          "x": 11,
          "y": 14,
          "dir": "left",
          "text": [
            "Technology is incredible!",
            "You can now store and recall items and POKéMON as data via PC!"
          ]
        }
      ],
      "triggers": [
        {
          "x": 10,
          "y": 1,
          "event": "oak_grass_stop"
        },
        {
          "x": 11,
          "y": 1,
          "event": "oak_grass_stop"
        }
      ]
    },
    "oaks_lab": {
      "name": "OAK's LAB",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#Ptt____bbb#",
        "#,,,,,,,,,,#",
        "#,,,,,ooo,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#bb,,,,,,bb#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 10,
          "to": "pallet_town",
          "toX": 12,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 10,
          "to": "pallet_town",
          "toX": 12,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 2,
          "y": 1,
          "text": [
            "It's encyclopedia-like, but the pages are blank!"
          ]
        },
        {
          "x": 3,
          "y": 1,
          "text": [
            "It's encyclopedia-like, but the pages are blank!"
          ]
        },
        {
          "x": 1,
          "y": 1,
          "text": [
            "There's an e-mail message here! ...",
            "Calling all POKéMON trainers! The elite trainers of POKéMON LEAGUE are ready to take on all comers!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "oak_lab",
          "style": "oak",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "oak_lab"
        },
        {
          "id": "rival_lab",
          "style": "blue",
          "x": 4,
          "y": 3,
          "dir": "up",
          "onInteract": "rival_lab"
        },
        {
          "id": "lab_girl",
          "style": "girl",
          "x": 2,
          "y": 8,
          "dir": "right",
          "text": [
            "PROF.OAK is the authority on POKéMON!",
            "Many POKéMON trainers hold him in high regard!"
          ]
        },
        {
          "id": "lab_aide",
          "style": "scientist",
          "x": 9,
          "y": 8,
          "dir": "left",
          "text": [
            "I study POKéMON as PROF.OAK's AIDE."
          ]
        }
      ],
      "starterBalls": [
        {
          "x": 6,
          "y": 3,
          "species": "charmander",
          "prompt": "So! You want the fire POKéMON, CHARMANDER?"
        },
        {
          "x": 7,
          "y": 3,
          "species": "squirtle",
          "prompt": "So! You want the water POKéMON, SQUIRTLE?"
        },
        {
          "x": 8,
          "y": 3,
          "species": "bulbasaur",
          "prompt": "So! You want the plant POKéMON, BULBASAUR?"
        }
      ],
      "triggers": [
        {
          "x": 5,
          "y": 6,
          "event": "rival_lab_battle"
        },
        {
          "x": 6,
          "y": 6,
          "event": "rival_lab_battle"
        }
      ]
    },
    "route_1": {
      "name": "ROUTE 1",
      "music": "route",
      "outdoor": true,
      "grid": [
        "...T.....TppT.....T.",
        "...TTTTTTTppTTTTTTT.",
        "...T......pp....+*T.",
        "...T......pp....*+T.",
        "...T.....TppppppppT.",
        "...TLLLLLTLLLLppppT.",
        "...T+*+*.TggggggggT.",
        "...T*+*+.TggggggggT.",
        "...T.....TggggggggT.",
        "...TLLLLLTggggggggT.",
        "...T..+*+*..ppppppT.",
        "...T..*+*+..ppppppT.",
        "...T........ppggggT.",
        "...TTTLLLLTTTTggggT.",
        "...T....+*+*ppggggT.",
        "...T....*+*+ppggggT.",
        "...T..pppppppp+*+*T.",
        "...T..pppppppp*+*+T.",
        "...T..pp..........T.",
        "...TLOLLLOLLLLLLLLT.",
        "...T..ppppppppppppT.",
        "...T..ppppppppppppT.",
        "...T........ggggppT.",
        "...TTTTTTTTTggggLLT.",
        "...T....+*+*ggggppT.",
        "...T....*+*+ggggppT.",
        "...TppppppppppppppT.",
        "...TLLppp!LLLLLLLLT.",
        "...T..ggggpp..ggggT.",
        "...T..ggggpp..ggggT.",
        "...Tgggg+*ppgggg+*T.",
        "...Tgggg*+ppgggg*+T.",
        "...TTTTTTTggTTTTTTT.",
        "...T.....TggT.....T.",
        "...T.....TggT.....T.",
        "...T.....TggT.....T."
      ],
      "warps": [
        {
          "x": 10,
          "y": 35,
          "to": "pallet_town",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 35,
          "to": "pallet_town",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 0,
          "to": "viridian_city",
          "toX": 20,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "viridian_city",
          "toX": 21,
          "toY": 34,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 9,
          "y": 27,
          "text": [
            "ROUTE 1",
            "PALLET TOWN - VIRIDIAN CITY"
          ]
        }
      ],
      "npcs": [
        {
          "id": "route1_mart_guy",
          "style": "youngster",
          "x": 5,
          "y": 24,
          "dir": "right",
          "onInteract": "route1_sample"
        },
        {
          "id": "route1_ledge_guy",
          "style": "youngster",
          "x": 15,
          "y": 13,
          "dir": "left",
          "text": [
            "See those ledges along the road?",
            "It's a bit scary, but you can jump from them.",
            "You can get back to PALLET TOWN quicker that way."
          ]
        }
      ]
    },
    "viridian_city": {
      "name": "VIRIDIAN CITY",
      "music": "town",
      "outdoor": true,
      "grid": [
        "OOOOOOTTTTTTTTTT=pppTTTTTTTTTTTTTTTTTTTT",
        "OOOOOOTTTTTTTTTT=pp!TTTTTTTTTTTTTTTTTTTT",
        "OOOOOOTTTTTTTTTT=pppTTTTppppppppppppTTTT",
        "OOOOOOTTTTTTTTTT=pppTTTTppppppppppppTTTT",
        "OOOOOO........=.ppppppppppppMMMMMMMMTTTT",
        "OOOOOO..TTTTTTTTppppppppppppMMMMMMMMTTTT",
        "OOOOOO.TTTTTTTTT=ppp=pppppppwwwwwwppTTTT",
        "OOOOOO.TTTTTTTTT=ppp=pppppp!WSSSDYSSTTTT",
        "OOOOOO.TTTTTTTTT=pppRRRRpppp......ppTTTT",
        "OOOOOO.TTTTTTTTT=pppWDWWLLLLLLLLLLLLTTTT",
        "OOOOOO.TTTTTTTTT=pppppppppppppppppppTTTT",
        "OOOOOO.TTTTTTTTT=pppppppppppppppppppTTTT",
        "OOOOOO.TTTTTTTTT=pppppppppppppppppppTTTT",
        "LLLLLO.TTTTTTTTT=ppp================TTTT",
        ".......TTTTTTTTT=pppRRRRppppppppppppTTTT",
        ".......TTTTTTTTT=pppWDWWppppppppppppTTTT",
        "pppppp..TTTTTTTTpppppppppp..BBBB..ppTTTT",
        "pppppp..........p!pp====pp..BBBB..ppTTTT",
        "OOOOpppppppppppppppp+*+*pp..wwww..ppTTTT",
        "OOOOpppppppppppppppp*+*+pp..wKkw..ppTTTT",
        "OOOOpp..........ppppppppppppppppppppTTTT",
        "OOOOTTTT........ppppppppppppppppppppTTTT",
        "OOOOpp..=.+*+*..pp+*ppRRRRpp+*....ppTTTT",
        "OOOOpp..TT*+*+..pp*+ppRRRRpp*+....ppTTTT",
        "OOOOpp..~~~~~~..pp..ppwwwwpp....+*ppTTTT",
        "OOOOpp..~~~~~~..pp..ppwCcwpp....*+ppTTTT",
        "OOOOpp..~~~~~~..pp..ppppppppppppppppTTTT",
        "LLLOLLLL~~~~~~LOLLLOLLLLLLLLLLLLLLLLTTTT",
        "...Tpp+*........pp..pp..+*+*pp+*+*ppTTTT",
        "...Tpp*+........pp..p!..*+*+pp*+*+ppTTTT",
        "...TppppppppppppppppppppppppppppppppTTTT",
        "...T================pp==============TTTT",
        ".............T.....TppT.....T...........",
        ".............T.....TppT.....T...........",
        ".............T.....TppT.....T...........",
        ".............T.....TppT.....T..........."
      ],
      "warps": [
        {
          "x": 20,
          "y": 35,
          "to": "route_1",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 35,
          "to": "route_1",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 0,
          "to": "route_2",
          "toX": 7,
          "toY": 70,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 0,
          "to": "route_2",
          "toX": 8,
          "toY": 70,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 0,
          "to": "route_2",
          "toX": 9,
          "toY": 70,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 14,
          "to": "route_22",
          "toX": 38,
          "toY": 6,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 15,
          "to": "route_22",
          "toX": 38,
          "toY": 7,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 16,
          "to": "route_22",
          "toX": 38,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 17,
          "to": "route_22",
          "toX": 38,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 23,
          "y": 25,
          "to": "viridian_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 29,
          "y": 19,
          "to": "viridian_mart",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 32,
          "y": 7,
          "to": "viridian_gym",
          "toX": 10,
          "toY": 16,
          "dir": "up",
          "requireBadges": 7
        }
      ],
      "signs": [
        {
          "x": 32,
          "y": 7,
          "text": [
            "The GYM's doors are locked..."
          ]
        },
        {
          "x": 27,
          "y": 7,
          "text": [
            "VIRIDIAN CITY POKéMON GYM"
          ]
        },
        {
          "x": 17,
          "y": 17,
          "text": [
            "VIRIDIAN CITY",
            "The Eternally Green Paradise"
          ]
        },
        {
          "x": 19,
          "y": 1,
          "text": [
            "TRAINER TIPS",
            "Catch POKéMON and expand your collection! The more you have, the easier it is to fight!"
          ]
        },
        {
          "x": 21,
          "y": 29,
          "text": [
            "TRAINER TIPS",
            "The battle moves of POKéMON are limited by their POWER POINTs, PP. To replenish PP, rest at a POKéMON CENTER!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "viridian_oldman",
          "style": "oldman",
          "x": 18,
          "y": 9,
          "dir": "down",
          "onInteract": "viridian_oldman"
        },
        {
          "id": "viridian_girl",
          "style": "girl",
          "x": 17,
          "y": 9,
          "dir": "right",
          "onInteract": "viridian_girl"
        },
        {
          "id": "viridian_youngster",
          "style": "youngster",
          "x": 13,
          "y": 20,
          "dir": "down",
          "text": [
            "Those POKé BALLs at your waist! You have POKéMON!",
            "It's great that you can carry and use POKéMON any time, anywhere!"
          ]
        },
        {
          "id": "viridian_bug_tip",
          "style": "youngster",
          "x": 30,
          "y": 25,
          "dir": "down",
          "text": [
            "CATERPIE has no poison, but WEEDLE does.",
            "Watch out for its POISON STING!"
          ]
        },
        {
          "id": "viridian_gym_man",
          "style": "oldman",
          "x": 30,
          "y": 8,
          "dir": "down",
          "text": [
            "This POKéMON GYM is always closed. I wonder who the LEADER is?"
          ]
        }
      ],
      "triggers": [
        {
          "x": 17,
          "y": 8,
          "event": "viridian_oldman_block"
        },
        {
          "x": 18,
          "y": 8,
          "event": "viridian_oldman_block"
        },
        {
          "x": 19,
          "y": 8,
          "event": "viridian_oldman_block"
        }
      ]
    },
    "route_22": {
      "name": "ROUTE 22",
      "music": "route",
      "outdoor": true,
      "grid": [
        "TTRRRRRRRRRRRROOOOOOOOOOOOOOOOOOOOOOOOOO",
        "TTRRRRRRRRRRRROOOOOOOOOOOOOOOOLLLLLLOOOO",
        "OOwwwwwwwwwwwwOOOOOOOOOOOOOOOO......OOOO",
        "OOwwwwwwwwwwwwLLLLLLLLLLLLLLLOLLLOLLOOOO",
        "OOwwwwwwwwwwwwTTssssssssssssssssssssOOOO",
        "OOwwwwwwDWwwwwTTssssssssssssssssssssLLLL",
        "OOssssssssssssTT......~~~~OOOO....TT....",
        "OOssssssssssssTTLLLLLL~~~~OOOOLOLLT.....",
        "OO............TTgggggg~~~~OOOOggggT.pppp",
        "OOLLLLLLLLLOLLTTgggggg~~~~OOOOggggT.pppp",
        "OOppppppppppppTTggggggssssOOOOggggT.ppOO",
        "OOpppp=!======TTggggggssssOOOOggggT.ppOO",
        "OO........................OOOO........OO",
        "OOLLLLLLLLLLLLLLLLLLLLLLLLLLLOLLLOLLLLOO",
        "OOssssssssssssssssssssssssssssssssssssOO",
        "OOssssssssssssssssssssssssssssssssssssOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO"
      ],
      "warps": [
        {
          "x": 39,
          "y": 6,
          "to": "viridian_city",
          "toX": 1,
          "toY": 14,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 7,
          "to": "viridian_city",
          "toX": 1,
          "toY": 15,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 8,
          "to": "viridian_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 9,
          "to": "viridian_city",
          "toX": 1,
          "toY": 17,
          "dir": "right"
        },
        {
          "x": 8,
          "y": 5,
          "to": "route_23",
          "toX": 9,
          "toY": 22,
          "dir": "up",
          "requireBadges": 8
        }
      ],
      "signs": [
        {
          "x": 7,
          "y": 11,
          "text": [
            "POKéMON LEAGUE Front Gate"
          ]
        },
        {
          "x": 8,
          "y": 5,
          "text": [
            "GUARD: Only truly skilled trainers with the BOULDERBADGE and more may pass toward VICTORY ROAD!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "route22_rival",
          "style": "blue",
          "x": 25,
          "y": 5,
          "dir": "right",
          "onInteract": "route22_rival"
        },
        {
          "id": "route22_final_rival",
          "style": "blue",
          "x": 10,
          "y": 8,
          "dir": "right",
          "onInteract": "route22_final_rival",
          "requireBadges": 8,
          "hideFlag": "route22FinalRivalDone"
        }
      ],
      "triggers": [
        {
          "x": 29,
          "y": 4,
          "event": "route22_rival_trigger"
        },
        {
          "x": 29,
          "y": 5,
          "event": "route22_rival_trigger"
        },
        {
          "x": 29,
          "y": 6,
          "event": "route22_rival_trigger"
        }
      ]
    },
    "viridian_pokecenter": {
      "name": "VIRIDIAN POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#,,uuhuu,,P#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "viridian_city",
          "toX": 23,
          "toY": 26,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "viridian_city",
          "toX": 23,
          "toY": 26,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 10,
          "y": 1,
          "text": [
            "{PLAYER} accessed the PC!",
            "POKéDEX Evaluation: Keep catching POKéMON to help PROF.OAK!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "v_nurse",
          "style": "nurse",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "nurse_heal"
        },
        {
          "id": "v_gent",
          "style": "oldman",
          "x": 9,
          "y": 5,
          "dir": "up",
          "text": [
            "You can use that PC in the corner. The receptionist told me. So kind!"
          ]
        },
        {
          "id": "v_cool",
          "style": "youngster",
          "x": 2,
          "y": 5,
          "dir": "right",
          "text": [
            "There's a POKéMON CENTER in every town ahead. They don't charge any money either!"
          ]
        }
      ]
    },
    "viridian_mart": {
      "name": "VIRIDIAN POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#vvv,,,bb#",
        "#,,v,,,,,#",
        "#,,v,,bb,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 6,
          "to": "viridian_city",
          "toX": 29,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 6,
          "to": "viridian_city",
          "toX": 29,
          "toY": 20,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "v_clerk",
          "style": "clerk",
          "x": 2,
          "y": 2,
          "dir": "right",
          "onInteract": "viridian_mart_clerk"
        },
        {
          "id": "v_mart_kid",
          "style": "youngster",
          "x": 6,
          "y": 4,
          "dir": "left",
          "text": [
            "This shop sells many ANTIDOTEs."
          ]
        },
        {
          "id": "v_mart_cool",
          "style": "girl",
          "x": 7,
          "y": 2,
          "dir": "down",
          "text": [
            "POKé BALLs and POTIONs are essential for VIRIDIAN FOREST!"
          ]
        }
      ],
      "triggers": [
        {
          "x": 4,
          "y": 5,
          "event": "viridian_parcel_trigger"
        },
        {
          "x": 5,
          "y": 5,
          "event": "viridian_parcel_trigger"
        }
      ]
    },
    "route_2": {
      "name": "ROUTE 2",
      "music": "route",
      "outdoor": true,
      "grid": [
        "TTTTTTTTppTTTTTTTTTT",
        "TTTTTTTTppTTTTTTTTTT",
        "ggggggggpp=ppppppppp",
        "ggggggggpp=ppppppppp",
        "ggggggggpp=ppppppppp",
        "ggggggggpp=ppppppppp",
        "ggggggggppOOOOOOOOpp",
        "ggggggggppOOOOOOOOpp",
        "ppppppppppOOOOOOOOpp",
        "ppppppppppLL.LLLLOpp",
        "TTT.T=TTTTpppp+*+*..",
        "..T.T.....p!pp*+*+..",
        "..RRRR....pppppppppp",
        "..RRRR....pppppppppp",
        "..wwww............pp",
        "TTwDwwTTTTTTTT.D..pp",
        "ssssssssTTTTTT....pp",
        "ssssssssTTTTTT....pp",
        "ppppppppTTTTTTRRRRpp",
        "LLLLLLLLTTTTTTWDWWpp",
        "ggppggggTTTTTTpppppp",
        "ggppggggTTTTTTpppppp",
        "TTTTTTTTTTTTTTT=TTTT",
        "TTTTTTTTTTTTTTT.....",
        "TTTTTTTTTTTTTT......",
        "TTTTTTTTTTTTTT......",
        "TTTTTTTTTTTTTT......",
        "TTTTTTTTTTTTTTLLLOLL",
        "TTTTTTTTTTTTTT....+*",
        "TTTTTTTTTTTTTT....*+",
        "TTTTTTTTTTTTTT......",
        "TTTTTTTTTTTTTTLLLOLL",
        "TTTTTTTTTTTTTT....+*",
        "TTTTTTTTTTTTTT....*+",
        "TTTTTTTTTTTTTT......",
        "TTTTTTTTTTTTTTTD..TT",
        "TTTTTTTTTTTTTTRRRRRR",
        "TTTTTTTTTTTTTTRRRRRR",
        "TTT.T=TTTTTTTTwwwwww",
        "..T.T.....TTTTwDwwww",
        "..RRRR....TTTT......",
        "..RRRR....TTTT......",
        "..wwww....TTTT......",
        "TTwDwwTTTTTTTTLOLLLL",
        "ssssssssss.T........",
        "ssssssssss.T........",
        "pppppppppp.T....+*+*",
        "LLLLLLLLpp.T....*+*+",
        "+*ppgggggg.T........",
        "*+ppgggggg.TLLLOLLLL",
        "+*ppgggggg.T........",
        "*+ppgggggg.T........",
        "+*pp........=.......",
        "*+pp..TTTTTTTT......",
        "+*pp.TTTTTTTT.......",
        "*+pp.TTTTTTTT.......",
        "+*pp..TTTTTTT.+*....",
        "*+pp........T.*+....",
        "+*pppppppp..T.+*+*..",
        "*+pppppppp..T.*+*+..",
        "TT......pp..=.......",
        "TTLLLLLOLLLLTTLOLLLL",
        "TT+*+*..pp..T.......",
        "TT*+*+..pp..T.......",
        "TTpppppppp..T.+*+*..",
        "TTppp!pppp..T.*+*+..",
        "TTpp+*+*pp..T.+*+*..",
        "TTpp*+*+pp..T.*+*+..",
        "TTpppppppp..=.......",
        "TTppppppppTTTTTTTTTT",
        "TTTTTT=pppTTTTTTTTTT",
        "TTTTTT=pppTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 7,
          "y": 71,
          "to": "viridian_city",
          "toX": 17,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 71,
          "to": "viridian_city",
          "toX": 18,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 71,
          "to": "viridian_city",
          "toX": 19,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 43,
          "to": "viridian_forest",
          "toX": 16,
          "toY": 46,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 15,
          "to": "viridian_forest",
          "toX": 1,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 0,
          "to": "pewter_city",
          "toX": 18,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "pewter_city",
          "toX": 19,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 15,
          "to": "digletts_cave_r2",
          "toX": 3,
          "toY": 5,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 35,
          "to": "route_2_gate",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 5,
          "y": 65,
          "text": [
            "ROUTE 2",
            "VIRIDIAN CITY - PEWTER CITY"
          ]
        },
        {
          "x": 11,
          "y": 11,
          "text": [
            "DIGLETT's CAVE"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r2_gate_girl",
          "style": "girl",
          "x": 5,
          "y": 45,
          "dir": "left",
          "text": [
            "Are you going to VIRIDIAN FOREST?",
            "Be careful, it's a natural maze!"
          ]
        },
        {
          "id": "r2n_nerd",
          "style": "scientist",
          "x": 5,
          "y": 16,
          "dir": "left",
          "text": [
            "Many POKéMON live only in forests and caves.",
            "You need to look everywhere to get different kinds!"
          ]
        }
      ]
    },
    "viridian_forest": {
      "name": "VIRIDIAN FOREST",
      "music": "forest",
      "outdoor": true,
      "forest": true,
      "grid": [
        "FffFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF",
        "Ff?FFFffffffffFFfffffffffffffffffF",
        "FffFFFffffffffFFfffffffffffffffffF",
        "FffFFFffffffffFFffffFFFFFFFFFFfffF",
        "FffFFFfffFFfffFFfffFFFFFFFFFFFFffF",
        "FffFFFfffFFfffFFfffFFFFFFFFFFFFffF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFFFFFFFffF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFFFFFFFffF",
        "FGGFFFGGGFFGGGFFGGGGGGGGfffffffffF",
        "FGGFFFGGGFFGGGFFGGGGGGGGfffffffffF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFifFFFGGGF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGFFGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGffGGGFFFFFFffFFFGGGF",
        "FGGFFFGGGFFGGGffGGGFFFFFFf?FFFGGGF",
        "FGGFFFGGGFFffffffffFFFFFFffffffffF",
        "FGGFFFGGGFFffffffffFFFFFFffffffffF",
        "FGGFFFGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "FGGFFFGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "FGGGffGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "FGGGffGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "Ffff?ffffffffFFFFFFFFFFFFGGGFFFffF",
        "FffffffffffffFFFFFFFFFFFFGGGFFFffF",
        "FFFFFFFFFFFffFFFFFFFFFFFFGGGFFFffF",
        "FFFFFFFFFFFffFFFFFFFFFFFFGGGFFFffF",
        "FFFFFFFFFFFffFFFFFFFFFFFFGGGFFFffF",
        "FFFFFFFFFFFfiFFFFFFFFFFFFGGGFFFffF",
        "FGGGGGGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "FiGGGGGGGFFFFFFFFFFFFFFFFGGGFFFffF",
        "FFFFFFffGGGGGGGG?fGFFFFFFGfffffffF",
        "FFFFFFffGGGGGGGGffGFFFFFFGfffffffF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FFFFFFffGFFFFFFGffGFFFFFFGffFFFFFF",
        "FGGGGGffGGGGGGGGffGGGGGG?GffGGGGGF",
        "FGGGGGffGGGGGGGGFFGGGGGGGGffGGGGGF",
        "FGGGGGffffffffffFFffffffffffGGGGGF",
        "FGGGGGffffffffffffffffffffffGGGGGF",
        "FFFFFFFFFFFFFFFffffFFFFFFFFFFFFFFF",
        "FFFFFFFFFFFFFFFfff?FFFFFFFFFFFFFFF",
        "FFFFFFFFFFFFFFFffffFFFFFFFFFFFFFFF",
        "FFFFFFFFFFFFFFFffffFFFFFFFFFFFFFFF"
      ],
      "warps": [
        {
          "x": 15,
          "y": 47,
          "to": "route_2",
          "toX": 3,
          "toY": 44,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 47,
          "to": "route_2",
          "toX": 3,
          "toY": 44,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 47,
          "to": "route_2",
          "toX": 3,
          "toY": 44,
          "dir": "down"
        },
        {
          "x": 18,
          "y": 47,
          "to": "route_2",
          "toX": 3,
          "toY": 44,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 0,
          "to": "route_2",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 2,
          "y": 0,
          "to": "route_2",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 24,
          "y": 40,
          "text": [
            "TRAINER TIPS",
            "If you want to avoid battles, stay away from grassy areas!"
          ]
        },
        {
          "x": 16,
          "y": 32,
          "text": [
            "For poison, use ANTIDOTE! Get it at POKéMON MARTs!"
          ]
        },
        {
          "x": 26,
          "y": 17,
          "text": [
            "TRAINER TIPS",
            "Contact PROF.OAK via PC to get your POKéDEX evaluated!"
          ]
        },
        {
          "x": 4,
          "y": 24,
          "text": [
            "TRAINER TIPS",
            "No stealing of POKéMON from other trainers! Catch only wild POKéMON!"
          ]
        },
        {
          "x": 18,
          "y": 45,
          "text": [
            "TRAINER TIPS",
            "Weaken POKéMON before attempting capture! When healthy, they may escape!"
          ]
        },
        {
          "x": 2,
          "y": 1,
          "text": [
            "LEAVING VIRIDIAN FOREST",
            "PEWTER CITY AHEAD"
          ]
        }
      ],
      "items": [
        {
          "id": "vf_antidote",
          "x": 25,
          "y": 11,
          "item": "antidote",
          "qty": 1
        },
        {
          "id": "vf_potion",
          "x": 12,
          "y": 29,
          "item": "potion",
          "qty": 1
        },
        {
          "id": "vf_pokeball",
          "x": 1,
          "y": 31,
          "item": "pokeball",
          "qty": 2
        }
      ],
      "npcs": [
        {
          "id": "vf_kid1",
          "style": "youngster",
          "x": 16,
          "y": 43,
          "dir": "down",
          "text": [
            "I came here with some friends! They're out for POKéMON fights!"
          ]
        },
        {
          "id": "vf_kid5",
          "style": "youngster",
          "x": 27,
          "y": 40,
          "dir": "left",
          "text": [
            "I ran out of POKé BALLs to catch POKéMON with! You should carry extras!"
          ]
        },
        {
          "id": "vf_bug1",
          "style": "bug",
          "x": 30,
          "y": 33,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "vf_bug1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 60,
            "party": [
              [
                6,
                "weedle"
              ],
              [
                6,
                "caterpie"
              ]
            ],
            "preText": [
              "Hey! You have POKéMON! Come on! Let's battle'em!"
            ],
            "loseText": "No! CATERPIE can't cut it!",
            "postText": [
              "Ssh! You'll scare the bugs away!"
            ]
          }
        },
        {
          "id": "vf_bug2",
          "style": "bug",
          "x": 30,
          "y": 19,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "vf_bug2",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 70,
            "party": [
              [
                7,
                "weedle"
              ],
              [
                7,
                "kakuna"
              ],
              [
                7,
                "weedle"
              ]
            ],
            "preText": [
              "Yo! You can't jam out if you're a POKéMON trainer!"
            ],
            "loseText": "Huh? I ran out of POKéMON!",
            "postText": [
              "Darn! I'm going to catch some stronger ones!"
            ]
          }
        },
        {
          "id": "vf_bug3",
          "style": "bug",
          "x": 2,
          "y": 18,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "vf_bug3",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 90,
            "party": [
              [
                9,
                "weedle"
              ]
            ],
            "preText": [
              "Hey, wait up! What's the hurry?"
            ],
            "loseText": "I give! You're good at this!",
            "postText": [
              "Sometimes, you can find stuff on the ground! I'm looking for the stuff I dropped!"
            ]
          }
        }
      ]
    },
    "pewter_city": {
      "name": "PEWTER CITY",
      "music": "town",
      "outdoor": true,
      "grid": [
        "........................................",
        "....TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "OOOOpp+*+*RRRRRRRRRRRRRR......+*+*.TTTTT",
        "OOOOpp*+*+HHHHHHHHHHHHRRTTTT..*+*+.TTTTT",
        "OOOOpp+*+*HHHHHHH.wwwwww..=...+*+*.TTTTT",
        "OOOOpp*+*+HHHHHHHHwDwwww..TT..*+*+.TTTTT",
        "OOOOpp....wwwwwwwwpp.......T.......TTTTT",
        "OOOOLLLOLLwwwwDWwwLLLLLLLLLTLLLOLLLTTTTT",
        "OOOOpppppppppppppppp...............TTTTT",
        "OOOOppppppppppp!pppp...............TTTTT",
        "OOOOpp+*+*+*+*+*+*ppppppppppppppppOOOOOO",
        "OOOOpp*+*+*+*+*+*+ppppppppppppppppOOOOOO",
        "OOOOpppppppppppppppp........RRRRppOOOOOO",
        "OOOOpppppppppppppppp........WDWWppOOOOOO",
        "OOOOpp....ppMMMMMMppppBBBBppppppppOOOOOO",
        "OOOOpp....ppMMMMMMppppBBBBppppppppLLLLLL",
        "OOOOpp....ppwwwwwwpp..wwww......pppppppp",
        "OOOOpp....p!WWWYDYpp..wKkw......pppppppp",
        "OOOOpppppppppppppp=ppppppppppppppppppppp",
        "OOOOpppppppppppppp=pppppppppppppp!pppppp",
        "OOOOpp....pp......=p............ppOOOOOO",
        "OOOOTTTTTTTTTTTTTT=p............ppOOOOOO",
        "OOOOppppppppRRRRppppppppppppppppppOOOOOO",
        "OOOOppppppppRRRRpppppp===!====ppppOOOOOO",
        "OOOOpp......wwww+*pp.T+*+*+*+*T.ppOOOOOO",
        "OOOOpp......wCcw*+pp.T*+*+*+*+T.ppLLLLLL",
        "OOOOpppppppppppppppp.T+*+*+*+*T.pp.T....",
        "OOOOpppppppppppppppp.T*+*+*+*+T.pp.T....",
        "OOOOppRRRR+*......pp.T........T.pp.T....",
        "OOLOppWDWW*+......p!.TLLLOLLLLT.pp.T....",
        "OOTTpppppppppppppppppppppppppppppp.T....",
        "OOTTpppppppppppppppppppppppppppppp.T....",
        "OOTTTTTTTTTTTTTTTTppTTTTTTTTTTTTTTTT....",
        "LO..........TTTTTTppTTTTTT..............",
        "............TTTTTTppTTTTTT..............",
        "............TTTTTTppTTTTTT.............."
      ],
      "warps": [
        {
          "x": 18,
          "y": 35,
          "to": "route_2",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 35,
          "to": "route_2",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 25,
          "to": "pewter_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 23,
          "y": 17,
          "to": "pewter_mart",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 16,
          "y": 17,
          "to": "pewter_gym",
          "toX": 4,
          "toY": 12,
          "dir": "up"
        },
        {
          "x": 14,
          "y": 7,
          "to": "museum_1f",
          "toX": 10,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 39,
          "y": 16,
          "to": "route_3",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 17,
          "to": "route_3",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 18,
          "to": "route_3",
          "toX": 1,
          "toY": 10,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 19,
          "to": "route_3",
          "toX": 1,
          "toY": 11,
          "dir": "right"
        }
      ],
      "signs": [
        {
          "x": 15,
          "y": 9,
          "text": [
            "PEWTER MUSEUM OF SCIENCE"
          ]
        },
        {
          "x": 11,
          "y": 17,
          "text": [
            "PEWTER CITY POKéMON GYM",
            "LEADER: BROCK",
            "The Rock Solid POKéMON Trainer!"
          ]
        },
        {
          "x": 25,
          "y": 23,
          "text": [
            "PEWTER CITY",
            "A Stone Gray City"
          ]
        },
        {
          "x": 19,
          "y": 29,
          "text": [
            "TRAINER TIPS",
            "Any POKéMON that takes part in battle, however short, earns EXP!"
          ]
        },
        {
          "x": 33,
          "y": 19,
          "text": [
            "NOTICE! Thieves have been stealing POKéMON fossils at MT. MOON! Please call PEWTER POLICE with any info!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "pewter_girl",
          "style": "girl",
          "x": 8,
          "y": 15,
          "dir": "down",
          "text": [
            "It's rumored that CLEFAIRYs came from the moon!",
            "They appeared after MOON STONE fell on MT.MOON."
          ]
        },
        {
          "id": "pewter_cool",
          "style": "youngster",
          "x": 17,
          "y": 25,
          "dir": "up",
          "text": [
            "There aren't many serious POKéMON trainers here!",
            "They're all like BUG CATCHERs, but PEWTER GYM's BROCK is totally into it!"
          ]
        },
        {
          "id": "pewter_nerd1",
          "style": "scientist",
          "x": 27,
          "y": 17,
          "dir": "down",
          "text": [
            "Did you check out the MUSEUM?",
            "Weren't those fossils from MT. MOON amazing? It's right here! You have to pay ¥50 to get in, but it's worth it!"
          ]
        },
        {
          "id": "pewter_nerd2",
          "style": "scientist",
          "x": 26,
          "y": 25,
          "dir": "left",
          "text": [
            "Psssst! Do you know what I'm doing?",
            "I'm spraying REPEL to keep POKéMON out of my garden!"
          ]
        },
        {
          "id": "pewter_guide",
          "style": "youngster",
          "x": 35,
          "y": 16,
          "dir": "down",
          "text": [
            "You're a trainer right? BROCK's looking for new challengers!",
            "If you have the right stuff, go take on BROCK!"
          ]
        }
      ]
    },
    "museum_1f": {
      "name": "PEWTER MUSEUM 1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "####################",
        "#,,AA,,AA,,,,#,,b,,#",
        "#,,,,,,,,,,,,#,,o,,#",
        "#,,,,,,,,,,vv#,,,,,#",
        "#,,,,,,,,,,,,#,,,,,#",
        "#,,tt,,tt,,vv#,,,,,#",
        "#,,,,,,U,,,,,#,,,,,#",
        "##########mm####mm##"
      ],
      "warps": [
        {
          "x": 10,
          "y": 7,
          "to": "pewter_city",
          "toX": 14,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 7,
          "to": "pewter_city",
          "toX": 14,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 6,
          "to": "museum_2f",
          "toX": 7,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 1,
          "text": [
            "AERODACTYL Fossil",
            "A primitive and rare POKéMON."
          ]
        },
        {
          "x": 4,
          "y": 1,
          "text": [
            "AERODACTYL Fossil",
            "A primitive and rare POKéMON."
          ]
        },
        {
          "x": 7,
          "y": 1,
          "text": [
            "KABUTOPS Fossil",
            "A primitive and rare POKéMON."
          ]
        },
        {
          "x": 8,
          "y": 1,
          "text": [
            "KABUTOPS Fossil",
            "A primitive and rare POKéMON."
          ]
        },
        {
          "x": 16,
          "y": 2,
          "text": [
            "The AMBER is clear and gold!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "mus_ticket",
          "style": "scientist",
          "x": 12,
          "y": 4,
          "dir": "left",
          "onInteract": "museum_ticket"
        },
        {
          "id": "mus_gambler",
          "style": "oldman",
          "x": 2,
          "y": 4,
          "dir": "up",
          "text": [
            "That is one magnificent fossil!"
          ]
        },
        {
          "id": "mus_sci3",
          "style": "scientist",
          "x": 17,
          "y": 4,
          "dir": "left",
          "text": [
            "We are proud of 2 fossils of very rare, prehistoric POKéMON!"
          ]
        }
      ],
      "triggers": [
        {
          "x": 9,
          "y": 4,
          "event": "museum_gate"
        },
        {
          "x": 10,
          "y": 4,
          "event": "museum_gate"
        }
      ]
    },
    "museum_2f": {
      "name": "PEWTER MUSEUM 2F",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#,,bb,,,,AA,,#",
        "#,,,,,,,,AA,,#",
        "#,,,,,,,,,,,,#",
        "#,,O,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,d,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 7,
          "y": 6,
          "to": "museum_1f",
          "toX": 6,
          "toY": 6,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 9,
          "y": 2,
          "text": [
            "SPACE SHUTTLE COLUMBIA"
          ]
        },
        {
          "x": 10,
          "y": 2,
          "text": [
            "SPACE SHUTTLE COLUMBIA"
          ]
        },
        {
          "x": 3,
          "y": 4,
          "text": [
            "Meteorite that fell on MT.MOON. (MOON STONE?)"
          ]
        }
      ],
      "npcs": [
        {
          "id": "mus2_kid",
          "style": "youngster",
          "x": 2,
          "y": 6,
          "dir": "up",
          "text": [
            "MOON STONE? What's so special about it?"
          ]
        },
        {
          "id": "mus2_gramps",
          "style": "oldman",
          "x": 1,
          "y": 4,
          "dir": "right",
          "text": [
            "July 20, 1969! The 1st lunar landing! I bought a color TV to watch it!"
          ]
        },
        {
          "id": "mus2_sci",
          "style": "scientist",
          "x": 7,
          "y": 4,
          "dir": "down",
          "text": [
            "We have a space exhibit now."
          ]
        },
        {
          "id": "mus2_girl",
          "style": "girl",
          "x": 10,
          "y": 5,
          "dir": "right",
          "text": [
            "I want a PIKACHU! It's so cute! I asked my Daddy to catch me one!"
          ]
        },
        {
          "id": "mus2_hiker",
          "style": "oldman",
          "x": 11,
          "y": 5,
          "dir": "left",
          "text": [
            "Yeah, a PIKACHU soon, I promise!"
          ]
        }
      ]
    },
    "pewter_pokecenter": {
      "name": "PEWTER POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#,,uuhuu,,P#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "pewter_city",
          "toX": 13,
          "toY": 26,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "pewter_city",
          "toX": 13,
          "toY": 26,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 10,
          "y": 1,
          "text": [
            "{PLAYER} accessed the PC!",
            "Tip: Grass and Water moves are SUPER EFFECTIVE against BROCK's Rock-type POKéMON!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "p_nurse",
          "style": "nurse",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "nurse_heal"
        },
        {
          "id": "p_jiggly",
          "style": "jiggly",
          "x": 2,
          "y": 3,
          "dir": "down",
          "text": [
            "JIGGLYPUFF: Puu pupuu!"
          ]
        },
        {
          "id": "p_gent",
          "style": "oldman",
          "x": 9,
          "y": 5,
          "dir": "left",
          "text": [
            "What!? TEAM ROCKET is at MT.MOON? Huh? I'm on the phone! Scram!"
          ]
        }
      ]
    },
    "pewter_mart": {
      "name": "PEWTER POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#vvv,,,bb#",
        "#,,v,,,,,#",
        "#,,v,,bb,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 6,
          "to": "pewter_city",
          "toX": 23,
          "toY": 18,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 6,
          "to": "pewter_city",
          "toX": 23,
          "toY": 18,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "p_clerk",
          "style": "clerk",
          "x": 2,
          "y": 2,
          "dir": "right",
          "onInteract": "mart_shop"
        },
        {
          "id": "p_mart_kid",
          "style": "youngster",
          "x": 6,
          "y": 4,
          "dir": "left",
          "text": [
            "A shady, old man got me to buy this really weird fish POKéMON! It's totally weak and it cost ¥500!"
          ]
        },
        {
          "id": "p_mart_nerd",
          "style": "scientist",
          "x": 7,
          "y": 2,
          "dir": "down",
          "text": [
            "Good things can happen if you raise POKéMON diligently, even the weak ones!"
          ]
        }
      ]
    },
    "pewter_gym": {
      "name": "PEWTER POKéMON GYM",
      "music": "gym",
      "indoor": true,
      "gym": true,
      "grid": [
        "%%%%%%%%%%",
        "%::::::::%",
        "%:O::::O:%",
        "%::::::::%",
        "%OO::::OO%",
        "%::::::::%",
        "%:::OO:::%",
        "%::::::::%",
        "%OO::::OO%",
        "%::::::::%",
        "%:A::::A:%",
        "%::::::::%",
        "%:::mm:::%",
        "%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 4,
          "y": 12,
          "to": "pewter_city",
          "toX": 16,
          "toY": 18,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 12,
          "to": "pewter_city",
          "toX": 16,
          "toY": 18,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 2,
          "y": 10,
          "text": [
            "PEWTER CITY POKéMON GYM",
            "WINNING TRAINERS: {RIVAL}"
          ]
        },
        {
          "x": 7,
          "y": 10,
          "text": [
            "PEWTER CITY POKéMON GYM",
            "LEADER: BROCK"
          ]
        }
      ],
      "npcs": [
        {
          "id": "gym_guide",
          "style": "guide",
          "x": 7,
          "y": 11,
          "dir": "left",
          "onInteract": "gym_guide"
        },
        {
          "id": "gym_jr",
          "style": "jrtrainer",
          "x": 3,
          "y": 6,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "gym_jr",
            "name": "JR.TRAINER♂",
            "portrait": "jrtrainer",
            "prize": 220,
            "party": [
              [
                11,
                "diglett"
              ],
              [
                11,
                "sandshrew"
              ]
            ],
            "preText": [
              "Stop right there, kid! You're still light years from facing BROCK!"
            ],
            "loseText": "Darn! Light years isn't time! It measures distance!",
            "postText": [
              "You're pretty hot, but not as hot as BROCK!"
            ]
          }
        },
        {
          "id": "brock",
          "style": "brock",
          "x": 4,
          "y": 1,
          "dir": "down",
          "onInteract": "brock"
        }
      ]
    },
    "route_3": {
      "name": "ROUTE 3",
      "music": "route",
      "outdoor": true,
      "grid": [
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOT.ppppppOOOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOT.ppppppOOOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO..ppppppOOOOOO",
        "OOOOOOOOOOLLLLLLLLLLLLLLLLLLOOOOOOLLLLLLLLLLLLLLLLOOOOOO..ppppppOOOOOO",
        "OOOOOOOOOO................+*OOOOOO................OOOOOO..ppOOOOOOOOOO",
        "OOOOOOOOOO................*+OOOOOO................OOOOOO..ppOOOOOOOOOO",
        "OOOOOOOOOO.......T.....T....OOOOOO....OOOOOO......OOOOOO....OOOOOOOOOO",
        "LLLLLLLLLOLOLLLLLTLLLLLTLLLOLLLLLOLLLOOOOOOOLLLLLOOOOOOOLLLOLLLLLLOOOO",
        "pp..T............T.....T..............OOOOOO......OOOOOO..ppggggggOOOO",
        "pp...............T.....T..............OOOOOO......LLLLLO..=!ggggggOOOO",
        "pp.......T.......T.....TggggggggggggggOOOOOO+*+*..........ggggggggOOOO",
        "pp..T....TLLLLLOLTLLLLLTggggggggggggggOOOOOO*+*+..........ggggggggOOOO",
        "OOOOOOOOOO.............TggggggggggggggOOOOOO+*+*+*........ggggggggOOOO",
        "OOOOOOOOOO.............TggggggggggggggOOOOOO*+*+*+........ggggggggOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "LLLLLLLLLOOOOOOOOOOOOOOOOOTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO"
      ],
      "warps": [
        {
          "x": 0,
          "y": 8,
          "to": "pewter_city",
          "toX": 38,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "pewter_city",
          "toX": 38,
          "toY": 17,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 10,
          "to": "pewter_city",
          "toX": 38,
          "toY": 18,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 11,
          "to": "pewter_city",
          "toX": 38,
          "toY": 19,
          "dir": "left"
        },
        {
          "x": 54,
          "y": 0,
          "to": "route_4",
          "toX": 11,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 55,
          "y": 0,
          "to": "route_4",
          "toX": 12,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 56,
          "y": 0,
          "to": "route_4",
          "toX": 13,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 57,
          "y": 0,
          "to": "route_4",
          "toX": 14,
          "toY": 16,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 59,
          "y": 9,
          "text": [
            "ROUTE 3",
            "MT.MOON AHEAD"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r3_lass1",
          "style": "lass",
          "x": 10,
          "y": 6,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "r3_lass1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 135,
            "party": [
              [
                9,
                "pidgey"
              ],
              [
                9,
                "pidgey"
              ]
            ],
            "preText": [
              "Hey! You looked at me, didn't you?"
            ],
            "loseText": "You're mean!",
            "postText": [
              "Quit staring if you don't want to fight!"
            ]
          }
        },
        {
          "id": "r3_bug1",
          "style": "bug",
          "x": 14,
          "y": 4,
          "dir": "down",
          "sight": 4,
          "trainer": {
            "id": "r3_bug1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 100,
            "party": [
              [
                10,
                "caterpie"
              ],
              [
                10,
                "weedle"
              ],
              [
                10,
                "caterpie"
              ]
            ],
            "preText": [
              "Hey! I met you in VIRIDIAN FOREST!"
            ],
            "loseText": "You beat me again!",
            "postText": [
              "There are other kinds of POKéMON than those found in the forest!"
            ]
          }
        },
        {
          "id": "r3_young1",
          "style": "youngster",
          "x": 16,
          "y": 9,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "r3_young1",
            "name": "YOUNGSTER",
            "portrait": "youngster",
            "prize": 165,
            "party": [
              [
                11,
                "rattata"
              ],
              [
                11,
                "ekans"
              ]
            ],
            "preText": [
              "Hi! I like shorts! They're comfy and easy to wear!"
            ],
            "loseText": "I don't believe it!",
            "postText": [
              "Are you storing your POKéMON on PC?"
            ]
          }
        },
        {
          "id": "r3_bug2",
          "style": "bug",
          "x": 19,
          "y": 5,
          "dir": "down",
          "sight": 4,
          "trainer": {
            "id": "r3_bug2",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 90,
            "party": [
              [
                9,
                "weedle"
              ],
              [
                9,
                "kakuna"
              ],
              [
                9,
                "caterpie"
              ],
              [
                9,
                "metapod"
              ]
            ],
            "preText": [
              "Are you a trainer? Let's fight!"
            ],
            "loseText": "If I had new POKéMON I would've won!",
            "postText": [
              "If a POKéMON BOX on the PC gets full, just switch to another BOX!"
            ]
          }
        },
        {
          "id": "r3_lass2",
          "style": "lass",
          "x": 23,
          "y": 4,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "r3_lass2",
            "name": "LASS",
            "portrait": "girl",
            "prize": 150,
            "party": [
              [
                10,
                "rattata"
              ],
              [
                10,
                "nidoranm"
              ]
            ],
            "preText": [
              "That look you gave me, it's so intriguing!"
            ],
            "loseText": "Be nice!",
            "postText": [
              "Avoid fights by not letting people see you!"
            ]
          }
        },
        {
          "id": "r3_young2",
          "style": "youngster",
          "x": 22,
          "y": 9,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "r3_young2",
            "name": "YOUNGSTER",
            "portrait": "youngster",
            "prize": 210,
            "party": [
              [
                14,
                "spearow"
              ]
            ],
            "preText": [
              "Hey! You're not wearing shorts!"
            ],
            "loseText": "Lost! Lost! Lost!",
            "postText": [
              "I always wear shorts, even in winter!"
            ]
          }
        },
        {
          "id": "r3_bug3",
          "style": "bug",
          "x": 24,
          "y": 6,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "r3_bug3",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 110,
            "party": [
              [
                11,
                "caterpie"
              ],
              [
                11,
                "metapod"
              ]
            ],
            "preText": [
              "You can fight my new POKéMON!"
            ],
            "loseText": "Done like dinner!",
            "postText": [
              "Trained POKéMON are stronger than the wild ones!"
            ]
          }
        },
        {
          "id": "r3_lass3",
          "style": "lass",
          "x": 33,
          "y": 10,
          "dir": "up",
          "sight": 4,
          "trainer": {
            "id": "r3_lass3",
            "name": "LASS",
            "portrait": "girl",
            "prize": 210,
            "party": [
              [
                14,
                "jigglypuff"
              ]
            ],
            "preText": [
              "Eek! Did you touch me?"
            ],
            "loseText": "That's it?",
            "postText": [
              "ROUTE 4 is at the foot of MT.MOON."
            ]
          }
        }
      ]
    },
    "route_4": {
      "name": "ROUTE 4",
      "music": "route",
      "outdoor": true,
      "grid": [
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOLLLLOOOOOOOOOOOOOOOOOOOOOOLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLOOOOOOOOOO",
        "OOOOOOOOOORRRROOOOOOOOOOOOOOOOOOOOOO..O....O.O....O...O.....O...........ppppppppOOOOOOOOOO",
        "OOOOLLLLLORRRRLLOOOOOOOOOOOOOOOOOOOO..O....O.O....O...O.....O...........ppppppppLLLLLLLLLL",
        "OOOOppppppwwwwppOOOOOOOOOOOOOOOOOOOO..O....O.O....O...O.....O...........pppppppppppppppppp",
        "OOOOppppppwCcwppLLDLOOOODLLLLLLLLLLO..LLLOLO.O....O...O.....LLLLLLLLLLLLLLLLLLLLTTTTTTTTTT",
        "OOOOppppppppppppppppOOOOpppppp...............O....O...O.................ppppppppT~~~~~~~~~",
        "OOOOLLLLppppppppp!ppOOOOppp!pp...............O....O...LLLOLLLLLLLLLLLLLLLLLLLLLLT~~~~~~~~~",
        "OOOOppppppppppppppppOOOO.....................O....O.....................ppppppppT~~~~~~~~~",
        "OOOOppppppppppLLLLLLOOOOLLLLLLLLLLLOLLLLLLLLLO....LLLLLLLLLLLOTTLLLLLLLLLLTTLLLLTTTTTTTTTT",
        "OOOOppppppppppppppppOOOO......................................T.gggggggggg.Tpppppppppppppp",
        "OOOOLLLLLLLLppppppppOOOO......................................T.gggggggggg.Tpppppppppppppp",
        "OOOOppppppppppppppppOOOOOOOOOOOOOOOOOOOOOO....................T.gggggggggg.T....TTTTTTTTTT",
        "OOOOppppppppppLLLLLLOOOOOOOOOOOOOOOOOOOOOOLOLLLLLLLLLOLLLLLLLLT.gggggggggg.TLOLLT.........",
        "OOOOOOppppppppppppppOOOOOOOOOOOOOOOOOOOOOO+*+*+*..............T.gggggggggg......T.........",
        "OOOOOOLLLLppppppppppOOOOOOOOOOOOOOOOOOOOOO*+*+*+..............T.gggggggggg......T.........",
        "OOOOOOppppppppOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO+*+*",
        "OOOOOOppppppLLOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO*+*+"
      ],
      "warps": [
        {
          "x": 11,
          "y": 17,
          "to": "route_3",
          "toX": 56,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 12,
          "y": 17,
          "to": "route_3",
          "toX": 56,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 17,
          "to": "route_3",
          "toX": 56,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 14,
          "y": 17,
          "to": "route_3",
          "toX": 57,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 5,
          "to": "mt_moon_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 5,
          "to": "mt_moon_1f",
          "toX": 14,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 24,
          "y": 5,
          "to": "mt_moon_b1f",
          "toX": 27,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 89,
          "y": 8,
          "to": "cerulean_city",
          "toX": 1,
          "toY": 18,
          "dir": "right"
        },
        {
          "x": 89,
          "y": 9,
          "to": "cerulean_city",
          "toX": 1,
          "toY": 18,
          "dir": "right"
        },
        {
          "x": 89,
          "y": 10,
          "to": "cerulean_city",
          "toX": 1,
          "toY": 18,
          "dir": "right"
        },
        {
          "x": 89,
          "y": 11,
          "to": "cerulean_city",
          "toX": 1,
          "toY": 19,
          "dir": "right"
        }
      ],
      "signs": [
        {
          "x": 17,
          "y": 7,
          "text": [
            "MT.MOON",
            "Tunnel Entrance"
          ]
        },
        {
          "x": 27,
          "y": 7,
          "text": [
            "ROUTE 4",
            "MT.MOON - CERULEAN CITY"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r4_lass",
          "style": "lass",
          "x": 9,
          "y": 8,
          "dir": "right",
          "text": [
            "Ouch! I tripped over a rocky POKéMON, GEODUDE!"
          ]
        },
        {
          "id": "r4_trainer",
          "style": "lass",
          "x": 63,
          "y": 3,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "r4_trainer",
            "name": "LASS",
            "portrait": "girl",
            "prize": 465,
            "party": [
              [
                31,
                "paras"
              ]
            ],
            "preText": [
              "I came to get my mushroom POKéMON!"
            ],
            "loseText": "Oh! My cute mushroom POKéMON!",
            "postText": [
              "There might not be any more mushrooms here."
            ]
          }
        }
      ]
    },
    "mt_moon_pokecenter": {
      "name": "MT.MOON POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#,,uuhuu,,P#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "route_4",
          "toX": 11,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "route_4",
          "toX": 11,
          "toY": 6,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 10,
          "y": 1,
          "text": [
            "{PLAYER} accessed the PC!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "mm_nurse",
          "style": "nurse",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "nurse_heal"
        },
        {
          "id": "mm_karp",
          "style": "oldman",
          "x": 9,
          "y": 5,
          "dir": "left",
          "onInteract": "magikarp_salesman"
        },
        {
          "id": "mm_kid",
          "style": "youngster",
          "x": 2,
          "y": 5,
          "dir": "right",
          "text": [
            "I've 6 POKé BALLs set in my belt. At most, you can carry 6 POKéMON."
          ]
        }
      ]
    },
    "mt_moon_1f": {
      "name": "MT. MOON 1F",
      "music": "forest",
      "cave": true,
      "indoor": false,
      "grid": [
        "XxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "XxXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxlxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXxxxXxxxXxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXXXXXXXXXXXXxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxlXxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXxxxxxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXXxxxxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxXxxxxxXxxxxxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxXXxxxxXxxxxxxlxxxxxxXXxxxxXx",
        "XxxxxxxxxxxxxxxxxxXxxxXxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxxxxxxxXXxxXxxxxxxxxxXxxxxxXx",
        "XxXxxxxxXxxxxxxxxxXxxxXxxxxxxxxxXxxxxxXx",
        "XxXXXXXXXxxxxxxxxxXxxxXXxxxxxxxxXXxxxxXx",
        "XxxxxxxxXxXxxxxxxxXxxxXxxxxxxxxxXxxxxxXx",
        "XxxxxxxxXxXXXXXXXXXXxxXxxxxxxxxxXxxxxxXx",
        "XxxxxxxxXxxxxxxxxxxxxxXxxxxxxxxxXxxxxxXx",
        "XxxxxxxxXXxxxxxXxxxxxxXXxxxxxxxxXXxxxxXx",
        "XxxxxxxxxxxxxxxxxxxxxxXxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxxxxxxxxxxxXXxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxxxxxXxxXXxxxxxXxxXxxXxxxxxXx",
        "XxxxxxxxxxxxxxxxXxxXXXXXxxXxxXxxXXxxxxXx",
        "XxxxxxxxxxxxxxxxXxxXxxxxxxXxxXxxxxxxxxXx",
        "XxxxxxxxxxxxxxxxXxxXxxxxxxXxxXxxxxxxxxXx",
        "XxxxxxxxxxXxxXxxXxxXxxxxxxXxxXxxxxxxxxXx",
        "XxxxxxxxxxXxxXxxXxxXxxxxxxXXXXxxxxxxxxXx",
        "XxxxxxxxxxXxxXxxXxxXxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxxxxxXxxXxxXxxXxxxxxxxxxxxxxxxxxxXX",
        "XxXxxxxxxxXxxXxxXxxXXxxxxxxxxxxxxxxxxxxx",
        "XXXXXXXXXXXXXXxxXXXXXXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 14,
          "y": 35,
          "to": "route_4",
          "toX": 18,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 35,
          "to": "route_4",
          "toX": 18,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 5,
          "to": "mt_moon_b1f",
          "toX": 5,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 11,
          "to": "mt_moon_b1f",
          "toX": 25,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 25,
          "y": 15,
          "to": "mt_moon_b1f",
          "toX": 25,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 15,
          "y": 23,
          "text": [
            "Beware! ZUBAT is a blood sucker!"
          ]
        }
      ],
      "items": [
        {
          "id": "mm1_potion1",
          "x": 2,
          "y": 20,
          "item": "potion",
          "qty": 1
        },
        {
          "id": "mm1_moonstone",
          "x": 2,
          "y": 2,
          "item": "moonstone",
          "qty": 1
        },
        {
          "id": "mm1_rarecandy",
          "x": 35,
          "y": 31,
          "item": "rarecandy",
          "qty": 1
        },
        {
          "id": "mm1_potion2",
          "x": 20,
          "y": 33,
          "item": "potion",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "mm1_hiker",
          "style": "hiker",
          "x": 5,
          "y": 6,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm1_hiker",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 350,
            "party": [
              [
                10,
                "geodude"
              ],
              [
                10,
                "geodude"
              ],
              [
                10,
                "onix"
              ]
            ],
            "preText": [
              "WHOA! You shocked me! Oh, you're just a kid!"
            ],
            "loseText": "Whoa! Shocked again!",
            "postText": [
              "Kids like you shouldn't be wandering around here in the dark!"
            ]
          }
        },
        {
          "id": "mm1_youngster",
          "style": "youngster",
          "x": 12,
          "y": 16,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "mm1_youngster",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 150,
            "party": [
              [
                10,
                "rattata"
              ],
              [
                10,
                "rattata"
              ],
              [
                10,
                "zubat"
              ]
            ],
            "preText": [
              "Did you come to explore too?"
            ],
            "loseText": "Losing stinks!",
            "postText": [
              "I came down here to show off to girls."
            ]
          }
        },
        {
          "id": "mm1_lass1",
          "style": "lass",
          "x": 30,
          "y": 4,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm1_lass1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 165,
            "party": [
              [
                11,
                "oddish"
              ],
              [
                11,
                "bellsprout"
              ]
            ],
            "preText": [
              "Wow! It's way bigger in here than I thought!"
            ],
            "loseText": "Oh! I lost it!",
            "postText": [
              "How do you get out of here?"
            ]
          }
        },
        {
          "id": "mm1_nerd1",
          "style": "scientist",
          "x": 24,
          "y": 31,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "mm1_nerd1",
            "name": "SUPER NERD",
            "portrait": "jrtrainer",
            "prize": 275,
            "party": [
              [
                11,
                "magnemite"
              ],
              [
                11,
                "voltorb"
              ]
            ],
            "preText": [
              "What! Don't sneak up on me!"
            ],
            "loseText": "My POKéMON won't do!",
            "postText": [
              "I have to find stronger POKéMON."
            ]
          }
        },
        {
          "id": "mm1_lass2",
          "style": "lass",
          "x": 16,
          "y": 23,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm1_lass2",
            "name": "LASS",
            "portrait": "girl",
            "prize": 210,
            "party": [
              [
                14,
                "clefairy"
              ]
            ],
            "preText": [
              "What? I'm waiting for my friends to find me here."
            ],
            "loseText": "I lost?",
            "postText": [
              "I heard there are some very rare fossils here."
            ]
          }
        },
        {
          "id": "mm1_bug1",
          "style": "bug",
          "x": 7,
          "y": 22,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm1_bug1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 110,
            "party": [
              [
                11,
                "weedle"
              ],
              [
                11,
                "kakuna"
              ]
            ],
            "preText": [
              "Suspicious men are in the cave. What about you?"
            ],
            "loseText": "You got me!",
            "postText": [
              "I saw them! I'm sure they're from TEAM ROCKET!"
            ]
          }
        },
        {
          "id": "mm1_bug2",
          "style": "bug",
          "x": 30,
          "y": 27,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "mm1_bug2",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 100,
            "party": [
              [
                10,
                "caterpie"
              ],
              [
                10,
                "metapod"
              ],
              [
                10,
                "caterpie"
              ]
            ],
            "preText": [
              "Go through this cave to get to CERULEAN CITY!"
            ],
            "loseText": "I lost.",
            "postText": [
              "ZUBAT is tough! But, it can be useful if you catch one."
            ]
          }
        }
      ]
    },
    "mt_moon_b1f": {
      "name": "MT. MOON B1F",
      "music": "forest",
      "cave": true,
      "indoor": false,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXxxxxxxxx",
        "XXXXXXXXXXXXXXXXXXXXxxxlxxxI",
        "XXXXxxxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxIxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxxxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxxxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxxxxXXXXXXxxxxxxxxxxxxXX",
        "XXXXxxxxXXXXXXxxxxxxxxxxxIXX",
        "XXXXxxxxXXXXXXxxxxxxxxxxxxXX",
        "XXXXxxxxXXXXXXxxxlxxxxxxxxXX",
        "XXXXxxxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxxxxXXXXXXXXXXXXXXXXXXXX",
        "XXXXxxxxXXXXXXXXXXXXXXXXxxxx",
        "XXXXxxxxXXXXXXXXXXXXXXXXxIxx",
        "XXXXxxxxxxxxxxxxxxxxxxXXxxxx",
        "XXXXxxxxxxxxxxxxxxxxxlXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXxxxxxxxxxxxxxxxxxx",
        "XXXXXXXXXXxxxlxxxxxxxxxxxxxx"
      ],
      "warps": [
        {
          "x": 5,
          "y": 5,
          "to": "mt_moon_1f",
          "toX": 5,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 11,
          "to": "mt_moon_b2f",
          "toX": 25,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 25,
          "y": 9,
          "to": "mt_moon_1f",
          "toX": 17,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 25,
          "y": 15,
          "to": "mt_moon_1f",
          "toX": 25,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 17,
          "to": "mt_moon_b2f",
          "toX": 21,
          "toY": 18,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 27,
          "to": "mt_moon_b2f",
          "toX": 15,
          "toY": 26,
          "dir": "up"
        },
        {
          "x": 23,
          "y": 3,
          "to": "mt_moon_b2f",
          "toX": 5,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 3,
          "to": "route_4",
          "toX": 24,
          "toY": 6,
          "dir": "down"
        }
      ],
      "signs": [],
      "items": [],
      "npcs": []
    },
    "mt_moon_b2f": {
      "name": "MT. MOON B2F",
      "music": "forest",
      "cave": true,
      "indoor": false,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXxxxxxxxxxxxxxxXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXxxxxxxxxxxxxxxXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXxxxxxxxxxxxxxxXXXXXXXXXXXXXXXXXXXxxxx",
        "XXXxXXXXXXXXxxXXXXXXxxxXXXXxxxxXXXXXxxxx",
        "XXxxxxxxXxxxqqxxxXXXxxxXxxXxxxxXxxxxxxxx",
        "XXxxxIxxXxxxxxxxxXXXxxxXxxXXxxXXxxxxxxxx",
        "XXxxxxxxXxxxxxxxxXXXxxxXxxxxxxxxxxxxXXXX",
        "XXXXXXXXXXXXxxXxxXXXxxxXxIxxxxxxxXxxXXXX",
        "XXXXXXXXxxxxxxXxxXXXxxxXxxxxxxxxxxxxXXXX",
        "XXXXXXXXxxxxxxXXXXXXxxxXxxxxxxxxxxxxXXXX",
        "xxxxxxXXxxxxxxxxxxXXxxxxxxxxxXXxxxxxxxxX",
        "xxxxxxXXXXXXxxXXXXXXxxxxxxxxxXXxxxxxxxxX",
        "xxxxxxXXXXXXxxXXXXXXxxxxxxxxxXXxxxxxxxxX",
        "xxxxxxXXXXXXxxXXXXXXxxxxXXxxXXXXxxXXxxxX",
        "xxxxxxXxxxxxxxxxxxXXxxxxXxxxxxxxxxxXxxxX",
        "xxxxxxXxxxxxxxxxxxXXxIxxXxxxxxxxxxxXxxxX",
        "xxxxxxXxxxxxxxxxxxXXxxxxXxxxxxxxxxxXxxxX",
        "xxxxxxXxxxxxXXXXXXXXXXXXXXXXXXXXXXXXxxxX",
        "xxxxxxXxxxxxXXXXXXXXXXXXXXXXXXXXXXXXxxxX",
        "xxxxxxXxxxxxXXXXXXXXXXXxxxxXXXXXXXXXxxxX",
        "xxxxxxXxxxxxXXxxxxxxxxXxxxxXxxXXxxxxxxxX",
        "xxxxxxXxxxxxXXxxxxxxxxXXxxXXxxXXxxxxxxxX",
        "xxxxxxXxxxxxXXxxxxxxxxxxxxxxxxXXxxxxxxxX",
        "xxxxxxXxxxxxXXxxxxxxxxxxxxxxxxXXxxxXXXXX",
        "xxxxxxXxxxxxXXxxxxxxxxxxxxxxxxXXxxxXxxxx",
        "xxxxxxXxxxxxXXxIxxxxxxxxxxxxxxXXxxxXxxxx",
        "xxxxxxXxxxxxXXXXXXXXXXXXXXXXXXXXxxxXxxxx",
        "xxxxxxXxxxxxXXXXXXXXXXXXXXXXXXXXxxxXxxxx",
        "xxxxxxXxxxxxXXXXXXXXXXXXXXXXXXXXxxxXxxxx",
        "xxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxx",
        "xxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxx",
        "xxxxxxXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXxxxx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      ],
      "warps": [
        {
          "x": 25,
          "y": 9,
          "to": "mt_moon_b1f",
          "toX": 17,
          "toY": 11,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 17,
          "to": "mt_moon_b1f",
          "toX": 21,
          "toY": 17,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 27,
          "to": "mt_moon_b1f",
          "toX": 13,
          "toY": 26,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 7,
          "to": "mt_moon_b1f",
          "toX": 23,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "mm2_superpot",
          "x": 25,
          "y": 21,
          "item": "superpotion",
          "qty": 1
        },
        {
          "id": "mm2_moonstone",
          "x": 29,
          "y": 5,
          "item": "moonstone",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "mm2_nerd",
          "style": "scientist",
          "x": 12,
          "y": 8,
          "dir": "right",
          "onInteract": "mt_moon_nerd"
        },
        {
          "id": "mm2_r1",
          "style": "rocket",
          "x": 11,
          "y": 16,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm2_r1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 390,
            "party": [
              [
                13,
                "rattata"
              ],
              [
                13,
                "zubat"
              ]
            ],
            "preText": [
              "TEAM ROCKET will find the fossils, revive and sell them for cash!"
            ],
            "loseText": "Urgh! Now I'm mad!",
            "postText": [
              "You made me mad! TEAM ROCKET will blacklist you!"
            ]
          }
        },
        {
          "id": "mm2_r2",
          "style": "rocket",
          "x": 15,
          "y": 22,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "mm2_r2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 330,
            "party": [
              [
                11,
                "sandshrew"
              ],
              [
                11,
                "rattata"
              ],
              [
                11,
                "zubat"
              ]
            ],
            "preText": [
              "We, TEAM ROCKET, are POKéMON gangsters! We strike fear with our strength!"
            ],
            "loseText": "I blew it!",
            "postText": [
              "Darn it all! My associates won't stand for this!"
            ]
          }
        },
        {
          "id": "mm2_r3",
          "style": "rocket",
          "x": 29,
          "y": 11,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "mm2_r3",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 360,
            "party": [
              [
                12,
                "zubat"
              ],
              [
                12,
                "ekans"
              ]
            ],
            "preText": [
              "We're pulling a big job here! Get lost, kid!"
            ],
            "loseText": "So, you are good.",
            "postText": [
              "If you find a fossil, give it to me and scram!"
            ]
          }
        },
        {
          "id": "mm2_r4",
          "style": "rocket",
          "x": 29,
          "y": 17,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "mm2_r4",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 480,
            "party": [
              [
                16,
                "raticate"
              ]
            ],
            "preText": [
              "Little kids should leave grown-ups alone!"
            ],
            "loseText": "I'm steamed!",
            "postText": [
              "POKéMON lived here long before people came."
            ]
          }
        }
      ],
      "fossils": [
        {
          "id": "domefossil",
          "name": "DOME FOSSIL",
          "x": 12,
          "y": 6
        },
        {
          "id": "helixfossil",
          "name": "HELIX FOSSIL",
          "x": 13,
          "y": 6
        }
      ]
    },
    "cerulean_city": {
      "name": "CERULEAN CITY",
      "music": "town",
      "outdoor": true,
      "grid": [
        "OOOOOOOOOOOOOO~~~~~TOOT...T~~~~~~~~~~~~~",
        "OOOOOOOOOOOOOO~~~~~TOOT...T~~~~~~~~~~~~~",
        "OOOOOOOOOOOOOO~~~~~TOOT...T~~~~~~~~~~~~~",
        "OOOOOOLLLLLLLO~~~~~TOOTTLLT~~~~~~~~~~~~~",
        "OOOOOO~~~~~~~~~~~~~T..T...T~~~~~~~~~~~~~",
        "OOOOOO~~~~~~~~~~~~~T..T...T~~~~~~~~~~~~~",
        "OOOOOO~TTTTTTTTTTTTT..T..TTTTTTTTTTTTTT.",
        "OOOOOO~T...........T..T..T........TTTTT.",
        "OOOOOO~Tssssssssss.T..T..TssssssssTTTTT.",
        "OOOOOO~Tssssssssss.T..T..TsZssssssTTTTT.",
        "OOOOOO~TRRRRRRRRRRRRppppppRRRRRRppRRRRRR",
        "LLLLDO~TWDWWWWWwWWWWppppppWDWWWWppWwWWWW",
        "pppppp~Tpppppppppppppp..pp......=p....T.",
        "pppppp~Tpppppppppppppp..pp......=p....T.",
        "~~~~~~~Tpp..RRRRRRRRRR..pppppppp=pppppT.",
        "~~~~~~~TOLLLWDWWWWRRRR..pppppppp=pppppTT",
        "~~~~~~~Tpp........wwww..RRRRBBBBpp..pp.p",
        "TTTTTTTTpp........wCcwLLRRRRBBBBpp..pp.p",
        "ppppppppppppppppppppppppwwwwwwwwpp..ppTp",
        "ppppppppppppppppppppppp!WWWWWYDYLLLOOLTp",
        "TTTTT.pp..+*+*+*+*+*+*ppppppppppppp=ppT.",
        "....T.pp..*+*+*+*+*+*+ppppp!ppppppp=ppT.",
        "+*+*T.ppppppHHHHppppppppBBBB+*+*+*p=ppT.",
        "*+*+T.ppppppHHHHppppppppBBBB*+*+*+p=ppT.",
        "+*+*T.pp..ppwwwwppRRRRRRwwwwRRRRRRp=ppT.",
        "*+*+T.pp..=!wDwwppWwWWWWwKkwWwWWWWp=ppT.",
        "+*+*T.ppppppppppppppppppppppppppppp=ppT.",
        "*+*+T.ppppppppppppppppppppppppppppp=ppT.",
        "+*+*TTTTTTTTTTTTppT=TTTTTTTTTTTTTTTTppT.",
        "*+*+T..........T=!T.................ppT.",
        "+*+*T.ppppppppppppppppppppppppppppppppT.",
        "*+*+T.ppppppppppppppppppppppppppppppppT.",
        "+*+*T.....T.pp.T........T.pp.T........T.",
        "*+*+TTTTTTT.pp.TLLLLLLLLT.pp.TTTTTTTTTT.",
        "+*+*+*+*+*T.pp.T........T.pp.T+*+*+*+*+*",
        "*+*+*+*+*+T.pp.T........T.pp.T*+*+*+*+*+"
      ],
      "warps": [
        {
          "x": 0,
          "y": 16,
          "to": "route_4",
          "toX": 88,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 17,
          "to": "route_4",
          "toX": 88,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 18,
          "to": "route_4",
          "toX": 88,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 19,
          "to": "route_4",
          "toX": 88,
          "toY": 11,
          "dir": "left"
        },
        {
          "x": 19,
          "y": 17,
          "to": "cerulean_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 25,
          "y": 25,
          "to": "cerulean_mart",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 30,
          "y": 19,
          "to": "cerulean_gym",
          "toX": 4,
          "toY": 12,
          "dir": "up"
        },
        {
          "x": 20,
          "y": 0,
          "to": "route_24",
          "toX": 13,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 21,
          "y": 0,
          "to": "route_24",
          "toX": 13,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 22,
          "y": 0,
          "to": "route_24",
          "toX": 13,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 23,
          "y": 0,
          "to": "route_24",
          "toX": 13,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 11,
          "to": "cerulean_trashed_house",
          "toX": 2,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 9,
          "to": "cerulean_trashed_house",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 25,
          "to": "bike_shop",
          "toX": 2,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 35,
          "to": "route_5",
          "toX": 1,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 12,
          "y": 35,
          "to": "route_5",
          "toX": 2,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 35,
          "to": "route_5",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 14,
          "y": 35,
          "to": "route_5",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 35,
          "to": "route_5",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 35,
          "to": "route_5",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 18,
          "y": 35,
          "to": "route_5",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 35,
          "to": "route_5",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 20,
          "y": 35,
          "to": "route_5",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 35,
          "to": "route_5",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 22,
          "y": 35,
          "to": "route_5",
          "toX": 12,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 35,
          "to": "route_5",
          "toX": 13,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 25,
          "y": 35,
          "to": "route_5",
          "toX": 15,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 26,
          "y": 35,
          "to": "route_5",
          "toX": 16,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 35,
          "to": "route_5",
          "toX": 17,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 28,
          "y": 35,
          "to": "route_5",
          "toX": 18,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 15,
          "to": "cerulean_trade_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 39,
          "y": 16,
          "to": "route_9",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 17,
          "to": "route_9",
          "toX": 1,
          "toY": 7,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 18,
          "to": "route_9",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 19,
          "to": "route_9",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 4,
          "y": 11,
          "to": "cerulean_cave_1f",
          "toX": 9,
          "toY": 13,
          "dir": "up",
          "requireFlag": "champion"
        }
      ],
      "signs": [
        {
          "x": 23,
          "y": 19,
          "text": [
            "CERULEAN CITY",
            "A Mysterious, Blue Aura Surrounds It"
          ]
        },
        {
          "x": 27,
          "y": 21,
          "text": [
            "CERULEAN CITY POKéMON GYM",
            "LEADER: MISTY",
            "The Tomboyish Mermaid!"
          ]
        },
        {
          "x": 11,
          "y": 25,
          "text": [
            "MIRACLE CYCLE",
            "Bicycles are ¥1,000,000!"
          ]
        },
        {
          "x": 17,
          "y": 29,
          "text": [
            "TRAINER TIPS",
            "Pressing B during evolution cancels the whole process."
          ]
        }
      ],
      "npcs": [
        {
          "id": "cer_rival",
          "style": "blue",
          "x": 20,
          "y": 3,
          "dir": "down",
          "onInteract": "cerulean_rival"
        },
        {
          "id": "cer_kid",
          "style": "youngster",
          "x": 15,
          "y": 18,
          "dir": "down",
          "text": [
            "You're a trainer too? Collecting, fighting, it's a tough life."
          ]
        },
        {
          "id": "cer_girl",
          "style": "girl",
          "x": 28,
          "y": 26,
          "dir": "left",
          "text": [
            "BILL has lots of POKéMON! He collects rare ones too!"
          ]
        },
        {
          "id": "cer_officer_block",
          "style": "officer",
          "x": 27,
          "y": 12,
          "dir": "down",
          "onInteract": "cerulean_officer",
          "hideFlag": "gotSSTicket"
        },
        {
          "id": "cer_officer_side",
          "style": "officer",
          "x": 28,
          "y": 12,
          "dir": "down",
          "onInteract": "cerulean_officer",
          "showFlag": "gotSSTicket"
        },
        {
          "id": "cer_rocket",
          "style": "rocket",
          "x": 30,
          "y": 8,
          "dir": "down",
          "onInteract": "cerulean_rocket",
          "hideFlag": "ceruleanRocketDone"
        }
      ],
      "triggers": [
        {
          "x": 20,
          "y": 6,
          "event": "cerulean_rival_trigger"
        },
        {
          "x": 21,
          "y": 6,
          "event": "cerulean_rival_trigger"
        },
        {
          "x": 22,
          "y": 6,
          "event": "cerulean_rival_trigger"
        },
        {
          "x": 23,
          "y": 6,
          "event": "cerulean_rival_trigger"
        }
      ]
    },
    "cerulean_pokecenter": {
      "name": "CERULEAN POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#,,uuhuu,,P#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "cerulean_city",
          "toX": 19,
          "toY": 18,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "cerulean_city",
          "toX": 19,
          "toY": 18,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 10,
          "y": 1,
          "text": [
            "{PLAYER} accessed the PC!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "c_nurse",
          "style": "nurse",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "nurse_heal"
        },
        {
          "id": "c_kid",
          "style": "youngster",
          "x": 2,
          "y": 5,
          "dir": "right",
          "text": [
            "That BILL! I heard that he'll do whatever it takes to get rare POKéMON!"
          ]
        }
      ]
    },
    "cerulean_mart": {
      "name": "CERULEAN POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#vvv,,,bb#",
        "#,,v,,,,,#",
        "#,,v,,bb,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 6,
          "to": "cerulean_city",
          "toX": 25,
          "toY": 26,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 6,
          "to": "cerulean_city",
          "toX": 25,
          "toY": 26,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "c_clerk",
          "style": "clerk",
          "x": 2,
          "y": 2,
          "dir": "right",
          "onInteract": "mart_shop"
        },
        {
          "id": "c_m_kid",
          "style": "youngster",
          "x": 6,
          "y": 4,
          "dir": "left",
          "text": [
            "Use REPEL to keep bugs and weak POKéMON away."
          ]
        }
      ]
    },
    "cerulean_gym": {
      "name": "CERULEAN POKéMON GYM",
      "music": "gym",
      "indoor": true,
      "gym": true,
      "grid": [
        "##########",
        "#~~~~~~~~#",
        "#~~,,,,~~#",
        "#~~,,,,~~#",
        "#~~,~,,~~#",
        "#,,~,,~,,#",
        "#,,~~~~,,#",
        "#,,,,,,,,#",
        "#~~,,,,~~#",
        "#~~,,,,~~#",
        "#,,A,,A,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 12,
          "to": "cerulean_city",
          "toX": 30,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 12,
          "to": "cerulean_city",
          "toX": 30,
          "toY": 20,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 10,
          "text": [
            "CERULEAN CITY POKéMON GYM",
            "WINNING TRAINERS: {RIVAL}"
          ]
        },
        {
          "x": 6,
          "y": 10,
          "text": [
            "CERULEAN CITY POKéMON GYM",
            "LEADER: MISTY"
          ]
        }
      ],
      "npcs": [
        {
          "id": "cgym_guide",
          "style": "guide",
          "x": 7,
          "y": 11,
          "dir": "left",
          "onInteract": "cerulean_gym_guide"
        },
        {
          "id": "cgym_swimmer",
          "style": "swimmer",
          "x": 7,
          "y": 7,
          "dir": "left",
          "sight": 4,
          "trainer": {
            "id": "cgym_swimmer",
            "name": "SWIMMER",
            "portrait": "jrtrainer",
            "prize": 80,
            "party": [
              [
                16,
                "horsea"
              ],
              [
                16,
                "shellder"
              ]
            ],
            "preText": [
              "Splash! I'm first up! Let's do it!"
            ],
            "loseText": "That can't be!",
            "postText": [
              "MISTY is going to keep improving! She won't lose to someone like you!"
            ]
          }
        },
        {
          "id": "cgym_jr",
          "style": "lass",
          "x": 2,
          "y": 5,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "cgym_jr",
            "name": "JR.TRAINER♀",
            "portrait": "girl",
            "prize": 380,
            "party": [
              [
                19,
                "goldeen"
              ]
            ],
            "preText": [
              "I'm more than good enough for you! MISTY can wait!"
            ],
            "loseText": "You overwhelmed me!",
            "postText": [
              "You have to face other trainers to find out how good you really are."
            ]
          }
        },
        {
          "id": "misty",
          "style": "misty",
          "x": 4,
          "y": 2,
          "dir": "down",
          "onInteract": "misty"
        }
      ]
    },
    "route_24": {
      "name": "ROUTE 24 — NUGGET BRIDGE",
      "music": "route",
      "outdoor": true,
      "grid": [
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOLLLLLLLLLLLLLLLL",
        "OOOOpppppppppOppO...",
        "OOOOpppppppppOppO...",
        "OOOOpppppppppOppO...",
        "OOOOLLOLLLLLLOppLLLL",
        "OOOOpppppppppppppppp",
        "OOOOpppppppppppppppp",
        "OOOO......ppTTTTTTTT",
        "OOOO......ppT.......",
        "OOOO+*+*..ppT...OOOO",
        "OOOO*+*+..ppT...OOOO",
        "OOOO+*+*..ppT...OOOO",
        "OOOO*+*+..ppT...OOOO",
        "OOOO..~~~TOOT...OOOO",
        "OOOO..~~~TOOT...OOOO",
        "OOOOgg~~~TOOT...OOOO",
        "OOOOgg~~~TOOT...OOOO",
        "OOOOgg~~~TOOT...OOOO",
        "OOOOgg~~~TOOT...LLLL",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOOgg~~~TOOT..T~~~~",
        "OOOO~~~~~TOOT..T~~~~",
        "OOOO~~~~~TOOT..T~~~~",
        "OOOO~~~~~TOOT..T~~~~",
        "OOOO~~~~~TOOT..T~~~~"
      ],
      "warps": [
        {
          "x": 10,
          "y": 35,
          "to": "cerulean_city",
          "toX": 20,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 35,
          "to": "cerulean_city",
          "toX": 21,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 12,
          "y": 35,
          "to": "cerulean_city",
          "toX": 22,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 35,
          "to": "cerulean_city",
          "toX": 23,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 6,
          "to": "route_25",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 7,
          "to": "route_25",
          "toX": 1,
          "toY": 7,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 8,
          "to": "route_25",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 9,
          "to": "route_25",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "nb_1",
          "style": "bug",
          "x": 11,
          "y": 31,
          "dir": "left",
          "sight": 2,
          "trainer": {
            "id": "nb_1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 140,
            "party": [
              [
                14,
                "caterpie"
              ],
              [
                14,
                "weedle"
              ]
            ],
            "preText": [
              "This is NUGGET BRIDGE! Beat us 5 trainers and win a fabulous prize!"
            ],
            "loseText": "Whoo! Good stuff!",
            "postText": [
              "I did my best, I have no regrets!"
            ]
          }
        },
        {
          "id": "nb_2",
          "style": "lass",
          "x": 10,
          "y": 28,
          "dir": "right",
          "sight": 2,
          "trainer": {
            "id": "nb_2",
            "name": "LASS",
            "portrait": "girl",
            "prize": 210,
            "party": [
              [
                14,
                "pidgey"
              ],
              [
                14,
                "nidoranf"
              ]
            ],
            "preText": [
              "I'm second! Now it's serious!"
            ],
            "loseText": "How could I lose?",
            "postText": [
              "I did my best, I have no regrets!"
            ]
          }
        },
        {
          "id": "nb_3",
          "style": "youngster",
          "x": 11,
          "y": 25,
          "dir": "left",
          "sight": 2,
          "trainer": {
            "id": "nb_3",
            "name": "YOUNGSTER",
            "portrait": "youngster",
            "prize": 210,
            "party": [
              [
                14,
                "rattata"
              ],
              [
                14,
                "ekans"
              ],
              [
                14,
                "zubat"
              ]
            ],
            "preText": [
              "Here's No. 3! I won't be easy!"
            ],
            "loseText": "Ow! Stomped flat!",
            "postText": [
              "I did my best, I have no regrets!"
            ]
          }
        },
        {
          "id": "nb_4",
          "style": "lass",
          "x": 10,
          "y": 22,
          "dir": "right",
          "sight": 2,
          "trainer": {
            "id": "nb_4",
            "name": "LASS",
            "portrait": "girl",
            "prize": 240,
            "party": [
              [
                16,
                "pidgey"
              ],
              [
                16,
                "nidoranf"
              ]
            ],
            "preText": [
              "I'm No. 4! Getting tired?"
            ],
            "loseText": "I lost too!",
            "postText": [
              "I did my best, so I've no regrets!"
            ]
          }
        },
        {
          "id": "nb_5",
          "style": "jrtrainer",
          "x": 11,
          "y": 19,
          "dir": "left",
          "sight": 2,
          "trainer": {
            "id": "nb_5",
            "name": "JR.TRAINER♂",
            "portrait": "jrtrainer",
            "prize": 360,
            "party": [
              [
                18,
                "mankey"
              ]
            ],
            "preText": [
              "OK! I'm No. 5! I'll stomp you!"
            ],
            "loseText": "Whoa! Too much!",
            "postText": [
              "I did my best, I have no regrets!"
            ]
          }
        },
        {
          "id": "nb_rocket",
          "style": "rocket",
          "x": 11,
          "y": 15,
          "dir": "down",
          "onInteract": "nugget_rocket"
        }
      ]
    },
    "route_25": {
      "name": "ROUTE 25 — CERULEAN CAPE",
      "music": "route",
      "outdoor": true,
      "grid": [
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOppppOOOOOOOOOOOO",
        "OOOOOOOOOOLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLOBBBBLLLLLLLLLLLO",
        "OOOOOOOOOO.T...T.....T.....T+*+*+*+*.TppppppBBBBpppppp..~~~~",
        "LLLLLLLLLO.T...T.....T....=T*+*+*+*+.T=====!wDWw======TT~~~~",
        "..gggggg.............TTT.T+*+*.T+*+*+*+*+*ssssssss.....T~~~~",
        "..gggggg....T.T.T....T...T*+*+.T*+*+*+*+*+ssssssss.....T~~~~",
        "..........TT....T.TT.T..+*+*..+*+*+*+*+*+*ssssssss.....T~~~~",
        "LLLLLLLLT...T...T....T..*+*+TT*+*+*+*+*+*+ssssssss.....T~~~~",
        "ppppppppppT.TT..T.......+*+*T.+*+*+*+*~~~~~~OOOO~~~~~~.T~~~~",
        "ppppppppppT.....T.T.....*+*+T.*+*+*+*+~~~~~~OOOO~~~~~~.T~~~~",
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT~~~~~~OOOO~~~~~~.T~~~~",
        "......................................~~~~~~OOOO~~~~~~.T~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO...................T~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOTTTTTTTTTTTTTTTTTTTT~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO~~~~~~~~~~~~~~~~~~~~~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO~~~~~~~~~~~~~~~~~~~~~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO~~~~~~~~~~~~~~~~~~~~~~~~",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO~~~~~~~~~~~~~~~~~~~~~~~~"
      ],
      "warps": [
        {
          "x": 0,
          "y": 6,
          "to": "route_24",
          "toX": 18,
          "toY": 6,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 7,
          "to": "route_24",
          "toX": 18,
          "toY": 7,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 8,
          "to": "route_24",
          "toX": 18,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "route_24",
          "toX": 18,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 45,
          "y": 3,
          "to": "bills_house",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 43,
          "y": 3,
          "text": [
            "SEA COTTAGE",
            "BILL lives here!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r25_hiker",
          "style": "hiker",
          "x": 14,
          "y": 5,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r25_hiker",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 525,
            "party": [
              [
                15,
                "geodude"
              ],
              [
                15,
                "onix"
              ]
            ],
            "preText": [
              "I just got down from MT.MOON, but I'm ready!"
            ],
            "loseText": "You worked hard!",
            "postText": [
              "Drat! A ZUBAT bit me back in there."
            ]
          }
        },
        {
          "id": "r25_lass",
          "style": "lass",
          "x": 26,
          "y": 4,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r25_lass",
            "name": "LASS",
            "portrait": "girl",
            "prize": 225,
            "party": [
              [
                15,
                "oddish"
              ],
              [
                15,
                "pidgey"
              ],
              [
                15,
                "oddish"
              ]
            ],
            "preText": [
              "I'm off to see a POKéMON collector at the cape!"
            ],
            "loseText": "You got me.",
            "postText": [
              "The collector has many rare kinds of POKéMON."
            ]
          }
        }
      ]
    },
    "bills_house": {
      "name": "BILL's SEA COTTAGE",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#P,z,,z,b#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,tt,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 6,
          "to": "route_25",
          "toX": 45,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 6,
          "to": "route_25",
          "toX": 45,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 1,
          "onInteract": "bills_pc",
          "text": [
            "BILL's PC — Cell Separation System"
          ]
        }
      ],
      "npcs": [
        {
          "id": "bill_npc",
          "style": "jiggly",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "bill"
        }
      ]
    },
    "cerulean_trashed_house": {
      "name": "BURGLARIZED HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "###Z####",
        "#b,,,,b#",
        "#,,tt,,#",
        "#,,,,,,#",
        "#,,t,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "cerulean_city",
          "toX": 27,
          "toY": 8,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 6,
          "to": "cerulean_city",
          "toX": 27,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "cerulean_city",
          "toX": 27,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "trashed_dad",
          "style": "oldman",
          "x": 2,
          "y": 2,
          "dir": "down",
          "onInteract": "cerulean_trashed_dad"
        },
        {
          "id": "trashed_girl",
          "style": "girl",
          "x": 5,
          "y": 5,
          "dir": "left",
          "text": [
            "TEAM ROCKET must be trying to DIG their way into no good!"
          ]
        }
      ]
    },
    "bike_shop": {
      "name": "MIRACLE CYCLE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#Q,Q,,b#",
        "#____v_#",
        "#Q___v_#",
        "#____v_#",
        "#Q_____#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "cerulean_city",
          "toX": 13,
          "toY": 26,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "cerulean_city",
          "toX": 13,
          "toY": 26,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 1,
          "text": [
            "A shiny new BICYCLE! Price: ¥1,000,000!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "bike_clerk",
          "style": "clerk",
          "x": 6,
          "y": 3,
          "dir": "left",
          "onInteract": "bike_shop_clerk"
        },
        {
          "id": "bike_woman",
          "style": "girl",
          "x": 2,
          "y": 5,
          "dir": "up",
          "text": [
            "A plain city BIKE is good enough for me! You can't put a shopping basket on an MTB!"
          ]
        },
        {
          "id": "bike_kid",
          "style": "youngster",
          "x": 3,
          "y": 2,
          "dir": "up",
          "text": [
            "These BIKEs are cool, but they're way expensive!"
          ]
        }
      ]
    },
    "route_5": {
      "name": "ROUTE 5",
      "music": "route",
      "indoor": false,
      "grid": [
        "T.pp.T........T.pp.T",
        "T.pp.T........T.pp.T",
        "T.pp.T........T.pp.T",
        "T.pp.TLLLLLLLLT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.T........T.pp.T",
        "T.pp.TLLLLLLLLT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.T........T.pp.T",
        "T.pp.TLLLLLLLLT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.TggggggggT.pp.T",
        "T.pp.T........T.pp.T",
        "T.pp.TLLLLLLLLT.pp.T",
        "T.ppp=pppppppp=ppp.T",
        "T.ppp=pppppppp=ppp.T",
        "T.ppp=pp&&&&pp=ppp.T",
        "T.ppp=pp&&&&pp=ppp.T",
        "T.ppp=ppwwwwpp=ppp.T",
        "T.ppp=ppWWDWpp=ppp.T",
        "T.ppp=pppppppp=ppp.T",
        "T.ppp=LLLLLLLL=ppp.T",
        "T.pppppppppppppp&&&&",
        "T.pppppppppppppp&&&&",
        "T.ppppppppppppppwwww",
        "T.ppppppppppppppWDWW",
        "T.pppppp=pp=pppppp.T",
        "T.pppppp=DD=ppppp!.T",
        "T.pppp&&&&&&&&pppp.T",
        "T.pppp&&&&&&&&pppp.T",
        ".TppppwwwwwwwwppppT.",
        ".T====WWWWDWWW====T.",
        ".T+*+*........+*+*T.",
        ".T*+*+........*+*+T."
      ],
      "warps": [
        {
          "x": 17,
          "y": 27,
          "to": "underground_path_r5",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 29,
          "to": "route_5_gate",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 29,
          "to": "route_5_gate",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 0,
          "to": "cerulean_city",
          "toX": 11,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 2,
          "y": 0,
          "to": "cerulean_city",
          "toX": 12,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 0,
          "to": "cerulean_city",
          "toX": 13,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "cerulean_city",
          "toX": 14,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 0,
          "to": "cerulean_city",
          "toX": 16,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "cerulean_city",
          "toX": 17,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "cerulean_city",
          "toX": 18,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "cerulean_city",
          "toX": 19,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "cerulean_city",
          "toX": 20,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "cerulean_city",
          "toX": 21,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 12,
          "y": 0,
          "to": "cerulean_city",
          "toX": 22,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 13,
          "y": 0,
          "to": "cerulean_city",
          "toX": 23,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 0,
          "to": "cerulean_city",
          "toX": 25,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 16,
          "y": 0,
          "to": "cerulean_city",
          "toX": 26,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 17,
          "y": 0,
          "to": "cerulean_city",
          "toX": 27,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 0,
          "to": "cerulean_city",
          "toX": 28,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 21,
          "to": "daycare",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 17,
          "y": 29,
          "text": [
            "UNDERGROUND PATH: CERULEAN CITY - VERMILION CITY"
          ]
        }
      ],
      "npcs": []
    },
    "route_5_gate": {
      "name": "SAFFRON GATE (NORTH)",
      "music": "town",
      "indoor": true,
      "grid": [
        "###mm###",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "###mm###"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "route_5",
          "toX": 9,
          "toY": 28,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "route_5",
          "toX": 10,
          "toY": 28,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 5,
          "to": "saffron_city",
          "toX": 18,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "saffron_city",
          "toX": 19,
          "toY": 1,
          "dir": "down"
        }
      ],
      "triggers": [
        {
          "x": 3,
          "y": 3,
          "event": "saffron_guard_thirsty"
        },
        {
          "x": 4,
          "y": 3,
          "event": "saffron_guard_thirsty"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "r5_guard",
          "style": "guard",
          "x": 1,
          "y": 3,
          "dir": "right",
          "text": [
            "I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed."
          ]
        }
      ]
    },
    "underground_path_r5": {
      "name": "UNDERGROUND PATH ENTRANCE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,,,d,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "route_5",
          "toX": 17,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_5",
          "toX": 17,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 2,
          "to": "underground_path_ns",
          "toX": 4,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ugr5_girl",
          "style": "girl",
          "x": 2,
          "y": 3,
          "dir": "right",
          "text": [
            "People often lose things in that UNDERGROUND PATH."
          ]
        }
      ]
    },
    "underground_path_ns": {
      "name": "UNDERGROUND PATH (N-S)",
      "music": "forest",
      "indoor": true,
      "grid": [
        "########",
        "##NNUN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNNN##",
        "##NNUN##",
        "########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 1,
          "to": "underground_path_r5",
          "toX": 4,
          "toY": 2,
          "dir": "left"
        },
        {
          "x": 4,
          "y": 46,
          "to": "underground_path_r6",
          "toX": 4,
          "toY": 2,
          "dir": "left"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "ug_superpot",
          "x": 3,
          "y": 22,
          "item": "superpotion",
          "qty": 1
        }
      ],
      "npcs": []
    },
    "underground_path_r6": {
      "name": "UNDERGROUND PATH EXIT",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,,,d,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "route_6",
          "toX": 17,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_6",
          "toX": 17,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 2,
          "to": "underground_path_ns",
          "toX": 4,
          "toY": 45,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ugr6_girl",
          "style": "girl",
          "x": 2,
          "y": 4,
          "dir": "right",
          "text": [
            "The UNDERGROUND PATH goes beneath SAFFRON CITY!"
          ]
        }
      ]
    },
    "route_6": {
      "name": "ROUTE 6",
      "music": "route",
      "indoor": false,
      "grid": [
        "+*+*+*...T.T..+*+*+*",
        "*+*+*+...T.T..*+*+*+",
        "TTTTTTTT&&&&&&TTTTTT",
        "........&&&&&&......",
        "+*+*+*..wwwwww+*+*+*",
        "*+*+*+..wwwwww*+*+*+",
        "........wwwwww......",
        "LLL*LLLLWWDWWWLLL*LL",
        "....................",
        "....................",
        "................&&&&",
        "LLLLLLL*LLLLLLLL&&&&",
        "ppppppppppppppppwwww",
        "ppppppppppppppppWDWW",
        "ggggppggggggggpppppp",
        "ggggppggggggggppppp!",
        "ggggppgggggggggggggg",
        "ggggppgggggggggggggg",
        "ggggppgggggggggggggg",
        "ggggppgggggggggggggg",
        "ggggppppppppppppppgg",
        "ggggppppppppppppppgg",
        "ggggggggggggggggppgg",
        "ggggggggggggggggppgg",
        "~~~~~~~~~~~~~~ggppgg",
        "~~~~~~~~~~~~~~ggppgg",
        "~~~~~~~~~~~~~~ggppgg",
        "~~~~~~~~~~~~~~ggppgg",
        "TTTT....ppppppppppgg",
        "...T....ppppppppppgg",
        "...T....pp..gggggggg",
        "...TTTTTpp..gggggggg",
        "~~~~~~~TppTTTTTTTTTT",
        "~~~~~~~TppT.........",
        "~~~~~~~TppT.........",
        "~~~~~~~TppT........."
      ],
      "warps": [
        {
          "x": 17,
          "y": 13,
          "to": "underground_path_r6",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 7,
          "to": "route_6_gate",
          "toX": 3,
          "toY": 4,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 35,
          "to": "vermilion_city",
          "toX": 18,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 35,
          "to": "vermilion_city",
          "toX": 19,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 19,
          "y": 15,
          "text": [
            "UNDERGROUND PATH: CERULEAN CITY - VERMILION CITY"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r6_jrm1",
          "style": "jrtrainer",
          "x": 10,
          "y": 21,
          "dir": "right",
          "sight": 2,
          "trainer": {
            "id": "r6_jrm1",
            "name": "JR.TRAINER ♂",
            "portrait": "jrtrainer",
            "prize": 400,
            "party": [
              [
                20,
                "squirtle"
              ]
            ],
            "preText": [
              "Who's there? Quit listening in on us!"
            ],
            "loseText": "I just can't win!",
            "postText": [
              "Whisper... whisper..."
            ]
          }
        },
        {
          "id": "r6_jrf1",
          "style": "lass",
          "x": 11,
          "y": 21,
          "dir": "left",
          "sight": 2,
          "trainer": {
            "id": "r6_jrf1",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 320,
            "party": [
              [
                16,
                "rattata"
              ],
              [
                16,
                "pikachu"
              ]
            ],
            "preText": [
              "Excuse me! This is a private conversation!"
            ],
            "loseText": "Ugh! I hate losing!",
            "postText": [
              "Whisper... whisper..."
            ]
          }
        },
        {
          "id": "r6_bug1",
          "style": "bug",
          "x": 0,
          "y": 15,
          "dir": "right",
          "sight": 4,
          "trainer": {
            "id": "r6_bug1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 160,
            "party": [
              [
                16,
                "weedle"
              ],
              [
                16,
                "caterpie"
              ],
              [
                16,
                "weedle"
              ]
            ],
            "preText": [
              "There aren't many bugs out here."
            ],
            "loseText": "No! You're kidding!",
            "postText": [
              "I like bugs, so I'm going back to VIRIDIAN FOREST."
            ]
          }
        },
        {
          "id": "r6_jrm2",
          "style": "jrtrainer",
          "x": 11,
          "y": 31,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r6_jrm2",
            "name": "JR.TRAINER ♂",
            "portrait": "jrtrainer",
            "prize": 320,
            "party": [
              [
                16,
                "spearow"
              ],
              [
                16,
                "raticate"
              ]
            ],
            "preText": [
              "Huh? You want to talk to me?"
            ],
            "loseText": "I didn't start it!",
            "postText": [
              "I should carry more POKéMON with me for safety."
            ]
          }
        },
        {
          "id": "r6_jrf2",
          "style": "lass",
          "x": 11,
          "y": 30,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r6_jrf2",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 320,
            "party": [
              [
                16,
                "pidgey"
              ],
              [
                16,
                "pidgey"
              ],
              [
                16,
                "pidgey"
              ]
            ],
            "preText": [
              "Me? Well, OK. I'll play!"
            ],
            "loseText": "Just didn't work!",
            "postText": [
              "I want to get stronger! What's your secret?"
            ]
          }
        },
        {
          "id": "r6_bug2",
          "style": "bug",
          "x": 19,
          "y": 26,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r6_bug2",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 200,
            "party": [
              [
                20,
                "butterfree"
              ]
            ],
            "preText": [
              "I've never seen you around! Are you good?"
            ],
            "loseText": "You are too good!",
            "postText": [
              "Are my POKéMON weak? Or, am I just bad?"
            ]
          }
        }
      ]
    },
    "route_6_gate": {
      "name": "SAFFRON GATE (SOUTH)",
      "music": "town",
      "indoor": true,
      "grid": [
        "###mm###",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "###mm###"
      ],
      "warps": [
        {
          "x": 3,
          "y": 5,
          "to": "route_6",
          "toX": 10,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "route_6",
          "toX": 10,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 0,
          "to": "saffron_city",
          "toX": 20,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "saffron_city",
          "toX": 21,
          "toY": 34,
          "dir": "up"
        }
      ],
      "triggers": [
        {
          "x": 3,
          "y": 2,
          "event": "saffron_guard_thirsty_south"
        },
        {
          "x": 4,
          "y": 2,
          "event": "saffron_guard_thirsty_south"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "r6_guard",
          "style": "guard",
          "x": 1,
          "y": 2,
          "dir": "right",
          "text": [
            "I'm on guard duty. Gee, I'm thirsty, though! Oh wait there, the road's closed."
          ]
        }
      ]
    },
    "vermilion_city": {
      "name": "VERMILION CITY",
      "music": "town",
      "indoor": false,
      "grid": [
        "~~~~~~RRRRRRRRRRRRppRRRRpppppppppppppppp",
        "~~~~~~RRRRRRRRRRRRppRRRRpppppppppppppppp",
        "~~~~~~wwwwwwwwwwwwppwwwwpppppppppppppppp",
        "~~TTTTWDWWWCcWWWWWppWWWW===!======pppppp",
        "~T~~~~pppppppppppppppppppppppppppp=ppppp",
        "~T~~~~pppppppppppppppppppppppppppp=ppppp",
        "~T~~~~~~~~pppppppppppppppppppppppp=ppppp",
        "~T~~~~~~~~pppppppppppppppppppppppp=ppppp",
        "~T~~~~~~~~~~~~~~pppppppppppppppppp=ppppp",
        "~T~~~~~~~~~~~~~~pppppppppppppppppp=ppppp",
        "~T~~~~~~RRRR~~RRRRppppBBBBpppppppp=ppppp",
        "~T~~~~~~RRRR~~RRRRppppBBBBpppppppp=ppppp",
        "~T~~~~ppwwwwppwwwwppppwwwwppppppppTTpppp",
        "~T~~~~p!WDWWppWDWWppppWKkW========TT=!==",
        "~T~~~~pppppppppppppppppppppppppppppppppp",
        "~T~~~~ppppppppppppppppppppppp!pppppppppp",
        "~T~~~~ppRRRRRRppppppppRRRR~~~~*+~~~~~~~~",
        "~T~~~~ppRRRRRRppppppppRRRR~~~~+*~~~~~~~~",
        "~T~~~~ppwwwwww.J~~~~ppwwww~~~~*+~~~~~~~~",
        "~T~~~~=!WWWWDYT.~~~~ppWDWW~~~~+*~~~~~~~~",
        "~T~~~~pppppppppp~~~~pppppp~~~~*+~~~~~~~~",
        "~T~~~~pppppppppp~~~~pppppp~~~~+*~~~~~~~~",
        "~T~~~~pppppppppp~~~~~~~~~~~~~~*+~~~~TTTT",
        "~T~~~~pppppppppp~~~~~~~~~~~~~~+*~~~~TTTT",
        "~T~~~~~~~~~~~~~~~~~~~~~~~~~~~~*+~~~~TTTT",
        "~T~~~~~~~~~~~~~~~~~~~~~~~~~~~~+*~~~~TTTT",
        "~T~~~~~~~~~~~~~~~~*+*+*+*+*+*+*+~~~~T~~~",
        "~T~~~~~~~~~~~~~~~~+*+*+*+*+*+*+*~~~~T~~~",
        "~T~~~~~~~~~~~~~~~~*+~~~~~~~~~~~~~~~~T~~~",
        "~T~~~~~~~~~~~~~~~~+*~~~~~~~~~~~~~~~~T~~~",
        "~T~~~~~~~~~~~~~~TT*+TT~~~~~~~~~~~~~~T~~~",
        "~TTTTTTTTTTTTTTTTT+*TTTTTTTTTTTTTTTTT~~~",
        "~~~~~~~~~~~~~~~~~~WW~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~+*~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~*+~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~+*~~~~~~~~~~~~~~~~~~~~"
      ],
      "warps": [
        {
          "x": 11,
          "y": 3,
          "to": "vermilion_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 23,
          "y": 13,
          "to": "vermilion_mart",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 13,
          "to": "pokemon_fan_club",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 12,
          "y": 19,
          "to": "vermilion_gym",
          "toX": 4,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 31,
          "to": "vermilion_dock",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 31,
          "to": "vermilion_dock",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 18,
          "y": 0,
          "to": "route_6",
          "toX": 8,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 0,
          "to": "route_6",
          "toX": 9,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 39,
          "y": 14,
          "to": "route_11",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 15,
          "to": "route_11",
          "toX": 1,
          "toY": 7,
          "dir": "right"
        },
        {
          "x": 7,
          "y": 3,
          "to": "vermilion_old_rod_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 13,
          "to": "vermilion_trade_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        }
      ],
      "triggers": [
        {
          "x": 18,
          "y": 30,
          "event": "ss_anne_ticket_check"
        },
        {
          "x": 19,
          "y": 30,
          "event": "ss_anne_ticket_check"
        }
      ],
      "signs": [
        {
          "x": 27,
          "y": 3,
          "text": [
            "VERMILION CITY — The Port of Exquisite Sunsets"
          ]
        },
        {
          "x": 37,
          "y": 13,
          "text": [
            "NOTICE! ROUTE 12 may be blocked off by a sleeping POKéMON."
          ]
        },
        {
          "x": 7,
          "y": 13,
          "text": [
            "POKéMON FAN CLUB — All POKéMON fans welcome!"
          ]
        },
        {
          "x": 7,
          "y": 19,
          "text": [
            "VERMILION CITY POKéMON GYM — LEADER: LT. SURGE",
            "The Lightning American!"
          ]
        },
        {
          "x": 29,
          "y": 15,
          "text": [
            "VERMILION HARBOR — S.S. ANNE Luxury Liner"
          ]
        }
      ],
      "npcs": [
        {
          "id": "verm_beauty",
          "style": "girl",
          "x": 19,
          "y": 7,
          "dir": "down",
          "text": [
            "We're careful about pollution! We've heard GRIMER multiplies in toxic sludge!"
          ]
        },
        {
          "id": "verm_old1",
          "style": "oldman",
          "x": 14,
          "y": 6,
          "dir": "down",
          "text": [
            "Did you see S.S. ANNE moored in the harbor?"
          ]
        },
        {
          "id": "verm_sailor_gate",
          "style": "sailor",
          "x": 18,
          "y": 29,
          "dir": "down",
          "onInteract": "vermilion_dock_sailor"
        },
        {
          "id": "verm_old2",
          "style": "oldman",
          "x": 30,
          "y": 7,
          "dir": "down",
          "text": [
            "I'm putting up a building on this plot of land. My POKéMON is tamping the land."
          ]
        },
        {
          "id": "verm_sailor2",
          "style": "sailor",
          "x": 25,
          "y": 27,
          "dir": "left",
          "text": [
            "S.S. ANNE is a famous luxury cruise ship. We visit VERMILION once a year."
          ]
        }
      ]
    },
    "vermilion_pokecenter": {
      "name": "VERMILION POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "vermilion_city",
          "toX": 11,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "vermilion_city",
          "toX": 11,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "verm_nurse",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        },
        {
          "id": "verm_pc_man",
          "style": "gentleman",
          "x": 10,
          "y": 5,
          "dir": "left",
          "text": [
            "Even if they are the same level, POKéMON can have very different abilities."
          ]
        },
        {
          "id": "verm_pc_sailor",
          "style": "sailor",
          "x": 3,
          "y": 5,
          "dir": "right",
          "text": [
            "My POKéMON was poisoned! It fainted while we were walking!"
          ]
        }
      ]
    },
    "vermilion_mart": {
      "name": "VERMILION POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#vv,,,,#",
        "#,v,,,,#",
        "#,v,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "vermilion_city",
          "toX": 23,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "vermilion_city",
          "toX": 23,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "verm_clerk",
          "style": "clerk",
          "x": 1,
          "y": 3,
          "dir": "right",
          "onInteract": "vermilion_mart"
        },
        {
          "id": "verm_mart_guy",
          "style": "youngster",
          "x": 5,
          "y": 4,
          "dir": "up",
          "text": [
            "There are evil people who will use POKéMON for criminal acts."
          ]
        }
      ]
    },
    "pokemon_fan_club": {
      "name": "POKéMON FAN CLUB",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#,,,,,,#",
        "#,,tt,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "vermilion_city",
          "toX": 9,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "vermilion_city",
          "toX": 9,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 1,
          "text": [
            "Let's all listen politely to other trainers!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "fan_chairman",
          "style": "chairman",
          "x": 3,
          "y": 1,
          "dir": "down",
          "onInteract": "fan_club_chairman"
        },
        {
          "id": "fan_pika",
          "style": "oldman",
          "x": 6,
          "y": 3,
          "dir": "left",
          "text": [
            "Won't you admire my PIKACHU's adorable tail?"
          ]
        },
        {
          "id": "fan_seel",
          "style": "girl",
          "x": 1,
          "y": 3,
          "dir": "right",
          "text": [
            "Humph! My SEEL is far more attractive!"
          ]
        },
        {
          "id": "fan_rec",
          "style": "lass",
          "x": 5,
          "y": 1,
          "dir": "down",
          "text": [
            "Our CHAIRMAN is very vocal about POKéMON."
          ]
        }
      ]
    },
    "vermilion_dock": {
      "name": "VERMILION HARBOR",
      "music": "town",
      "indoor": false,
      "grid": [
        "jjjjjjjjjjjjjppjjjjjjjjjjjjj",
        "jjjjjjjjjjjjjppjjjjjjjjjjjjj",
        "rrrrrrrrrrrrrDDrrrrrrrrrrrrr",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~ryyyyyyyyyyyyyyr~~~~~~",
        "~~~~~ryjjjjjjjjjjjjjjyr~~~~~",
        "~~~~ryjjjjjjjjjjjjjjjjyr~~~~",
        "~~~~~rrrrrrrrrrrrrrrrrr~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~"
      ],
      "warps": [
        {
          "x": 13,
          "y": 0,
          "to": "vermilion_city",
          "toX": 18,
          "toY": 30,
          "dir": "up"
        },
        {
          "x": 14,
          "y": 0,
          "to": "vermilion_city",
          "toX": 19,
          "toY": 30,
          "dir": "up"
        },
        {
          "x": 13,
          "y": 2,
          "to": "ss_anne_1f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 14,
          "y": 2,
          "to": "ss_anne_1f",
          "toX": 27,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": []
    },
    "vermilion_gym": {
      "name": "VERMILION CITY GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "%%%%%%%%%%",
        "%:::::::%%",
        "%::::::::%",
        "%%%%aa%%%%",
        "%::::::::%",
        "%:e:e:e:e%",
        "%::::::::%",
        "%:e:e:e:e%",
        "%::::::::%",
        "%:e:e:e:e%",
        "%::::::::%",
        "%:e::e::e%",
        "%::::::::%",
        "%A::::::A%",
        "%::::::::%",
        "%::::::::%",
        "%:::mm:::%",
        "%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 4,
          "y": 16,
          "to": "vermilion_city",
          "toX": 12,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 16,
          "to": "vermilion_city",
          "toX": 12,
          "toY": 20,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 13,
          "text": [
            "VERMILION CITY POKéMON GYM — LEADER: LT. SURGE"
          ]
        },
        {
          "x": 8,
          "y": 13,
          "text": [
            "VERMILION CITY POKéMON GYM — WINNING TRAINERS: {RIVAL}"
          ]
        }
      ],
      "npcs": [
        {
          "id": "lt_surge",
          "style": "surge",
          "x": 5,
          "y": 1,
          "dir": "down",
          "onInteract": "lt_surge"
        },
        {
          "id": "vgym_gentleman",
          "style": "gentleman",
          "x": 8,
          "y": 6,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "vgym_gentleman",
            "name": "GENTLEMAN",
            "portrait": "gentleman",
            "prize": 1610,
            "party": [
              [
                23,
                "pikachu"
              ]
            ],
            "preText": [
              "When I was in the Army, LT. SURGE was my strict CO!"
            ],
            "loseText": "Stop! You're very good!",
            "postText": [
              "The door won't open? LT. SURGE always was cautious!"
            ]
          }
        },
        {
          "id": "vgym_rocker",
          "style": "rocker",
          "x": 3,
          "y": 8,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "vgym_rocker",
            "name": "ROCKER",
            "portrait": "jrtrainer",
            "prize": 500,
            "party": [
              [
                20,
                "voltorb"
              ],
              [
                20,
                "magnemite"
              ],
              [
                20,
                "voltorb"
              ]
            ],
            "preText": [
              "I'm a lightweight, but I'm good with electricity!"
            ],
            "loseText": "Fried!",
            "postText": [
              "OK, I'll talk! LT. SURGE said he hid door switches inside something!"
            ]
          }
        },
        {
          "id": "vgym_sailor",
          "style": "sailor",
          "x": 1,
          "y": 10,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "vgym_sailor",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 630,
            "party": [
              [
                21,
                "pikachu"
              ],
              [
                21,
                "pikachu"
              ]
            ],
            "preText": [
              "This is no place for kids!"
            ],
            "loseText": "Wow! Surprised me!",
            "postText": [
              "LT. SURGE set up double locks! Here's a hint: when you open the 1st lock, the 2nd lock is right next to it!"
            ]
          }
        },
        {
          "id": "vgym_guide",
          "style": "guide",
          "x": 3,
          "y": 14,
          "dir": "down",
          "onInteract": "vermilion_gym_guide"
        }
      ]
    },
    "ss_anne_1f": {
      "name": "S.S. ANNE 1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryrrryrrryrrryrrryrrryrrrmmrryrrryrrryr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnUnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnrrrDrrrDrrrDrrrDrrrDrrrrrrrDrrrrnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnndnr",
        "rnnDnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 26,
          "y": 0,
          "to": "vermilion_dock",
          "toX": 13,
          "toY": 1,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 0,
          "to": "vermilion_dock",
          "toX": 14,
          "toY": 1,
          "dir": "up"
        },
        {
          "x": 2,
          "y": 6,
          "to": "ss_anne_2f",
          "toX": 3,
          "toY": 4,
          "dir": "right"
        },
        {
          "x": 37,
          "y": 15,
          "to": "ss_anne_b1f",
          "toX": 26,
          "toY": 5,
          "dir": "left"
        },
        {
          "x": 3,
          "y": 16,
          "to": "ss_anne_kitchen",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 31,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 11,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 19,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 3,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 11,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 8,
          "to": "ss_anne_1f_rooms",
          "toX": 19,
          "toY": 10,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ssa1_waiter",
          "style": "gentleman",
          "x": 12,
          "y": 6,
          "dir": "down",
          "text": [
            "Bonjour! I am le waiter on this ship! I am happy to serve you anything you please!"
          ]
        },
        {
          "id": "ssa1_sailor",
          "style": "sailor",
          "x": 27,
          "y": 5,
          "dir": "down",
          "text": [
            "The passengers are restless! You might be challenged by the more bored ones!"
          ]
        }
      ]
    },
    "ss_anne_1f_rooms": {
      "name": "S.S. ANNE 1F CABINS",
      "music": "town",
      "indoor": true,
      "grid": [
        "rrymrryrrrymrryrrrymrryr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrmrrrrrrrmrrrrrrrmrrrr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "ss_anne_1f",
          "toX": 31,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "ss_anne_1f",
          "toX": 23,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 0,
          "to": "ss_anne_1f",
          "toX": 19,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 8,
          "to": "ss_anne_1f",
          "toX": 15,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 8,
          "to": "ss_anne_1f",
          "toX": 11,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 8,
          "to": "ss_anne_1f",
          "toX": 7,
          "toY": 7,
          "dir": "up"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "ssa1r_greatball",
          "x": 14,
          "y": 14,
          "item": "greatball",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "ssa1r_g1",
          "style": "gentleman",
          "x": 2,
          "y": 4,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssa1r_g1",
            "name": "GENTLEMAN",
            "portrait": "gentleman",
            "prize": 1260,
            "party": [
              [
                18,
                "growlithe"
              ],
              [
                18,
                "growlithe"
              ]
            ],
            "preText": [
              "I travel alone on my journeys! My POKéMON are my only friends!"
            ],
            "loseText": "My, my friends...",
            "postText": [
              "You should be nice to friends!"
            ]
          }
        },
        {
          "id": "ssa1r_g2",
          "style": "gentleman",
          "x": 11,
          "y": 5,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "ssa1r_g2",
            "name": "GENTLEMAN",
            "portrait": "gentleman",
            "prize": 1330,
            "party": [
              [
                19,
                "nidoranm"
              ],
              [
                19,
                "nidoranf"
              ]
            ],
            "preText": [
              "You pup! How dare you barge in!"
            ],
            "loseText": "Humph! You rude child!",
            "postText": [
              "I wish to be left alone! Get out!"
            ]
          }
        },
        {
          "id": "ssa1r_heal",
          "style": "girl",
          "x": 20,
          "y": 4,
          "dir": "down",
          "onInteract": "ss_anne_heal"
        },
        {
          "id": "ssa1r_y1",
          "style": "youngster",
          "x": 11,
          "y": 13,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "ssa1r_y1",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 315,
            "party": [
              [
                21,
                "nidoranm"
              ]
            ],
            "preText": [
              "I love POKéMON! Do you?"
            ],
            "loseText": "Wow! You're great!",
            "postText": [
              "Let me be your friend, OK? We can trade POKéMON!"
            ]
          }
        },
        {
          "id": "ssa1r_l1",
          "style": "lass",
          "x": 13,
          "y": 11,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "ssa1r_l1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 270,
            "party": [
              [
                18,
                "pidgey"
              ],
              [
                18,
                "nidoranf"
              ]
            ],
            "preText": [
              "I collected these POKéMON from all around the world!"
            ],
            "loseText": "Oh no! I went around the world for these!",
            "postText": [
              "You hurt my poor worldly POKéMON!"
            ]
          }
        },
        {
          "id": "ssa1r_dad",
          "style": "oldman",
          "x": 2,
          "y": 13,
          "dir": "right",
          "text": [
            "My daughter and I are on a cruise around the world!"
          ]
        },
        {
          "id": "ssa1r_g3",
          "style": "gentleman",
          "x": 20,
          "y": 12,
          "dir": "left",
          "text": [
            "Waiter, I would like a cherry pie please!"
          ]
        }
      ]
    },
    "ss_anne_2f": {
      "name": "S.S. ANNE 2F",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryrrryrrryrrryrrryrrryrrryrrryrrryrrryr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rndnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnDnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnrrrDrrrDrrrDrrrDrrrDrrrDrrrrnnnnnr",
        "rnUnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 2,
          "y": 4,
          "to": "ss_anne_1f",
          "toX": 3,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 2,
          "y": 12,
          "to": "ss_anne_3f",
          "toX": 18,
          "toY": 3,
          "dir": "left"
        },
        {
          "x": 36,
          "y": 4,
          "to": "ss_anne_captains_room",
          "toX": 1,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 11,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 19,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 3,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 25,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 11,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 29,
          "y": 11,
          "to": "ss_anne_2f_rooms",
          "toX": 19,
          "toY": 10,
          "dir": "down"
        }
      ],
      "triggers": [
        {
          "x": 35,
          "y": 5,
          "event": "ss_anne_rival_trigger"
        },
        {
          "x": 36,
          "y": 5,
          "event": "ss_anne_rival_trigger"
        },
        {
          "x": 37,
          "y": 5,
          "event": "ss_anne_rival_trigger"
        },
        {
          "x": 36,
          "y": 6,
          "event": "ss_anne_rival_trigger"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ssa2_waiter",
          "style": "gentleman",
          "x": 5,
          "y": 7,
          "dir": "right",
          "text": [
            "This ship, she is a luxury liner for trainers! At every port, we hold parties with invited trainers!"
          ]
        },
        {
          "id": "ssa2_rival",
          "style": "blue",
          "x": 36,
          "y": 5,
          "dir": "down",
          "onInteract": "ss_anne_rival",
          "hideFlag": "ssAnneRivalDone"
        }
      ]
    },
    "ss_anne_2f_rooms": {
      "name": "S.S. ANNE 2F CABINS",
      "music": "town",
      "indoor": true,
      "grid": [
        "rrymrryrrrymrryrrrymrryr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrmrrrrrrrmrrrrrrrmrrrr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "ss_anne_2f",
          "toX": 9,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "ss_anne_2f",
          "toX": 13,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 0,
          "to": "ss_anne_2f",
          "toX": 17,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 8,
          "to": "ss_anne_2f",
          "toX": 21,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 8,
          "to": "ss_anne_2f",
          "toX": 25,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 8,
          "to": "ss_anne_2f",
          "toX": 29,
          "toY": 10,
          "dir": "up"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "ssa2r_rarecandy",
          "x": 1,
          "y": 12,
          "item": "rarecandy",
          "qty": 1
        },
        {
          "id": "ssa2r_superpot",
          "x": 12,
          "y": 2,
          "item": "superpotion",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "ssa2r_g1",
          "style": "gentleman",
          "x": 10,
          "y": 3,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssa2r_g1",
            "name": "GENTLEMAN",
            "portrait": "gentleman",
            "prize": 1610,
            "party": [
              [
                23,
                "pikachu"
              ]
            ],
            "preText": [
              "Competing against the young keeps me youthful."
            ],
            "loseText": "Good fight! Ah, I feel young again!",
            "postText": [
              "15 years ago, I would have won!"
            ]
          }
        },
        {
          "id": "ssa2r_f1",
          "style": "hiker",
          "x": 14,
          "y": 5,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "ssa2r_f1",
            "name": "FISHER",
            "portrait": "sailor",
            "prize": 595,
            "party": [
              [
                17,
                "goldeen"
              ],
              [
                17,
                "tentacool"
              ],
              [
                17,
                "goldeen"
              ]
            ],
            "preText": [
              "Check out what I fished up!"
            ],
            "loseText": "I'm all out!",
            "postText": [
              "Party? The cruise ship's party should be over by now."
            ]
          }
        },
        {
          "id": "ssa2r_g2",
          "style": "gentleman",
          "x": 2,
          "y": 14,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssa2r_g2",
            "name": "GENTLEMAN",
            "portrait": "gentleman",
            "prize": 1190,
            "party": [
              [
                17,
                "growlithe"
              ],
              [
                17,
                "ponyta"
              ]
            ],
            "preText": [
              "Which do you like, a strong or a rare POKéMON?"
            ],
            "loseText": "I must salute you!",
            "postText": [
              "I prefer strong and rare POKéMON."
            ]
          }
        },
        {
          "id": "ssa2r_l1",
          "style": "lass",
          "x": 4,
          "y": 11,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "ssa2r_l1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 270,
            "party": [
              [
                18,
                "rattata"
              ],
              [
                18,
                "pikachu"
              ]
            ],
            "preText": [
              "I never saw you at the party."
            ],
            "loseText": "Take it easy!",
            "postText": [
              "Oh, I adore your strong POKéMON!"
            ]
          }
        },
        {
          "id": "ssa2r_gramps",
          "style": "oldman",
          "x": 21,
          "y": 3,
          "dir": "down",
          "text": [
            "In all my travels I've never seen any POKéMON sleep like SNORLAX!"
          ]
        }
      ]
    },
    "ss_anne_3f": {
      "name": "S.S. ANNE 3F",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryrrryrrryrrryrrryr",
        "rnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnr",
        "rUnnnnnnnnnnnnnnnndr",
        "rnnnnnnnnnnnnnnnnnnr",
        "rrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 1,
          "y": 3,
          "to": "ss_anne_bow",
          "toX": 13,
          "toY": 6,
          "dir": "left"
        },
        {
          "x": 18,
          "y": 3,
          "to": "ss_anne_2f",
          "toX": 3,
          "toY": 12,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ssa3_sailor",
          "style": "sailor",
          "x": 9,
          "y": 3,
          "dir": "down",
          "text": [
            "Our CAPTAIN is a sword master! He even teaches CUT to POKéMON!"
          ]
        }
      ]
    },
    "ss_anne_bow": {
      "name": "S.S. ANNE DECK",
      "music": "town",
      "indoor": false,
      "grid": [
        "~~~~~~~~~~~~~~~~~~~~",
        "~~~rrrrrrrrrrrrrr~~~",
        "~~rjjjjjjjjjjjjjjr~~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~rjjjjjjjjjjjjDjjjr~",
        "~rjjjjjjjjjjjjDjjjr~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~rjjjjjjjjjjjjjjjjr~",
        "~~rjjjjjjjjjjjjjjr~~",
        "~~~rrrrrrrrrrrrrr~~~",
        "~~~~~~~~~~~~~~~~~~~~"
      ],
      "warps": [
        {
          "x": 14,
          "y": 6,
          "to": "ss_anne_3f",
          "toX": 2,
          "toY": 3,
          "dir": "right"
        },
        {
          "x": 14,
          "y": 7,
          "to": "ss_anne_3f",
          "toX": 2,
          "toY": 3,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "ssab_s1",
          "style": "sailor",
          "x": 5,
          "y": 4,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "ssab_s1",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 540,
            "party": [
              [
                18,
                "machop"
              ],
              [
                18,
                "shellder"
              ]
            ],
            "preText": [
              "Hey matey! Let's do a little jig!"
            ],
            "loseText": "You're impressive!",
            "postText": [
              "How many kinds of POKéMON do you think there are?"
            ]
          }
        },
        {
          "id": "ssab_s2",
          "style": "sailor",
          "x": 10,
          "y": 9,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "ssab_s2",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 510,
            "party": [
              [
                17,
                "machop"
              ],
              [
                17,
                "tentacool"
              ]
            ],
            "preText": [
              "Ahoy there! Are you seasick?"
            ],
            "loseText": "I was just careless!",
            "postText": [
              "My Pa said there are 100 kinds of POKéMON. I think there are more."
            ]
          }
        },
        {
          "id": "ssab_nerd",
          "style": "scientist",
          "x": 6,
          "y": 2,
          "dir": "up",
          "text": [
            "The party's over. The ship will be departing soon."
          ]
        }
      ]
    },
    "ss_anne_kitchen": {
      "name": "S.S. ANNE KITCHEN",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryrrrmrrryrrr",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "rtt,,tt,,tt,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "r,,,,,,,,,,,,r",
        "re,,,,,,,,,,,r",
        "re,,,,,,,,,,,r",
        "re,,,,,,,,,,,r",
        "rrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 6,
          "y": 0,
          "to": "ss_anne_1f",
          "toX": 3,
          "toY": 15,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 12,
          "text": [
            "It's a trash can full of peeled potatoes!"
          ]
        }
      ],
      "items": [
        {
          "id": "ssak_greatball",
          "x": 2,
          "y": 14,
          "item": "greatball",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "ssak_c1",
          "style": "chef",
          "x": 3,
          "y": 8,
          "dir": "down",
          "text": [
            "You, mon petit! We're busy here! Out of the way!"
          ]
        },
        {
          "id": "ssak_c2",
          "style": "chef",
          "x": 7,
          "y": 8,
          "dir": "down",
          "text": [
            "I saw an odd ball in the trash."
          ]
        },
        {
          "id": "ssak_c3",
          "style": "chef",
          "x": 11,
          "y": 11,
          "dir": "left",
          "text": [
            "Er-hem! Indeed I am le CHEF! Le main course is Salmon du Salad!"
          ]
        }
      ]
    },
    "ss_anne_b1f": {
      "name": "S.S. ANNE B1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryrrryrrryrrryrrryrrryrrryrrr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnDnnnDnnnDnnnDnnnDnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnUnr",
        "rnnnnnnnnnnnnnnnnnnnnnnnnnnnnr",
        "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 27,
          "y": 5,
          "to": "ss_anne_1f",
          "toX": 36,
          "toY": 15,
          "dir": "left"
        },
        {
          "x": 7,
          "y": 3,
          "to": "ss_anne_b1f_rooms",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 3,
          "to": "ss_anne_b1f_rooms",
          "toX": 11,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 3,
          "to": "ss_anne_b1f_rooms",
          "toX": 19,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 3,
          "to": "ss_anne_b1f_rooms",
          "toX": 3,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 3,
          "to": "ss_anne_b1f_rooms",
          "toX": 11,
          "toY": 10,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": []
    },
    "ss_anne_b1f_rooms": {
      "name": "S.S. ANNE B1F CABINS",
      "music": "town",
      "indoor": true,
      "grid": [
        "rrymrryrrrymrryrrrymrryr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrmrrrrrrrmrrrrrrrmrrrr",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "r_______r_______r______r",
        "rrrrrrrrrrrrrrrrrrrrrrrr"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "ss_anne_b1f",
          "toX": 7,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 0,
          "to": "ss_anne_b1f",
          "toX": 11,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 0,
          "to": "ss_anne_b1f",
          "toX": 15,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 8,
          "to": "ss_anne_b1f",
          "toX": 19,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 8,
          "to": "ss_anne_b1f",
          "toX": 23,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "ssab1_sp",
          "x": 12,
          "y": 12,
          "item": "superpotion",
          "qty": 1
        },
        {
          "id": "ssab1_gb",
          "x": 20,
          "y": 3,
          "item": "greatball",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "ssab1_s1",
          "style": "sailor",
          "x": 2,
          "y": 13,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssab1_s1",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 630,
            "party": [
              [
                21,
                "shellder"
              ]
            ],
            "preText": [
              "You know what they say about sailors and fighting!"
            ],
            "loseText": "Right! Good fight, mate!",
            "postText": [
              "Haha! Want to be a sailor, mate?"
            ]
          }
        },
        {
          "id": "ssab1_s2",
          "style": "sailor",
          "x": 4,
          "y": 11,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "ssab1_s2",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 510,
            "party": [
              [
                17,
                "horsea"
              ],
              [
                17,
                "shellder"
              ],
              [
                17,
                "tentacool"
              ]
            ],
            "preText": [
              "My sailor's pride is at stake!"
            ],
            "loseText": "Your spirit sank me!",
            "postText": [
              "Did you see the FISHING GURU in VERMILION CITY?"
            ]
          }
        },
        {
          "id": "ssab1_s3",
          "style": "sailor",
          "x": 13,
          "y": 4,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "ssab1_s3",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 540,
            "party": [
              [
                18,
                "tentacool"
              ],
              [
                18,
                "staryu"
              ]
            ],
            "preText": [
              "Us sailors have POKéMON too!"
            ],
            "loseText": "OK, you're not bad.",
            "postText": [
              "We caught all our POKéMON while out at sea!"
            ]
          }
        },
        {
          "id": "ssab1_s4",
          "style": "sailor",
          "x": 22,
          "y": 3,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "ssab1_s4",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 510,
            "party": [
              [
                17,
                "horsea"
              ],
              [
                17,
                "horsea"
              ],
              [
                17,
                "horsea"
              ]
            ],
            "preText": [
              "I like feisty kids like you!"
            ],
            "loseText": "Argh! Lost it!",
            "postText": [
              "Sea POKéMON live in deep water. You'll need a ROD!"
            ]
          }
        },
        {
          "id": "ssab1_s5",
          "style": "sailor",
          "x": 2,
          "y": 3,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssab1_s5",
            "name": "SAILOR",
            "portrait": "sailor",
            "prize": 600,
            "party": [
              [
                20,
                "machop"
              ]
            ],
            "preText": [
              "Matey, you're walking the plank if you lose!"
            ],
            "loseText": "Argh! Beaten by a kid!",
            "postText": [
              "Jellyfish sometimes drift into the ship."
            ]
          }
        },
        {
          "id": "ssab1_f1",
          "style": "hiker",
          "x": 2,
          "y": 5,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "ssab1_f1",
            "name": "FISHER",
            "portrait": "sailor",
            "prize": 595,
            "party": [
              [
                17,
                "tentacool"
              ],
              [
                17,
                "staryu"
              ],
              [
                17,
                "shellder"
              ]
            ],
            "preText": [
              "Hello stranger! Stop and chat! All my POKéMON are from the sea!"
            ],
            "loseText": "Darn! I let that one get away!",
            "postText": [
              "I was going to make you my assistant too!"
            ]
          }
        }
      ]
    },
    "ss_anne_captains_room": {
      "name": "CAPTAIN's ROOM",
      "music": "town",
      "indoor": true,
      "grid": [
        "rryyrr",
        "r____r",
        "r__e_r",
        "r____r",
        "r_tt_r",
        "r____r",
        "rm___r",
        "rrrrrr"
      ],
      "warps": [
        {
          "x": 1,
          "y": 6,
          "to": "ss_anne_2f",
          "toX": 36,
          "toY": 5,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 2,
          "text": [
            "Yuck! Shouldn't have looked!"
          ]
        },
        {
          "x": 2,
          "y": 4,
          "text": [
            "How to Conquer Seasickness... The CAPTAIN's reading this!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "ssa_captain",
          "style": "captain",
          "x": 4,
          "y": 2,
          "dir": "up",
          "onInteract": "ss_anne_captain"
        }
      ]
    },
    "digletts_cave": {
      "name": "DIGLETT's CAVE",
      "music": "forest",
      "cave": true,
      "indoor": false,
      "grid": [
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxIXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxXXXXXxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxXxxxxxxXXXXXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxXxxxxxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxXxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxXXXXXXXXXXXXXxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxxxxxxxxxxxxxXxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxxxxxxxxxxxxxXxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxxxxxxxxxxxxxXxxxxxxxxxxxxx",
        "xxxxxxxxxxxXxxxxxxxxxxxxxxXXXXXXXXXXXXXx",
        "xxxxxxxxxxxxxxxxxxxxxxxXxxxxxxxxxxxxxxXx",
        "xxxxxxxxxxxxxxxxxxxxxxxXxxxxxxxxxxxxxIXx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxXx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxXx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      ],
      "warps": [
        {
          "x": 5,
          "y": 5,
          "to": "digletts_cave_r2",
          "toX": 4,
          "toY": 5,
          "dir": "down"
        },
        {
          "x": 37,
          "y": 31,
          "to": "digletts_cave_r11",
          "toX": 4,
          "toY": 5,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": []
    },
    "digletts_cave_r11": {
      "name": "DIGLETT's CAVE (ROUTE 11)",
      "music": "forest",
      "cave": true,
      "indoor": true,
      "grid": [
        "XXXXXXXX",
        "XxxxxxxX",
        "XxxxxxxX",
        "XxxxlxxX",
        "XxxxxxxX",
        "XxxxxxxX",
        "XXxxxxXX",
        "XXXXXXXX"
      ],
      "warps": [
        {
          "x": 4,
          "y": 3,
          "to": "digletts_cave",
          "toX": 37,
          "toY": 30,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 6,
          "to": "route_11",
          "toX": 4,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_11",
          "toX": 4,
          "toY": 6,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dig_r11_man",
          "style": "oldman",
          "x": 2,
          "y": 3,
          "dir": "right",
          "text": [
            "What a surprise! DIGLETTs dug this long tunnel! It goes right to VIRIDIAN CITY!"
          ]
        }
      ]
    },
    "digletts_cave_r2": {
      "name": "DIGLETT's CAVE (ROUTE 2)",
      "music": "forest",
      "cave": true,
      "indoor": true,
      "grid": [
        "XXXXXXXX",
        "XxxxxxxX",
        "XxxxxxxX",
        "XxxxlxxX",
        "XxxxxxxX",
        "XxxxxxxX",
        "XXxxxxXX",
        "XXXXXXXX"
      ],
      "warps": [
        {
          "x": 4,
          "y": 3,
          "to": "digletts_cave",
          "toX": 5,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 6,
          "to": "route_2",
          "toX": 15,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_2",
          "toX": 15,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dig_r2_man",
          "style": "oldman",
          "x": 2,
          "y": 4,
          "dir": "right",
          "text": [
            "I went to ROCK TUNNEL, but it's dark and scary. If a POKéMON's FLASH could light it up..."
          ]
        }
      ]
    },
    "route_11": {
      "name": "ROUTE 11",
      "music": "route",
      "indoor": false,
      "grid": [
        "ppppppppT.ppppppppppppppggggggppppppppppppgggg..........TTTT",
        "ppppppppT.ppppppppppppppggggggppppppppppppgggg..........TTTT",
        "ppWOOOOOT.ppggggggggggppggggggppggggggggppgggg..........TTTT",
        "pp=OOOOOT.ppggggggggggppggggggppggggggggppgggg..........TTTT",
        "pp=OOOOOT.ppggggggggggppggggggppgggggggggggggg..........TTTT",
        "=!LLDLLLT.ppggggggggggppggggggppgggggggggggggg..T.......TTTT",
        "ppppppppppppggggppppppppggggggppppppppgggggggg....RRRRRRRRTT",
        "ppppppppppppggggppppppppggggggppppppppggggggggTTTTRRRRRRRRTT",
        "~~~~~~~~T.ppggggppggggppggggggppggggppggggggppppppwwwwwwww..",
        "~~~~~~~~T.ppggggppggggppggggggppggggppggggggppppppWWWWWWWW..",
        "~~~~~~~~T.ppppppppggggppppppppppggggppggggggppTTTT......TTTT",
        "~~~~~~~~T.ppppppppggggppppppppppggggppggggggpp..........TTTT",
        "~~~~~~~~T.ggggggggggggggggggggppggggppggggggpp..........TTTT",
        "~~~~~~~~T.ggggggggggggggggggggppggggppggggggpp..........TTTT",
        "TTTTTTTTT.ppggggggggggggggggggppppppppggggggpp..........TTTT",
        "TTTTTTTTT.ppggggggggggggggggggppppppppggggggpp..........TTTT",
        "TTTTTTTTTTppppppppppppppppppppppggggpppppppppp..........TTTT",
        "TTTTTTTTTTppppppppppppppppppppppggggpppppppppp..........TTTT"
      ],
      "warps": [
        {
          "x": 4,
          "y": 5,
          "to": "digletts_cave_r11",
          "toX": 3,
          "toY": 5,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 6,
          "to": "vermilion_city",
          "toX": 38,
          "toY": 14,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 7,
          "to": "vermilion_city",
          "toX": 38,
          "toY": 15,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 5,
          "text": [
            "DIGLETT's CAVE"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r11_g1",
          "style": "gentleman",
          "x": 10,
          "y": 14,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r11_g1",
            "name": "GAMBLER",
            "portrait": "gentleman",
            "prize": 1260,
            "party": [
              [
                18,
                "poliwag"
              ],
              [
                18,
                "horsea"
              ]
            ],
            "preText": [
              "Win, lose or draw!"
            ],
            "loseText": "Atcha! Didn't go my way!",
            "postText": [
              "POKéMON is life! And to live is to gamble!"
            ]
          }
        },
        {
          "id": "r11_g2",
          "style": "gentleman",
          "x": 26,
          "y": 9,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r11_g2",
            "name": "GAMBLER",
            "portrait": "gentleman",
            "prize": 1260,
            "party": [
              [
                18,
                "bellsprout"
              ],
              [
                18,
                "oddish"
              ]
            ],
            "preText": [
              "Competition! I can't get enough!"
            ],
            "loseText": "I had a chance!",
            "postText": [
              "You can't be a coward in the world of POKéMON!"
            ]
          }
        },
        {
          "id": "r11_y1",
          "style": "youngster",
          "x": 13,
          "y": 5,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r11_y1",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 315,
            "party": [
              [
                21,
                "ekans"
              ]
            ],
            "preText": [
              "Go, but don't cheat!"
            ],
            "loseText": "Huh? That's not right!",
            "postText": [
              "I did my best! I have no regrets!"
            ]
          }
        },
        {
          "id": "r11_e1",
          "style": "scientist",
          "x": 36,
          "y": 11,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r11_e1",
            "name": "ENGINEER",
            "portrait": "jrtrainer",
            "prize": 1050,
            "party": [
              [
                21,
                "magnemite"
              ]
            ],
            "preText": [
              "Careful! I'm laying down some cables!"
            ],
            "loseText": "That was electric!",
            "postText": [
              "Spread the word to save energy!"
            ]
          }
        },
        {
          "id": "r11_y2",
          "style": "youngster",
          "x": 22,
          "y": 4,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "r11_y2",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 285,
            "party": [
              [
                19,
                "sandshrew"
              ],
              [
                19,
                "zubat"
              ]
            ],
            "preText": [
              "I became a trainer just now! But, I think I can win!"
            ],
            "loseText": "My POKéMON couldn't!",
            "postText": [
              "What do you want? Leave me alone!"
            ]
          }
        },
        {
          "id": "r11_g3",
          "style": "gentleman",
          "x": 45,
          "y": 7,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r11_g3",
            "name": "GAMBLER",
            "portrait": "gentleman",
            "prize": 1260,
            "party": [
              [
                18,
                "voltorb"
              ],
              [
                18,
                "magnemite"
              ]
            ],
            "preText": [
              "Fwahaha! I have never lost!"
            ],
            "loseText": "My first loss!",
            "postText": [
              "Luck of the draw! Just luck!"
            ]
          }
        },
        {
          "id": "r11_g4",
          "style": "gentleman",
          "x": 33,
          "y": 3,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "r11_g4",
            "name": "GAMBLER",
            "portrait": "gentleman",
            "prize": 1260,
            "party": [
              [
                18,
                "growlithe"
              ],
              [
                18,
                "vulpix"
              ]
            ],
            "preText": [
              "I have never won before..."
            ],
            "loseText": "I saw this coming...",
            "postText": [
              "It's just luck. Luck of the draw."
            ]
          }
        },
        {
          "id": "r11_y3",
          "style": "youngster",
          "x": 43,
          "y": 5,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "r11_y3",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 255,
            "party": [
              [
                17,
                "rattata"
              ],
              [
                17,
                "rattata"
              ],
              [
                17,
                "raticate"
              ]
            ],
            "preText": [
              "I'm the best in my class!"
            ],
            "loseText": "Darn! I need to make my POKéMON stronger!",
            "postText": [
              "There's a fat POKéMON that comes down from the mountains."
            ]
          }
        },
        {
          "id": "r11_e2",
          "style": "scientist",
          "x": 45,
          "y": 16,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r11_e2",
            "name": "ENGINEER",
            "portrait": "jrtrainer",
            "prize": 900,
            "party": [
              [
                18,
                "magnemite"
              ],
              [
                18,
                "magnemite"
              ],
              [
                18,
                "magneton"
              ]
            ],
            "preText": [
              "Watch out for live wires!"
            ],
            "loseText": "Whoa! You spark plug!",
            "postText": [
              "Well, better get back to work."
            ]
          }
        },
        {
          "id": "r11_y4",
          "style": "youngster",
          "x": 22,
          "y": 12,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "r11_y4",
            "name": "YOUNGSTER",
            "portrait": "jrtrainer",
            "prize": 270,
            "party": [
              [
                18,
                "nidoranm"
              ],
              [
                18,
                "nidorino"
              ]
            ],
            "preText": [
              "My POKéMON should be ready by now!"
            ],
            "loseText": "Too much, too young!",
            "postText": [
              "I better go find stronger ones!"
            ]
          }
        }
      ]
    },
    "daycare": {
      "name": "POKéMON DAYCARE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#,,,,,,#",
        "#,,tt,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "route_5",
          "toX": 10,
          "toY": 22,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_5",
          "toX": 10,
          "toY": 22,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "daycare_man",
          "style": "oldman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "daycare_man"
        }
      ]
    },
    "vermilion_old_rod_house": {
      "name": "FISHING GURU's HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#__tt__#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "vermilion_city",
          "toX": 7,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "vermilion_city",
          "toX": 7,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "old_rod_guru",
          "style": "oldman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "old_rod_guru"
        }
      ]
    },
    "vermilion_trade_house": {
      "name": "VERMILION TRADE HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#__tt__#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "vermilion_city",
          "toX": 15,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "vermilion_city",
          "toX": 15,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dux_trader",
          "style": "girl",
          "x": 4,
          "y": 2,
          "dir": "down",
          "onInteract": "dux_trader"
        }
      ]
    },
    "cerulean_trade_house": {
      "name": "CERULEAN TRADE HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#__tt__#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "cerulean_city",
          "toX": 13,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "cerulean_city",
          "toX": 13,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "cer_trader",
          "style": "oldman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "cer_trader"
        },
        {
          "id": "cer_trade_wife",
          "style": "girl",
          "x": 5,
          "y": 4,
          "dir": "left",
          "text": [
            "My husband likes trading POKéMON!"
          ]
        }
      ]
    },
    "route_2_gate": {
      "name": "ROUTE 2 GATE (OAK's AIDE)",
      "music": "town",
      "indoor": true,
      "grid": [
        "###mm###",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "###mm###"
      ],
      "warps": [
        {
          "x": 3,
          "y": 0,
          "to": "route_2",
          "toX": 15,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "route_2",
          "toX": 15,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 5,
          "to": "route_2",
          "toX": 15,
          "toY": 35,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "route_2",
          "toX": 15,
          "toY": 35,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "flash_aide",
          "style": "aide",
          "x": 1,
          "y": 3,
          "dir": "right",
          "onInteract": "flash_aide"
        }
      ]
    },
    "route_9": {
      "name": "ROUTE 9",
      "music": "route",
      "indoor": false,
      "grid": [
        "=OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLWOOOLLLLLLLLLLLLLLWOOOOOOO",
        "+*+*.Tgggggggggg..........WOOOgggg=OOO..............=OOOOOOO",
        "*+*+.Tgggggggggg..........=OOOgggg=OOO..............=OOOOOOO",
        "+*+*.TggggggggggWOOO......=OOO....=OOO........WOOO..=OOOOOOO",
        "*+*+.Tgggggggggg=OOOLLLLL*=OOOL*LLLLLLL*LLLLLL=OOOLL=OOOOOOO",
        "p....T..........=OOOpppppp=OOOpppppppppppppppp=OOOpp=OOOOOOp",
        "pTTTTTLLLLLLLLT.=OOOppppp!LLLLppppppppppppppppLLLLppLLLLLLLp",
        "p....JppppppppWOOOOOpppppp....WOOOppWOOOppWOOOpppppppppppppp",
        "p...T.pppppppp=OOOOOLLLLLLLLL*=OOOpp=OOOpp=OOOpppppppppppppp",
        "TTTTTTWOOOpppp=OOOOOpppppppp..=OOO..=OOO..=OOOppWOOOppWOOOOO",
        ".....T=OOOLLLLLLLLLLpppppppp..LLLLLLLLLLL*=OOOLL=OOOLL=OOOOO",
        "+*+*.T=OOO..........ppppWOOO..............=OOOpp=OOOpp=OOOOO",
        "*+*+.T=OOOLLLLLLLLL*LLLL=OOOL*LLLLLLLLLLLLLLLLLLLLLLLL=OOOOO",
        "+*+*.T=OOOpppppppppppppp=OOO..........................=OOOOO",
        "*+*+.T=OOOpppppppppppppp=OOO..........................=OOOOO",
        "+*+*.T=OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "*+*+.T=OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO"
      ],
      "warps": [
        {
          "x": 0,
          "y": 6,
          "to": "cerulean_city",
          "toX": 38,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 7,
          "to": "cerulean_city",
          "toX": 38,
          "toY": 17,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 8,
          "to": "cerulean_city",
          "toX": 38,
          "toY": 17,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "cerulean_city",
          "toX": 39,
          "toY": 19,
          "dir": "left"
        },
        {
          "x": 59,
          "y": 6,
          "to": "route_10",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 7,
          "to": "route_10",
          "toX": 1,
          "toY": 7,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 8,
          "to": "route_10",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 9,
          "to": "route_10",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        }
      ],
      "signs": [
        {
          "x": 25,
          "y": 7,
          "text": [
            "ROUTE 9 — CERULEAN CITY - ROCK TUNNEL"
          ]
        }
      ],
      "items": [
        {
          "id": "r9_superpot",
          "x": 10,
          "y": 15,
          "item": "superpotion",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "r9_jrf1",
          "style": "lass",
          "x": 13,
          "y": 10,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r9_jrf1",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 360,
            "party": [
              [
                18,
                "oddish"
              ],
              [
                18,
                "bellsprout"
              ],
              [
                18,
                "oddish"
              ],
              [
                18,
                "bellsprout"
              ]
            ],
            "preText": [
              "You have POKéMON with you! You're mine!"
            ],
            "loseText": "You deceived me!",
            "postText": [
              "You need light to get through that dark tunnel ahead."
            ]
          }
        },
        {
          "id": "r9_jrm1",
          "style": "jrtrainer",
          "x": 24,
          "y": 7,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r9_jrm1",
            "name": "JR.TRAINER ♂",
            "portrait": "jrtrainer",
            "prize": 420,
            "party": [
              [
                21,
                "growlithe"
              ],
              [
                21,
                "charmander"
              ]
            ],
            "preText": [
              "Who's that walking with those good-looking POKéMON?"
            ],
            "loseText": "Out like a light!",
            "postText": [
              "Keep walking!"
            ]
          }
        },
        {
          "id": "r9_hiker1",
          "style": "hiker",
          "x": 40,
          "y": 8,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r9_hiker1",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 700,
            "party": [
              [
                20,
                "machop"
              ],
              [
                20,
                "onix"
              ]
            ],
            "preText": [
              "Bwahaha! Great! I was bored, eh!"
            ],
            "loseText": "Keep it coming, eh!",
            "postText": [
              "Bwahaha! Us hearty guys always laugh!"
            ]
          }
        },
        {
          "id": "r9_bug1",
          "style": "bug",
          "x": 50,
          "y": 8,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r9_bug1",
            "name": "BUG CATCHER",
            "portrait": "bug",
            "prize": 200,
            "party": [
              [
                20,
                "caterpie"
              ],
              [
                20,
                "weedle"
              ],
              [
                20,
                "venonat"
              ]
            ],
            "preText": [
              "Go, my super bug POKéMON!"
            ],
            "loseText": "My bugs...",
            "postText": [
              "If you don't like bug POKéMON, you bug me!"
            ]
          }
        }
      ]
    },
    "route_10": {
      "name": "ROUTE 10",
      "music": "route",
      "indoor": false,
      "grid": [
        "OOOOOOOOOOOOOOOOOOOO",
        "LLLLLLLLLLLLLLLLLLWO",
        "~~~~~~~~~~~~~~~~~~=O",
        "~~~~~~~~~~~~~~~~~~=O",
        "pppppppppppppppp~~=O",
        "TTppTTTTTTTTTTTT~~=O",
        "pp..gggggggggg.T~~=O",
        "pp..gggggggggg.T~~=O",
        "pp..gggggggggg.T~~=O",
        "pp..gggggggggg.T~~=O",
        "OO.............T~~=O",
        "OOLLLLLLLLLLL*TT~~=O",
        "OO.............T~~=O",
        "OO.............T~~=O",
        "OOOOOOOOOO.....T~~=O",
        "OOOOOOOOOO.....T~~=O",
        "OOOOOOOOOO&&&&.T~~=O",
        "OOLLLLLLDL&&&&.T~~=O",
        "OOpppppp.Jwwww.T~~=O",
        "OOpp===!T.WCcW.T~~=O",
        "OO.......JssDs.T~~=O",
        "OO......T.ssps.T~~=O",
        "OOssssss.J.....T~~=O",
        "OOssssssT......T~~=O",
        "OOssssss.J.....T~~=O",
        "OOssssssT......T~~=O",
        "OOssssss.......T~~=O",
        "OOssssss.......T~~=O",
        "OO.............T~~=O",
        "OO............TT~~=O",
        "OOOOOOOOOOOOOOpp~~=O",
        "OOOOOOOOOOOOOOpp~~=O",
        "OOOOOOOOOOOOOOpp~~=O",
        "OOLLLLLLLLWOOOpp~~=O",
        "OO((((((((=OOOpp~~=O",
        "OO((((((((=OOOpp~~=O",
        "OOwwwwwwww=OOOpp~~=O",
        "OOwwwwwwww=OOOpp~~=O",
        "OOwwwwwwww=OOOpp~~=O",
        "OOWWWWDWWW=OOOpp~~=O",
        "OOpppppppp=OOOpp~~=O",
        "OOppp!pppp=OOOpp~~=O",
        "OOpppppppp=OOOpp~~=O",
        "OOppppppppLLLLpp~~=O",
        "OOpppppppppppppp~~=O",
        "OOpppppppppppppp~~=O",
        "OO~~~~~~~~~~~~~~~~=O",
        "OO~~~~~~~~~~~~~~~~=O",
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOOOOOOO",
        "OOOOOOOOOOOOOOLLLLWO",
        "OOOOOOOOOOOOOO....=O",
        "OOLLLLLLDLLLLL..T.=O",
        "OOpppppppppppp....=O",
        "OOppppppp!pppp....=O",
        "OOppppppppWOOO....=O",
        "OOpppppppp=OOOL*LL=O",
        "OOppWOOOOOOOOO....=O",
        "OOLL=OOOOOOOOO....=O",
        "OOpp=OOOOOOOOO....=O",
        "OOppLLLLLLLLLLLLL*=O",
        "OO..............pp=O",
        "OO..............pp=O",
        "OOOOOOOOOO........=O",
        "OOOOOOOOOO........=O",
        "OOOOOOOOOO..&&&&&&=O",
        "OOOOOOLLLLL*&&&&&&=O",
        "OOOOOOpppppp&&&&&&=O",
        "OOOOOOppppppWwwwwW=O",
        "OOOOOOppppWOwwwwwwOO",
        "OOOOOOppppppwwwwwwOO"
      ],
      "warps": [
        {
          "x": 0,
          "y": 6,
          "to": "route_9",
          "toX": 58,
          "toY": 7,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 7,
          "to": "route_9",
          "toX": 58,
          "toY": 7,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 8,
          "to": "route_9",
          "toX": 58,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "route_9",
          "toX": 58,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 11,
          "y": 19,
          "to": "rock_tunnel_pokecenter",
          "toX": 6,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 17,
          "to": "rock_tunnel_1f",
          "toX": 15,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 53,
          "to": "rock_tunnel_1f",
          "toX": 15,
          "toY": 33,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 71,
          "to": "lavender_town",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 71,
          "to": "lavender_town",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 71,
          "to": "lavender_town",
          "toX": 10,
          "toY": 0,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 71,
          "to": "lavender_town",
          "toX": 11,
          "toY": 0,
          "dir": "down"
        },
        {
          "x": 12,
          "y": 20,
          "to": "power_plant",
          "toX": 2,
          "toY": 12,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 7,
          "y": 19,
          "text": [
            "ROCK TUNNEL — Pitch-black inside! Use HM05 FLASH!"
          ]
        },
        {
          "x": 9,
          "y": 55,
          "text": [
            "ROCK TUNNEL SOUTH EXIT — LAVENDER TOWN ahead"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r10_pm1",
          "style": "scientist",
          "x": 10,
          "y": 44,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "r10_pm1",
            "name": "POKéMANIAC",
            "portrait": "jrtrainer",
            "prize": 1500,
            "party": [
              [
                30,
                "rhyhorn"
              ],
              [
                30,
                "lickitung"
              ]
            ],
            "preText": [
              "Wow, are you a POKéMANIAC too? Want to see my collection?"
            ],
            "loseText": "Humph. I'm not angry!",
            "postText": [
              "I have more rare POKéMON at home!"
            ]
          }
        },
        {
          "id": "r10_hiker1",
          "style": "hiker",
          "x": 3,
          "y": 57,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "r10_hiker1",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 735,
            "party": [
              [
                21,
                "geodude"
              ],
              [
                21,
                "onix"
              ]
            ],
            "preText": [
              "Ha-hahah-ah-ha!"
            ],
            "loseText": "Ha-haha! Not laughing!",
            "postText": [
              "Haha-ha-ha!"
            ]
          }
        },
        {
          "id": "r10_jrf1",
          "style": "lass",
          "x": 7,
          "y": 54,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r10_jrf1",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 420,
            "party": [
              [
                21,
                "pikachu"
              ],
              [
                21,
                "clefairy"
              ]
            ],
            "preText": [
              "I'm feeling a bit faint from this tough hike."
            ],
            "loseText": "I'm not up to it!",
            "postText": [
              "The POKéMON here are so chunky!"
            ]
          }
        }
      ]
    },
    "rock_tunnel_pokecenter": {
      "name": "ROCK TUNNEL POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "route_10",
          "toX": 11,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "route_10",
          "toX": 11,
          "toY": 20,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "rt_nurse",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        },
        {
          "id": "rt_guide",
          "style": "gentleman",
          "x": 9,
          "y": 5,
          "dir": "left",
          "text": [
            "The cave ahead is pitch-black! Get HM05 FLASH from PROF. OAK's AIDE on ROUTE 2!"
          ]
        }
      ]
    },
    "rock_tunnel_1f": {
      "name": "ROCK TUNNEL 1F",
      "music": "forest",
      "cave": true,
      "dark": true,
      "indoor": false,
      "grid": [
        "XxxXXxxxXxxxxXXxxxXxxxxxxxxXXxxxxXXxXxXx",
        "XxxXXXXXXxxxxXXXXXXxxxxxxxxXXxxxxXXXXXXX",
        "XxxXxxxxXxxxxXxxxxXxxxxxxxxXXxxxxXxxxxXx",
        "XxxXxlxxXxxxxXxIxxXXXXXXXXXXXXXXXXxxxlXX",
        "XxxXxxxxXxxxxXxxxxxxxxxxxxxxxxxxXxxxxxXx",
        "XXXXxxxxXXXXXXxxxxxxxxxxxxxxxxxxXXxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxXxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxXXxxxxXX",
        "XxxxxxxxxxxxXxXxxxXxxxxxXxXxxxXxxxxxxxXx",
        "XXxxxxxxxxxxXXXXXXXXxxxxXXXXXXXXXXxxxxXx",
        "XxxxxxXxxxxxXxxxxxXxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxXxxxxxXxxxxlXxxxxxxxxxxxxxxxxxxxXX",
        "XxxxxxXxxxxxXxxxxxXxxxxxxxxxxxxxxxxxxxXx",
        "XXxxxxXXxxxxXXxxxxXXxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxXxxxxxxxxxxxXxXxxxXxxxXxxxXxxxXxXx",
        "XxxxxxXxxxxxxxxxxxXXXXXXXXXXXXXXXXXXXXXX",
        "XxxxxxXxxxxxxxxxxxxxxxXxxxxxxxXxxxxxxxXx",
        "XXxxxxXXxxxxxxxxxxxxxxXxxxxxxxXxxxxxxlXx",
        "XxxxxxxxxxxxxxxxxxxxxxXxxxxxxxXxxxxxxxXx",
        "XxxxxxxxxxxxxxxxxxxxxxXXxxxxxxXXxxxxxxXX",
        "XxxxxxxxxxxxxxxxxxxxxxXxxxxxxxXxxxxxxxXx",
        "XXxxxxxxxxxxxxxxxxxxxxXxxxxxxxXxxxxxxxXx",
        "XxXxxxXxxxXxxxXxxxXxxxXxxxxxxxXxxxxxxxXx",
        "XxXXXXXXXXXXXXXXXXXXXXXXxxxxxxXXxxxxxxXX",
        "XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxxxxXx",
        "XXxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxxxxXx",
        "XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXxxxxxxxXx",
        "XXxxxxxxxxxxxxxxxxxxxxxxxxxxxxXXxxxxxxXX",
        "XxxxxxxxxXxxxxxxxxxxXxxxxXxxxxxxxxxxxxXx",
        "XxxxxxxxxXxXxxxxxxxxXxxxxXxxxxxxxxxxxxXx",
        "XxxxxxxxxXxxxxxxxxxxXxxxxXxxxxxxxxxxxxXx",
        "XxxxxxxxxXxxxxxxxxxxXxxxxXxxxxxxxxxxxxXX",
        "XxxxxxxxxXxxxxxxxxxxXxxxxXXxxxxxxxxxxxxX",
        "XxxxxxxxxXxxxxxIxxxxXxxxxXXxxxxxxxxxxxxX",
        "XxxxxxxxxXXXXXXXXXXXXxxxxXXxxxxxxxxxxxxX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 15,
          "y": 3,
          "to": "route_10",
          "toX": 8,
          "toY": 18,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 33,
          "to": "route_10",
          "toX": 8,
          "toY": 54,
          "dir": "down"
        },
        {
          "x": 37,
          "y": 3,
          "to": "rock_tunnel_b1f",
          "toX": 33,
          "toY": 25,
          "dir": "left"
        },
        {
          "x": 5,
          "y": 3,
          "to": "rock_tunnel_b1f",
          "toX": 27,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 11,
          "to": "rock_tunnel_b1f",
          "toX": 23,
          "toY": 11,
          "dir": "down"
        },
        {
          "x": 37,
          "y": 17,
          "to": "rock_tunnel_b1f",
          "toX": 3,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "rt1_h1",
          "style": "hiker",
          "x": 7,
          "y": 5,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rt1_h1",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 875,
            "party": [
              [
                25,
                "geodude"
              ],
              [
                25,
                "geodude"
              ],
              [
                25,
                "graveler"
              ]
            ],
            "preText": [
              "This tunnel goes a long way, kid!"
            ],
            "loseText": "Doh! You win!",
            "postText": [
              "Watch for ONIX! It can put the squeeze on you!"
            ]
          }
        },
        {
          "id": "rt1_pm1",
          "style": "scientist",
          "x": 23,
          "y": 8,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "rt1_pm1",
            "name": "POKéMANIAC",
            "portrait": "jrtrainer",
            "prize": 1150,
            "party": [
              [
                23,
                "cubone"
              ],
              [
                23,
                "slowpoke"
              ]
            ],
            "preText": [
              "Draw! Wait, I meant battle!"
            ],
            "loseText": "Shucks! You got me!",
            "postText": [
              "I'm looking for a POKéMON that knows FLASH."
            ]
          }
        },
        {
          "id": "rt1_jrf1",
          "style": "lass",
          "x": 32,
          "y": 24,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "rt1_jrf1",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 440,
            "party": [
              [
                22,
                "bellsprout"
              ],
              [
                22,
                "clefairy"
              ]
            ],
            "preText": [
              "Eek! Don't try anything funny in the dark!"
            ],
            "loseText": "It was too dark!",
            "postText": [
              "I saw a MACHOP in this tunnel!"
            ]
          }
        }
      ]
    },
    "rock_tunnel_b1f": {
      "name": "ROCK TUNNEL B1F",
      "music": "forest",
      "cave": true,
      "dark": true,
      "indoor": false,
      "grid": [
        "XxXxXxxxXxxxXxxxXxxxXxxxXxxxXxxxXxxxXxxx",
        "XxXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XxxxxxXxxxxxXxxxxxxxxxxxXxxxxxxxxxxxxxXx",
        "XXxIxxXxxxxxXxxxxxxxxxxxXxxIxxxxxxxxxxXX",
        "XxxxxxXxxxxxXxxxxxxxxxxxXxxxxxxxxxxxxxXx",
        "XxxxxxXXxxxxXXxxxxxxxxxxXXxxxxxxxxxxxxXx",
        "XxxxxxXxxxxxXxxxxxXxxxxxXxxxxxXxXxxxxxXx",
        "XXxxxxXxxxxxXxxxxxXxxxxxXxxxxxXxXxxxxxXX",
        "XxxxxxXxxxxxXxxxxxXxXxXxXxxxxxXxXxxxxxXx",
        "XxxxxxXXxxxxXXxxxxXXXXXXXXxxxxXXXXxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxXxxxxxxxxxxxxxXx",
        "XXxxxxxxxxxxXxxxxxxxxxxIXxxxxxxxxxxxxxXX",
        "XxxxxxxxxxxxXxxxxxxxxxxxXxxxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXXxxxxxxxxxxXXxxxxxxxxxxxxXx",
        "XxxxxxXxxxxxxxxxxxXxXxxxXxxxXxxxxxxxxxXx",
        "XXxxxxXxxxxxxxxxxxXxXXXXXXXXXXXXxxxxxxXX",
        "XxxxxxXxxxxxxxxxxxXxxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxXXxxxxxxxxxxXXxxxxxxxxxxxxxxxxxxXx",
        "XxxxxxXxxxxxXxxxxxXxxxxxxxxxxxxxxxxxxxXx",
        "XXxxxxXxxxxxXXxxxxXxxxxxxxxxxxxxxxxxxxXX",
        "XxxxxxXxxxxxXxxxxxXxxxxxxxXxxxXxxxXxxxXx",
        "XxxxxxXXxxxxXXxxxxXXxxxxxxXXXXXXXXXXXXXx",
        "XxXxXxXxxxxxXxxxXxxxxxxxxxXxxxxxxxxxxxXx",
        "XXXXXXXXxxxxXXXXXXXXxxxxxxXxxxxxxxxxxxXX",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxXxxxxxxxxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxXXxxxxxIxxxxXx",
        "XxxxxxxxxxxxXxxxxxxxxxxxxxXxxxxxxxxxxxXx",
        "XXxxxxxxxxxxXXxxxxxxxxxxxxXxxxxxxxxxxxXX",
        "XxXxxxXxxxXxxxxxxxXxxxXxxxXxxxxxxxxxxxXx",
        "XxXXXXXXXXXXXXxxxxXXXXXXXXXXxxxxxxxxxxXx",
        "XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXX",
        "XxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxXx",
        "XxxxXxxxXxxxXxxxXxxxXxxxXxxxXxxxXxxxXxXx",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 33,
          "y": 25,
          "to": "rock_tunnel_1f",
          "toX": 36,
          "toY": 3,
          "dir": "left"
        },
        {
          "x": 27,
          "y": 3,
          "to": "rock_tunnel_1f",
          "toX": 5,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 11,
          "to": "rock_tunnel_1f",
          "toX": 17,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 3,
          "to": "rock_tunnel_1f",
          "toX": 36,
          "toY": 17,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "rtb_jrf1",
          "style": "lass",
          "x": 11,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rtb_jrf1",
            "name": "JR.TRAINER ♀",
            "portrait": "girl",
            "prize": 400,
            "party": [
              [
                20,
                "pidgey"
              ],
              [
                20,
                "rattata"
              ],
              [
                20,
                "rattata"
              ],
              [
                20,
                "bellsprout"
              ]
            ],
            "preText": [
              "Hikers leave twigs as trail markers."
            ],
            "loseText": "Ohhh! I did my best!",
            "postText": [
              "I want to go home!"
            ]
          }
        },
        {
          "id": "rtb_h1",
          "style": "hiker",
          "x": 6,
          "y": 10,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rtb_h1",
            "name": "HIKER",
            "portrait": "brock",
            "prize": 700,
            "party": [
              [
                20,
                "geodude"
              ],
              [
                20,
                "machop"
              ],
              [
                20,
                "geodude"
              ]
            ],
            "preText": [
              "Hahaha! Can you beat my power?"
            ],
            "loseText": "Oops! Out-muscled!",
            "postText": [
              "I go for power because I hate thinking!"
            ]
          }
        },
        {
          "id": "rtb_pm1",
          "style": "scientist",
          "x": 26,
          "y": 30,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rtb_pm1",
            "name": "POKéMANIAC",
            "portrait": "jrtrainer",
            "prize": 1000,
            "party": [
              [
                20,
                "charmander"
              ],
              [
                20,
                "cubone"
              ]
            ],
            "preText": [
              "You have a POKéDEX? I want one too!"
            ],
            "loseText": "Shoot! I'm so jealous!",
            "postText": [
              "When you finish your POKéDEX, can I have it?"
            ]
          }
        }
      ]
    },
    "lavender_town": {
      "name": "LAVENDER TOWN",
      "music": "town",
      "indoor": false,
      "grid": [
        "OOOOOOpppppp((((((OO",
        "LLLLLLpppp=OwwwwwwOO",
        "ppRRRRpppp=OwwwwwwOO",
        "ppRRRRppp!=OWWWWWWOO",
        "ppwwwwpppp=OOOOOOOOO",
        "ppWCcWppppLLLLDLLLWO",
        "pppppppppppppppppp=O",
        "ppppppppppppppppp!=O",
        "ppppppMMMMpppppppp=O",
        "ppppp!WDWWp!pppppp=O",
        "ppppppppppppppBBBB=O",
        "ppppppppppppppBBBB=O",
        "ppMMMMMMMMppppwwww=O",
        "ppWDWWWDWWppppWKkW=O",
        "pppppppppppppppppp=O",
        "pppppppppppppppppp=O",
        "OOOOOOOOppWOOOOOOOOO",
        "OOOOOOOOpp=OOOOOOOOO"
      ],
      "warps": [
        {
          "x": 8,
          "y": 0,
          "to": "route_10",
          "toX": 8,
          "toY": 70,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "route_10",
          "toX": 9,
          "toY": 70,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "route_10",
          "toX": 10,
          "toY": 71,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "route_10",
          "toX": 11,
          "toY": 71,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 5,
          "to": "lavender_pokecenter",
          "toX": 6,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 13,
          "to": "lavender_mart",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 14,
          "y": 5,
          "to": "pokemon_tower_1f",
          "toX": 9,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 9,
          "to": "mr_fujis_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 13,
          "to": "name_rater",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 8,
          "to": "route_8",
          "toX": 58,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "route_8",
          "toX": 58,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 8,
          "y": 17,
          "to": "route_12",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 17,
          "to": "route_12",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 11,
          "y": 9,
          "text": [
            "LAVENDER TOWN — The Noble Purple Town"
          ]
        },
        {
          "x": 17,
          "y": 7,
          "text": [
            "POKéMON TOWER — May the Souls of POKéMON Rest Easy"
          ]
        },
        {
          "x": 5,
          "y": 13,
          "text": [
            "NAME RATER's HOUSE — Rate & Rename your POKéMON!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "lav_girl",
          "style": "girl",
          "x": 15,
          "y": 9,
          "dir": "down",
          "text": [
            "Do you believe in GHOSTs? ...There are white hands on your shoulder... No, just kidding!"
          ]
        },
        {
          "id": "lav_man",
          "style": "oldman",
          "x": 9,
          "y": 10,
          "dir": "right",
          "text": [
            "This town is known as the grave site of POKéMON. Memorial services are held in POKéMON TOWER."
          ]
        }
      ]
    },
    "lavender_pokecenter": {
      "name": "LAVENDER POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "lavender_town",
          "toX": 3,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "lavender_town",
          "toX": 3,
          "toY": 6,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "lav_nurse",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        }
      ]
    },
    "lavender_mart": {
      "name": "LAVENDER POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#vv,,,,#",
        "#,v,,,,#",
        "#,v,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "lavender_town",
          "toX": 15,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "lavender_town",
          "toX": 15,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "lav_clerk",
          "style": "clerk",
          "x": 1,
          "y": 3,
          "dir": "right",
          "onInteract": "lavender_mart"
        }
      ]
    },
    "name_rater": {
      "name": "NAME RATER's HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#__tt__#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "lavender_town",
          "toX": 7,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "lavender_town",
          "toX": 7,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "name_rater_npc",
          "style": "gentleman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "name_rater"
        }
      ]
    },
    "mr_fujis_house": {
      "name": "MR. FUJI's HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#__tt__#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "lavender_town",
          "toX": 7,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "lavender_town",
          "toX": 7,
          "toY": 10,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "fuji_home",
          "style": "fuji",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "mr_fuji_home",
          "showFlag": "rescuedFuji"
        },
        {
          "id": "fuji_girl",
          "style": "girl",
          "x": 5,
          "y": 4,
          "dir": "left",
          "text": [
            "That's odd, MR. FUJI isn't here. Where'd he go? Maybe POKéMON TOWER!"
          ]
        }
      ]
    },
    "pokemon_tower_1f": {
      "name": "POKéMON TOWER 1F",
      "music": "forest",
      "indoor": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,U%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,mm,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 9,
          "y": 16,
          "to": "lavender_town",
          "toX": 14,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 16,
          "to": "lavender_town",
          "toX": 14,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_2f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt1_chan",
          "style": "channeler",
          "x": 14,
          "y": 12,
          "dir": "left",
          "text": [
            "I am a CHANNELER! There are spirits up to mischief upstairs!"
          ]
        },
        {
          "id": "pt1_girl",
          "style": "girl",
          "x": 6,
          "y": 12,
          "dir": "right",
          "text": [
            "POKéMON TOWER was erected in the memory of POKéMON that had died."
          ]
        }
      ]
    },
    "pokemon_tower_2f": {
      "name": "POKéMON TOWER 2F",
      "music": "forest",
      "indoor": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,U,,,,,,,,,,,,,,d%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_1f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 3,
          "y": 9,
          "to": "pokemon_tower_3f",
          "toX": 4,
          "toY": 9,
          "dir": "right"
        }
      ],
      "triggers": [
        {
          "x": 14,
          "y": 8,
          "event": "tower_rival_trigger"
        },
        {
          "x": 14,
          "y": 9,
          "event": "tower_rival_trigger"
        },
        {
          "x": 14,
          "y": 10,
          "event": "tower_rival_trigger"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt2_rival",
          "style": "blue",
          "x": 14,
          "y": 7,
          "dir": "down",
          "onInteract": "tower_rival",
          "hideFlag": "towerRivalDone"
        }
      ]
    },
    "pokemon_tower_3f": {
      "name": "POKéMON TOWER 3F",
      "music": "forest",
      "indoor": true,
      "cave": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,d,,,,,,,,,,,,,,U%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 3,
          "y": 9,
          "to": "pokemon_tower_2f",
          "toX": 4,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_4f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt3_c1",
          "style": "channeler",
          "x": 12,
          "y": 6,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "pt3_c1",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 690,
            "party": [
              [
                23,
                "gastly"
              ]
            ],
            "preText": [
              "Urrg... Awaa... Huhu... graa..."
            ],
            "loseText": "Hwa! I'm saved!",
            "postText": [
              "The GHOSTs can be identified by the SILPH SCOPE!"
            ]
          }
        }
      ]
    },
    "pokemon_tower_4f": {
      "name": "POKéMON TOWER 4F",
      "music": "forest",
      "indoor": true,
      "cave": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,U,,,,,,,,,,,,,,d%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_3f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 3,
          "y": 9,
          "to": "pokemon_tower_5f",
          "toX": 4,
          "toY": 9,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt4_c1",
          "style": "channeler",
          "x": 9,
          "y": 10,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "pt4_c1",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 720,
            "party": [
              [
                24,
                "gastly"
              ],
              [
                24,
                "gastly"
              ]
            ],
            "preText": [
              "Be cursed with me! Kwaaah!"
            ],
            "loseText": "What!",
            "postText": [
              "We can't crack the identity of the GHOSTs."
            ]
          }
        }
      ]
    },
    "pokemon_tower_5f": {
      "name": "POKéMON TOWER 5F",
      "music": "forest",
      "indoor": true,
      "cave": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,$$,,,,@,,,%",
        "%,,d,,,,,$$,,,,,,,U%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 3,
          "y": 9,
          "to": "pokemon_tower_4f",
          "toX": 4,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_6f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        }
      ],
      "triggers": [
        {
          "x": 9,
          "y": 8,
          "event": "tower_heal_pad"
        },
        {
          "x": 10,
          "y": 8,
          "event": "tower_heal_pad"
        },
        {
          "x": 9,
          "y": 9,
          "event": "tower_heal_pad"
        },
        {
          "x": 10,
          "y": 9,
          "event": "tower_heal_pad"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt5_c1",
          "style": "channeler",
          "x": 12,
          "y": 8,
          "dir": "left",
          "text": [
            "Come, child! I sealed this space with white magic! You can rest here!"
          ]
        },
        {
          "id": "pt5_c2",
          "style": "channeler",
          "x": 15,
          "y": 10,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "pt5_c2",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 720,
            "party": [
              [
                24,
                "haunter"
              ]
            ],
            "preText": [
              "Give... me... your... soul..."
            ],
            "loseText": "Gasp!",
            "postText": [
              "I was under possession!"
            ]
          }
        }
      ]
    },
    "pokemon_tower_6f": {
      "name": "POKéMON TOWER 6F",
      "music": "forest",
      "indoor": true,
      "cave": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,d%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,U,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 18,
          "y": 9,
          "to": "pokemon_tower_5f",
          "toX": 17,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 9,
          "y": 16,
          "to": "pokemon_tower_7f",
          "toX": 9,
          "toY": 15,
          "dir": "up"
        }
      ],
      "triggers": [
        {
          "x": 9,
          "y": 15,
          "event": "tower_ghost_block"
        },
        {
          "x": 10,
          "y": 16,
          "event": "tower_ghost_block"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt6_ghost",
          "style": "ghost",
          "x": 9,
          "y": 15,
          "dir": "up",
          "onInteract": "tower_ghost",
          "hideFlag": "towerGhostCleared"
        }
      ]
    },
    "pokemon_tower_7f": {
      "name": "POKéMON TOWER 7F",
      "music": "forest",
      "indoor": true,
      "cave": true,
      "grid": [
        "%%%%%%%%%%%%%%%%%%%%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,@,,,,,,@,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,@,,,,,,,,,,@,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,,,,,,,,,,,%",
        "%,,,,,,,,d,,,,,,,,,%",
        "%%%%%%%%%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 9,
          "y": 16,
          "to": "pokemon_tower_6f",
          "toX": 9,
          "toY": 14,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "pt7_r1",
          "style": "rocket",
          "x": 9,
          "y": 11,
          "dir": "down",
          "sight": 3,
          "hideFlag": "rescuedFuji",
          "trainer": {
            "id": "pt7_r1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 750,
            "party": [
              [
                25,
                "zubat"
              ],
              [
                25,
                "zubat"
              ],
              [
                25,
                "golbat"
              ]
            ],
            "preText": [
              "What do you want? Why are you here?"
            ],
            "loseText": "I give up!",
            "postText": [
              "I'm not going to forget this!"
            ]
          }
        },
        {
          "id": "pt7_r2",
          "style": "rocket",
          "x": 10,
          "y": 8,
          "dir": "down",
          "sight": 3,
          "hideFlag": "rescuedFuji",
          "trainer": {
            "id": "pt7_r2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 780,
            "party": [
              [
                26,
                "koffing"
              ],
              [
                26,
                "drowzee"
              ]
            ],
            "preText": [
              "This old guy came and complained about us harming useless POKéMON!"
            ],
            "loseText": "Please! No more!",
            "postText": [
              "POKéMON are only good for making money!"
            ]
          }
        },
        {
          "id": "pt7_fuji",
          "style": "fuji",
          "x": 9,
          "y": 3,
          "dir": "down",
          "onInteract": "mr_fuji_tower",
          "hideFlag": "rescuedFuji"
        }
      ]
    },
    "route_8": {
      "name": "ROUTE 8",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTT=OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO=OOO",
        "TTTT=OOOOOOOLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL=OOO",
        "TTTT=OOOOOOORRRRppppppT........................TTTTTTTTT=OOO",
        "TTTTLLLLLLLLWDWWp!LLLLT........................TTTTTTTTT=OOO",
        "TTTTT.pppppppppp.TppppT...pppppppppppppppppp...TTTTT+*+*=OOO",
        "TTTTT.pppppppppp.TppppT...pppppppppppppppppp...TTTT.*+*+=OOO",
        "TTTTT.pp+*+*+*pp.TppppT...pp..............pp...TTTT.....=OOO",
        "TTTTT.pp*+*+*+pp.TLLLLT...pp..TTTTTTTTTT..pp...TTTT.....LLLL",
        "ppRRRRRRTTTT+*pp.TppppT...pp.T+*gggggg+*T.pp...TTTT...pppppp",
        "pDRRRRRR....*+pp.TppppT...pp.T*+gggggg*+T.pp...TTTT...pp===p",
        "ppwwwwwwpppppppp.Tpppp....pp.T+*gggggg+*.Jpp...TTTT...ppWOOO",
        "==WWWWWW==pppppp.TTTTT....pp.T*+gggggg*+T.pp...TTTT...pp=OOO",
        "TTTTT.........pp..........pp.J+*gggggg+*T.pp..........pp=OOO",
        "TTTTT.........pp..........ppT.*+gggggg*+T.pp..........pp=OOO",
        "TTTTT.........pppppppppppppp.T+*+*+*+*+*T.pppppppppppppp=OOO",
        "TTTTT.........pppppppppppppp.T*+*+*+*+*+T.pppppppppppppp=OOO",
        "TTTTWOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
        "TTTT=OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO"
      ],
      "warps": [
        {
          "x": 59,
          "y": 8,
          "to": "lavender_town",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 9,
          "to": "lavender_town",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 13,
          "y": 3,
          "to": "underground_path_r8",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 1,
          "y": 9,
          "to": "route_8_gate",
          "toX": 6,
          "toY": 3,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 17,
          "y": 3,
          "text": [
            "UNDERGROUND PATH: CELADON CITY - LAVENDER TOWN"
          ]
        }
      ],
      "npcs": [
        {
          "id": "r8_lass1",
          "style": "lass",
          "x": 8,
          "y": 5,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "r8_lass1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 330,
            "party": [
              [
                22,
                "nidoranf"
              ],
              [
                22,
                "nidorina"
              ]
            ],
            "preText": [
              "You're good at POKéMON, aren't you?"
            ],
            "loseText": "Ouch!",
            "postText": [
              "I'm better at school than this!"
            ]
          }
        },
        {
          "id": "r8_gam1",
          "style": "gentleman",
          "x": 13,
          "y": 9,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "r8_gam1",
            "name": "GAMBLER",
            "portrait": "gentleman",
            "prize": 1540,
            "party": [
              [
                22,
                "growlithe"
              ],
              [
                22,
                "vulpix"
              ]
            ],
            "preText": [
              "All right! Let's roll the dice!"
            ],
            "loseText": "Drat! Came up short!",
            "postText": [
              "Lady Luck's not with me today!"
            ]
          }
        },
        {
          "id": "r8_nerd1",
          "style": "scientist",
          "x": 42,
          "y": 6,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "r8_nerd1",
            "name": "SUPER NERD",
            "portrait": "jrtrainer",
            "prize": 550,
            "party": [
              [
                22,
                "grimer"
              ],
              [
                22,
                "muk"
              ],
              [
                22,
                "grimer"
              ]
            ],
            "preText": [
              "You need strategy to win at this!"
            ],
            "loseText": "It's not logical!",
            "postText": [
              "Go with GRIMER first... and... then..."
            ]
          }
        }
      ]
    },
    "route_8_gate": {
      "name": "SAFFRON GATE (EAST)",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "m,,,,,,m",
        "m,,,,,,m",
        "#,,,,,,#",
        "########"
      ],
      "warps": [
        {
          "x": 7,
          "y": 2,
          "to": "route_8",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 7,
          "y": 3,
          "to": "route_8",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 2,
          "to": "saffron_city",
          "toX": 38,
          "toY": 18,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 3,
          "to": "saffron_city",
          "toX": 38,
          "toY": 19,
          "dir": "left"
        }
      ],
      "triggers": [
        {
          "x": 3,
          "y": 2,
          "event": "saffron_guard_east"
        },
        {
          "x": 3,
          "y": 3,
          "event": "saffron_guard_east"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "r8_guard",
          "style": "guard",
          "x": 3,
          "y": 1,
          "dir": "down",
          "onInteract": "saffron_guard_npc"
        }
      ]
    },
    "underground_path_r8": {
      "name": "UNDERGROUND PATH (ROUTE 8)",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,,,d,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "route_8",
          "toX": 13,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_8",
          "toX": 13,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 2,
          "to": "underground_path_we",
          "toX": 45,
          "toY": 4,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": []
    },
    "underground_path_we": {
      "name": "UNDERGROUND PATH (W–E)",
      "music": "forest",
      "indoor": true,
      "grid": [
        "################################################",
        "################################################",
        "#NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN#",
        "#NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN#",
        "#NUNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNUN#",
        "#NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN#",
        "################################################",
        "################################################"
      ],
      "warps": [
        {
          "x": 45,
          "y": 4,
          "to": "underground_path_r8",
          "toX": 4,
          "toY": 2,
          "dir": "left"
        },
        {
          "x": 2,
          "y": 4,
          "to": "underground_path_r7",
          "toX": 4,
          "toY": 2,
          "dir": "left"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "ugwe_hyper",
          "x": 24,
          "y": 3,
          "item": "hyperpotion",
          "qty": 1
        }
      ],
      "npcs": []
    },
    "underground_path_r7": {
      "name": "UNDERGROUND PATH (ROUTE 7)",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,,,d,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "route_7",
          "toX": 5,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "route_7",
          "toX": 5,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 2,
          "to": "underground_path_we",
          "toX": 3,
          "toY": 4,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": []
    },
    "route_7": {
      "name": "ROUTE 7",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTTTTTTTTTTTTTTTTTT",
        "TTTTTTTTTTTTTTTTTTTT",
        "ppppppp^ggggggggp=pp",
        "ppppppp^ggggggggp=pp",
        "TTppppp^gggggg+*p=pp",
        "TTppppp^gggggg*+p=pp",
        "TTppppp^+*ppppppp=pp",
        "TTLL+LLL*+ppppppp=pp",
        "pTppppppppp=&&&&&&pp",
        "pTppppppppp=&&&&&&Dp",
        "TTpp&&&&ppppwwwwwwpp",
        "TTLL&&&&+LLLWWWWWW==",
        "TTppwwwwppppppppp=pp",
        "TTp!WDWWppppppppp=pp",
        "TTppppppppppppppp=pp",
        "TTppppppppppppppp=pp",
        "TTTTTTTTTTTTTTTTTTTT",
        "TTTTTTTTTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 5,
          "y": 13,
          "to": "underground_path_r7",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 9,
          "to": "route_7_gate",
          "toX": 1,
          "toY": 3,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 8,
          "to": "celadon_city",
          "toX": 48,
          "toY": 18,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "celadon_city",
          "toX": 48,
          "toY": 19,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 13,
          "text": [
            "UNDERGROUND PATH: CELADON CITY - LAVENDER TOWN"
          ]
        }
      ],
      "npcs": []
    },
    "route_7_gate": {
      "name": "SAFFRON GATE (WEST)",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "m,,,,,,m",
        "m,,,,,,m",
        "#,,,,,,#",
        "########"
      ],
      "warps": [
        {
          "x": 0,
          "y": 2,
          "to": "route_7",
          "toX": 18,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 3,
          "to": "route_7",
          "toX": 18,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 7,
          "y": 2,
          "to": "saffron_city",
          "toX": 1,
          "toY": 18,
          "dir": "right"
        },
        {
          "x": 7,
          "y": 3,
          "to": "saffron_city",
          "toX": 1,
          "toY": 19,
          "dir": "right"
        }
      ],
      "triggers": [
        {
          "x": 4,
          "y": 2,
          "event": "saffron_guard_west"
        },
        {
          "x": 4,
          "y": 3,
          "event": "saffron_guard_west"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "r7_guard",
          "style": "guard",
          "x": 4,
          "y": 1,
          "dir": "down",
          "onInteract": "saffron_guard_npc"
        }
      ]
    },
    "celadon_city": {
      "name": "CELADON CITY",
      "music": "town",
      "indoor": false,
      "grid": [
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "TT..............................................TT",
        "TT...............................................T",
        "TT..................TTTTD.TTTTTT..TTTTTTTTTTTT...T",
        "TT<<<<ssssssss<<<<<<ssHHHHHHssssssssssssssssssT..T",
        "TT<<<<ssssssss<<<<<<ssHHHHHHssssssssssssssssssT..T",
        "TT>>>><<<<<<<<>>>>>>sswwwwwwBBBBBBBBBBBBRRRRssT..T",
        "TT>>>><<<<<<<<>>>>>>sswwwwwwBBBBBBBBBBBBRRRRssT..T",
        "TT>>>>>>>>>>>>>>>>>>ppwwwwwwwwwwwwwwwwwwwwwwssTTTT",
        "TTWWWW>>>>>>>>WWWWWWp!WWDWWWWWWWWWWWWWWWWCcWssTTTT",
        "TTssss>>>>>>>>ssssssssssssssssssssssssssssssssssss",
        "TTssss>>>>>>>>ssssssssssssssssssssssssssssssssssss",
        "TTssss>>>>>>>>ssssssssssssssssssssssssssssssssTTTT",
        "TTssssWWDWDWWWksssssssssssssssssssssssssssssssTTTT",
        "TTsssssssssssssssspp&&&&&&ppppppppppssppppppppTTTT",
        "TTssssssssssssssssp!WWWWWW=!========ss========TTTT",
        "TTssssssssssssssssssT.*+.T----------ssMMMMMMMMTT.T",
        "TTssssssssssssssssssT.+*.T----------ssMMMMMMMMTT.T",
        "ppssssssssssssssssssT~~~~T//////////sswwwwwwwwTT.p",
        "==ssssssssssssssssssT~~~~TWWDWWWWDWWssWWWWWWWWTT.p",
        "TTssssssssssssssssssT~~~~Tppppppppppsspppppppp.J.T",
        "TTssssssssssssssssssT~~~~T=!=====!==ss=!======T..T",
        "TTssssssssssssssssssssssssssssssssssssssssssssT..T",
        "TTssssssssssssssssssssssssssssssssssssssssssssT..T",
        "TTHHHHHHHHHHHHHHHHHHHHssss<<<<<<BBBBBBBBBBBBBB...T",
        "TTHHHHHHHHHHHHHHHHHHHHssss<<<<<<BBBBBBBBBBBBBB...T",
        "TTwwwwwwwwwwwwwwwwwwwwsssswwwwwwwwwwwwwwwwwwww...T",
        "TTSSSSSSSSSSDYSSSSSSSSssssWDWWWDWWWDWWWWWWWDWW...T",
        "TTssssssssssppssss&&&&ssssssssssssssssssssssss...T",
        "TTssssssssssp!ssss&&&&ssssssssssssssssssssssss...T",
        "TT................wwwwssssssssssssssssssssssss...T",
        "TTLLL*LLLLLLLLLLLLWWWWssssssssssssssssssssssss...T",
        "TT....................TTTTTTTTTTTTTJTTTTTTTTTT...T",
        "TT................................T..T...........T",
        "TT..................................TT..........TT",
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT.TTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 49,
          "y": 18,
          "to": "route_7",
          "toX": 2,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 19,
          "to": "route_7",
          "toX": 2,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 10,
          "y": 13,
          "to": "celadon_dept_1f",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 24,
          "y": 9,
          "to": "celadon_mansion_1f",
          "toX": 4,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 24,
          "y": 3,
          "to": "celadon_mansion_roof",
          "toX": 4,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 41,
          "y": 9,
          "to": "celadon_pokecenter",
          "toX": 6,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 28,
          "y": 19,
          "to": "game_corner",
          "toX": 9,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 33,
          "y": 19,
          "to": "celadon_prize_room",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 27,
          "to": "celadon_diner",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 35,
          "y": 27,
          "to": "celadon_hotel",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 12,
          "y": 27,
          "to": "celadon_gym",
          "toX": 4,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 18,
          "to": "route_16",
          "toX": 38,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 19,
          "to": "route_16",
          "toX": 38,
          "toY": 10,
          "dir": "left"
        }
      ],
      "signs": [
        {
          "x": 23,
          "y": 15,
          "text": [
            "CELADON CITY — The City of Rainbow Dreams"
          ]
        },
        {
          "x": 11,
          "y": 15,
          "text": [
            "CELADON DEPT. STORE — Find what you need!"
          ]
        },
        {
          "x": 27,
          "y": 21,
          "text": [
            "ROCKET GAME CORNER — The playground for grown-ups!"
          ]
        },
        {
          "x": 11,
          "y": 29,
          "text": [
            "CELADON CITY POKéMON GYM — LEADER: ERIKA",
            "The Nature-Loving Princess!"
          ]
        },
        {
          "x": 23,
          "y": 11,
          "text": [
            "CELADON MANSION — Try the back door for a rare POKéMON!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "cel_old",
          "style": "oldman",
          "x": 11,
          "y": 17,
          "dir": "down",
          "text": [
            "Heheh! This GYM is great! It's full of women!"
          ]
        },
        {
          "id": "cel_rocket1",
          "style": "rocket",
          "x": 32,
          "y": 22,
          "dir": "down",
          "text": [
            "Keep out of TEAM ROCKET's way!"
          ]
        },
        {
          "id": "cel_beauty",
          "style": "beauty",
          "x": 22,
          "y": 17,
          "dir": "right",
          "text": [
            "CELADON DEPT. STORE's rooftop vending machines have great drinks!"
          ]
        }
      ]
    },
    "celadon_pokecenter": {
      "name": "CELADON POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "celadon_city",
          "toX": 41,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "celadon_city",
          "toX": 41,
          "toY": 10,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "cel_nurse",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        }
      ]
    },
    "celadon_dept_1f": {
      "name": "CELADON DEPT. STORE 1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#b,,,U,,,,b#",
        "#,,,,,,,,,,#",
        "#,,uuuu,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,mm,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "celadon_city",
          "toX": 10,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "celadon_city",
          "toX": 10,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 1,
          "to": "celadon_dept_2f",
          "toX": 5,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept_rec",
          "style": "clerk",
          "x": 4,
          "y": 2,
          "dir": "down",
          "text": [
            "Welcome to CELADON DEPT. STORE! 2F: Trainer's Market! Roof: Vending Machines!"
          ]
        }
      ]
    },
    "celadon_dept_2f": {
      "name": "CELADON DEPT. STORE 2F",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#b,,d,,U,,b#",
        "#,,,,,,,,,,#",
        "#,,vvv,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 4,
          "y": 1,
          "to": "celadon_dept_1f",
          "toX": 5,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 1,
          "to": "celadon_dept_3f",
          "toX": 16,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept_clerk",
          "style": "clerk",
          "x": 4,
          "y": 2,
          "dir": "down",
          "onInteract": "celadon_dept_mart"
        }
      ]
    },
    "celadon_dept_roof": {
      "name": "CELADON DEPT. ROOFTOP",
      "music": "town",
      "indoor": false,
      "grid": [
        "############",
        "#,,d,,000,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,tt,,tt,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 3,
          "y": 1,
          "to": "celadon_dept_5f",
          "toX": 12,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "roof_girl",
          "style": "girl",
          "x": 8,
          "y": 4,
          "dir": "up",
          "text": [
            "I'm thirsty! I want something to drink from the VENDING MACHINE!"
          ]
        }
      ]
    },
    "celadon_mansion_1f": {
      "name": "CELADON MANSION",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#b,,U,,,b#",
        "#,,,,,,,,#",
        "#,,tttt,,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 7,
          "to": "celadon_city",
          "toX": 24,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 7,
          "to": "celadon_city",
          "toX": 24,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 1,
          "to": "celadon_mansion_roof",
          "toX": 4,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "mans_lady",
          "style": "oldman",
          "x": 4,
          "y": 4,
          "dir": "down",
          "text": [
            "My dear POKéMON keep me company! Check the rooftop room for a surprise!"
          ]
        }
      ]
    },
    "celadon_mansion_roof": {
      "name": "CELADON MANSION ROOF HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#b,,,,,,b#",
        "#,,,,,,,,#",
        "#,,,to,,,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "#,,,mm,,,#",
        "##########"
      ],
      "warps": [
        {
          "x": 4,
          "y": 7,
          "to": "celadon_city",
          "toX": 24,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 7,
          "to": "celadon_city",
          "toX": 24,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 5,
          "y": 3,
          "onInteract": "eevee_ball",
          "text": [
            "A POKé BALL containing EEVEE!"
          ]
        }
      ],
      "npcs": [
        {
          "id": "roof_dev",
          "style": "scientist",
          "x": 2,
          "y": 3,
          "dir": "right",
          "text": [
            "I KNOW EVERYTHING! ...There's a rare EEVEE inside that POKé BALL!"
          ]
        }
      ]
    },
    "celadon_diner": {
      "name": "CELADON RESTAURANT",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#______#",
        "#_tt_t_#",
        "#______#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "celadon_city",
          "toX": 27,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "celadon_city",
          "toX": 27,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "diner_man",
          "style": "gentleman",
          "x": 2,
          "y": 2,
          "dir": "down",
          "onInteract": "coin_case_man"
        }
      ]
    },
    "celadon_hotel": {
      "name": "CELADON HOTEL",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b____b#",
        "#__uu__#",
        "#______#",
        "#_tt___#",
        "#______#",
        "#__mm__#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "celadon_city",
          "toX": 35,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "celadon_city",
          "toX": 35,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "hotel_rec",
          "style": "girl",
          "x": 3,
          "y": 1,
          "dir": "down",
          "text": [
            "POKéMON? No, this is a hotel for people. We're full up!"
          ]
        }
      ]
    },
    "game_corner": {
      "name": "ROCKET GAME CORNER",
      "music": "town",
      "indoor": true,
      "grid": [
        "#########9##########",
        "#,,u,,,,,,d,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,8,,,,8,,,,8,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,mm,,,,,,,,#",
        "####################"
      ],
      "warps": [
        {
          "x": 9,
          "y": 16,
          "to": "celadon_city",
          "toX": 28,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 16,
          "to": "celadon_city",
          "toX": 28,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 1,
          "to": "rocket_hideout_b1f",
          "toX": 21,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "gc_clerk",
          "style": "clerk",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "coin_clerk"
        },
        {
          "id": "gc_rocket",
          "style": "rocket",
          "x": 9,
          "y": 1,
          "dir": "up",
          "onInteract": "gc_poster_rocket",
          "hideFlag": "gcRocketDone"
        },
        {
          "id": "gc_gambler",
          "style": "gentleman",
          "x": 5,
          "y": 6,
          "dir": "left",
          "text": [
            "These SLOT MACHINEs have different odds! Walk up to any machine and press Z to spin!"
          ]
        },
        {
          "id": "gc_beauty",
          "style": "beauty",
          "x": 13,
          "y": 11,
          "dir": "right",
          "text": [
            "I'm on a hot streak! Three 7s pays out huge COINS!"
          ]
        }
      ]
    },
    "rocket_hideout_b1f": {
      "name": "ROCKET HIDEOUT B1F",
      "music": "forest",
      "indoor": true,
      "grid": [
        "777777777777777777777777",
        "766d66666666766666666U67",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666766666666667",
        "766666666666666666D66667",
        "766666666666666666666667",
        "766666666666666666666667",
        "777777777777777777777777"
      ],
      "warps": [
        {
          "x": 21,
          "y": 1,
          "to": "game_corner",
          "toX": 10,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 1,
          "to": "rocket_hideout_b2f",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 18,
          "y": 12,
          "to": "rocket_hideout_b4f",
          "toX": 18,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 17,
          "y": 12,
          "onInteract": "rh_elevator",
          "text": [
            "ELEVATOR — Requires LIFT KEY!"
          ]
        }
      ],
      "items": [
        {
          "id": "rh1_hyper",
          "x": 10,
          "y": 3,
          "item": "hyperpotion",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "rh1_r1",
          "style": "rocket",
          "x": 16,
          "y": 5,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rh1_r1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 630,
            "party": [
              [
                21,
                "raticate"
              ],
              [
                21,
                "zubat"
              ]
            ],
            "preText": [
              "Who are you? How did you get here?"
            ],
            "loseText": "Oww! Beaten!",
            "postText": [
              "You dissed TEAM ROCKET!"
            ]
          }
        },
        {
          "id": "rh1_r2",
          "style": "rocket",
          "x": 6,
          "y": 10,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "rh1_r2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 600,
            "party": [
              [
                20,
                "grimer"
              ],
              [
                20,
                "koffing"
              ]
            ],
            "preText": [
              "You broke into our operation?"
            ],
            "loseText": "Burned!",
            "postText": [
              "You're not going to get away with this, brat!"
            ]
          }
        }
      ]
    },
    "rocket_hideout_b2f": {
      "name": "ROCKET HIDEOUT B2F",
      "music": "forest",
      "indoor": true,
      "grid": [
        "777777777777777777777777",
        "766U66666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666266466266266266667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666646646646646566667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766663663663663463266667",
        "766666666666666666666667",
        "766666666666666666566667",
        "76666666666666666666d667",
        "777777777777777777777777"
      ],
      "warps": [
        {
          "x": 3,
          "y": 1,
          "to": "rocket_hideout_b1f",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 20,
          "y": 14,
          "to": "rocket_hideout_b3f",
          "toX": 20,
          "toY": 13,
          "dir": "up"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "rh2_moon",
          "x": 1,
          "y": 12,
          "item": "moonstone",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "rh2_r1",
          "style": "rocket",
          "x": 20,
          "y": 8,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "rh2_r1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 510,
            "party": [
              [
                17,
                "zubat"
              ],
              [
                17,
                "koffing"
              ],
              [
                17,
                "grimer"
              ],
              [
                17,
                "raticate"
              ]
            ],
            "preText": [
              "BOSS said you can see GHOSTs with the SILPH SCOPE!"
            ],
            "loseText": "I surrender!",
            "postText": [
              "The TEAM ROCKET HQ has 4 basement floors. Can you reach the BOSS?"
            ]
          }
        }
      ]
    },
    "rocket_hideout_b3f": {
      "name": "ROCKET HIDEOUT B3F",
      "music": "forest",
      "indoor": true,
      "grid": [
        "777777777777777777777777",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666363636363636666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666562626262626666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666566666366666666667",
        "766666666666666666666667",
        "7666d666666666666666U667",
        "777777777777777777777777"
      ],
      "warps": [
        {
          "x": 20,
          "y": 14,
          "to": "rocket_hideout_b2f",
          "toX": 19,
          "toY": 14,
          "dir": "left"
        },
        {
          "x": 4,
          "y": 14,
          "to": "rocket_hideout_b4f",
          "toX": 4,
          "toY": 13,
          "dir": "up"
        }
      ],
      "signs": [],
      "items": [
        {
          "id": "rh3_rare",
          "x": 14,
          "y": 3,
          "item": "rarecandy",
          "qty": 1
        }
      ],
      "npcs": [
        {
          "id": "rh3_r1",
          "style": "rocket",
          "x": 10,
          "y": 12,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rh3_r1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 600,
            "party": [
              [
                20,
                "rattata"
              ],
              [
                20,
                "raticate"
              ],
              [
                20,
                "drowzee"
              ]
            ],
            "preText": [
              "Stop meddling in TEAM ROCKET's affairs!"
            ],
            "loseText": "Oof! Taken down!",
            "postText": [
              "SILPH SCOPE? The machine the BOSS stole. It's here somewhere."
            ]
          }
        }
      ]
    },
    "rocket_hideout_b4f": {
      "name": "ROCKET HIDEOUT B4F",
      "music": "gym",
      "indoor": true,
      "grid": [
        "777777777777777777777777",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "777777766777777666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666666667",
        "766666666666666666D66667",
        "766666666666666666666667",
        "7666U6666666666666666667",
        "777777777777777777777777"
      ],
      "warps": [
        {
          "x": 4,
          "y": 14,
          "to": "rocket_hideout_b3f",
          "toX": 4,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 12,
          "to": "rocket_hideout_b1f",
          "toX": 18,
          "toY": 13,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "rh4_lift_grunt",
          "style": "rocket",
          "x": 15,
          "y": 10,
          "dir": "left",
          "onInteract": "rh_lift_grunt"
        },
        {
          "id": "rh4_guard",
          "style": "rocket",
          "x": 7,
          "y": 8,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "rh4_guard",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 690,
            "party": [
              [
                23,
                "sandshrew"
              ],
              [
                23,
                "ekans"
              ],
              [
                23,
                "sandslash"
              ]
            ],
            "preText": [
              "How can you not see the beauty of our evil?"
            ],
            "loseText": "Ayaya!",
            "postText": [
              "BOSS! I'm sorry I failed you!"
            ]
          }
        },
        {
          "id": "giovanni_1",
          "style": "giovanni",
          "x": 7,
          "y": 3,
          "dir": "down",
          "onInteract": "giovanni_hideout",
          "hideFlag": "giovanniHideoutDone"
        }
      ]
    },
    "celadon_gym": {
      "name": "CELADON CITY GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "%%%%%%%%%%",
        "%*..::..*%",
        "%*..::..*%",
        "%T..::..T%",
        "%..J::J..%",
        "%..::::..%",
        "%T.::::.T%",
        "%..::::..%",
        "%*.J::J.*%",
        "%..::::..%",
        "%T.::::.T%",
        "%..::::..%",
        "%A.::::.A%",
        "%..::::..%",
        "%*..::..*%",
        "%...::...%",
        "%:::mm:::%",
        "%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 4,
          "y": 16,
          "to": "celadon_city",
          "toX": 12,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 16,
          "to": "celadon_city",
          "toX": 12,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 1,
          "y": 12,
          "text": [
            "CELADON CITY POKéMON GYM — LEADER: ERIKA"
          ]
        },
        {
          "x": 8,
          "y": 12,
          "text": [
            "CELADON CITY POKéMON GYM — WINNING TRAINERS: {RIVAL}"
          ]
        }
      ],
      "npcs": [
        {
          "id": "erika",
          "style": "erika",
          "x": 4,
          "y": 2,
          "dir": "down",
          "onInteract": "erika"
        },
        {
          "id": "cgym_b1",
          "style": "beauty",
          "x": 2,
          "y": 10,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "cgym_b1",
            "name": "BEAUTY",
            "portrait": "girl",
            "prize": 1470,
            "party": [
              [
                21,
                "oddish"
              ],
              [
                21,
                "bellsprout"
              ],
              [
                21,
                "oddish"
              ],
              [
                21,
                "bellsprout"
              ]
            ],
            "preText": [
              "Hey! You are not allowed in here!"
            ],
            "loseText": "You're too rough!",
            "postText": [
              "Bleaah! I hope ERIKA wipes you out!"
            ]
          }
        },
        {
          "id": "cgym_l1",
          "style": "lass",
          "x": 7,
          "y": 7,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "cgym_l1",
            "name": "LASS",
            "portrait": "girl",
            "prize": 345,
            "party": [
              [
                23,
                "bellsprout"
              ],
              [
                23,
                "weepinbell"
              ]
            ],
            "preText": [
              "Oh, look at you! You look like a strong trainer!"
            ],
            "loseText": "Oh! Beaten!",
            "postText": [
              "We only use grass-type POKéMON at our GYM!"
            ]
          }
        },
        {
          "id": "cgym_b2",
          "style": "beauty",
          "x": 3,
          "y": 5,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "cgym_b2",
            "name": "BEAUTY",
            "portrait": "girl",
            "prize": 1680,
            "party": [
              [
                24,
                "exeggcute"
              ]
            ],
            "preText": [
              "Welcome to CELADON GYM! You better not underestimate girl power!"
            ],
            "loseText": "Oh! Beaten!",
            "postText": [
              "I didn't bring my best POKéMON!"
            ]
          }
        },
        {
          "id": "cgym_b3",
          "style": "beauty",
          "x": 6,
          "y": 5,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "cgym_b3",
            "name": "COOLTRAINER ♀",
            "portrait": "girl",
            "prize": 840,
            "party": [
              [
                24,
                "weepinbell"
              ],
              [
                24,
                "gloom"
              ],
              [
                24,
                "ivysaur"
              ]
            ],
            "preText": [
              "Pleased to meet you. My hobby is POKéMON training!"
            ],
            "loseText": "Oh! Splendid!",
            "postText": [
              "I have a blind date coming up. I have to learn to be polite."
            ]
          }
        }
      ]
    },
    "saffron_pokecenter": {
      "name": "SAFFRON POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "saffron_city",
          "toX": 9,
          "toY": 30,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "saffron_city",
          "toX": 9,
          "toY": 30,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "saffron_celadon_pokecenter_0",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        }
      ]
    },
    "saffron_mart": {
      "name": "SAFFRON MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#vv,,,,#",
        "#,v,,,,#",
        "#,v,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "saffron_city",
          "toX": 25,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "saffron_city",
          "toX": 25,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "saffron_lavender_mart_0",
          "style": "clerk",
          "x": 1,
          "y": 3,
          "dir": "right",
          "onInteract": "lavender_mart"
        }
      ]
    },
    "silph_co_1f": {
      "name": "SILPH CO. 1F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[][[[[[[[[[[[[[;[[[[[b[[[",
        "[,,,,,[,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,[,,,,,,,,,,,,,,,,,,,,{,[",
        "[,,,,,,,,,,,tt,,,,tt,,,,,,,{,[",
        "[,,,,,,,,,,tttt,,tttt,,,,,,,,[",
        "[,,,,,,,,,tttttttttttt,,,,,,,[",
        "[,{,,,,,,tttttttttttttt,,,,{,[",
        "[,{,,,,,,tttttttttttttt,,,,{,[",
        "[,,,,,,,,,tttttttttttt,,,,,,,[",
        "[,,,,,,,,,,tttt,,tttt,,,,,,,,[",
        "[,{,,,,,,,,,tt,,,,tt,,,,,,,{,[",
        "[,{,,,,,,,,,,,,,,,,,,,,,,,,{,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,{{{{{{,,,,,,,,,,,,,,{{{{{{,[",
        "[,{{{{{{,,,,,,,,,,,,,,{{{{{{,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[[[[[[[[[[mm[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 10,
          "y": 17,
          "to": "saffron_city",
          "toX": 18,
          "toY": 22,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 17,
          "to": "saffron_city",
          "toX": 18,
          "toY": 22,
          "dir": "down"
        },
        {
          "x": 26,
          "y": 0,
          "to": "silph_co_2f",
          "toX": 24,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_reception",
          "style": "clerk",
          "x": 4,
          "y": 2,
          "dir": "down",
          "text": [
            "Welcome!",
            "The PRESIDENT is in the boardroom on 11F!"
          ]
        }
      ],
      "items": []
    },
    "silph_co_2f": {
      "name": "SILPH CO. 2F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[]]]]]]]][[[[[[[[[[;[[[d[b[[[",
        "[,]]]]]]]],[,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,[,,,,,,,,,,,,,,,,,[",
        "[,,z,,,,,,,[,z,,,,,,,,,,,,,,,[",
        "[[[[}}[[]]}}]]]]]]]][[[[,,[[[[",
        "[,,,,,,,]]]]]]]]]]]],,,,,,,,,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,[[,,[[,{[[]]]]][",
        "[,,,,,,,,,,,,,[[,,[[,{[,]]]]][",
        "[[[[,,[[[[[[,,[[,,[[,{[,,,,,][",
        "[,,,,,,,,,,[,,[[,,[[,{[,,,,,][",
        "[,[[,,{{{{,[,,[[,,[[,,,,,,,,,[",
        "[,[[,,{{{{,[,,[[,,[[,,,,,,,,,[",
        "[,]],,,,,,,[,,]],,]],,[,[[,,,[",
        "[,,,,,,,,z,[,,,,,,,,,,[,]],z,[",
        "[,,,,,,,,,,[,,,,,,,,,,[,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 24,
          "y": 0,
          "to": "silph_co_1f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 26,
          "y": 0,
          "to": "silph_co_3f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 3,
          "to": "silph_co_3f",
          "toX": 27,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 3,
          "to": "silph_co_8f",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 15,
          "to": "silph_co_8f",
          "toX": 11,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 15,
          "to": "silph_co_6f",
          "toX": 23,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_2f_silphco2f_scientist1",
          "style": "scientist",
          "x": 5,
          "y": 12,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_2f_silphco2f_scientist1",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1300,
            "party": [
              [
                26,
                "grimer"
              ],
              [
                26,
                "weezing"
              ],
              [
                26,
                "koffing"
              ],
              [
                26,
                "weezing"
              ]
            ],
            "preText": [
              "Help! I'm a SILPH",
              "employee."
            ],
            "loseText": "How did you know I was a ROCKET?",
            "postText": [
              "I work for both",
              "SILPH and TEAM",
              "ROCKET!"
            ]
          }
        },
        {
          "id": "silph_co_2f_silphco2f_scientist2",
          "style": "scientist",
          "x": 24,
          "y": 13,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_2f_silphco2f_scientist2",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1400,
            "party": [
              [
                28,
                "magnemite"
              ],
              [
                28,
                "voltorb"
              ],
              [
                28,
                "magneton"
              ]
            ],
            "preText": [
              "It's off limits",
              "here! Go home!"
            ],
            "loseText": "You're good.",
            "postText": [
              "Can you solve the",
              "maze in here?"
            ]
          }
        },
        {
          "id": "silph_co_2f_silphco2f_rocket1",
          "style": "rocket",
          "x": 16,
          "y": 11,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_2f_silphco2f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 870,
            "party": [
              [
                29,
                "cubone"
              ],
              [
                29,
                "zubat"
              ]
            ],
            "preText": [
              "No kids are",
              "allowed in here!"
            ],
            "loseText": "Tough!",
            "postText": [
              "Diamond shaped",
              "tiles are",
              "teleport blocks!",
              "They're hi-tech",
              "transporters!"
            ]
          }
        },
        {
          "id": "silph_co_2f_silphco2f_rocket2",
          "style": "rocket",
          "x": 24,
          "y": 7,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_2f_silphco2f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 750,
            "party": [
              [
                25,
                "golbat"
              ],
              [
                25,
                "zubat"
              ],
              [
                25,
                "zubat"
              ],
              [
                25,
                "raticate"
              ],
              [
                25,
                "zubat"
              ]
            ],
            "preText": [
              "Hey kid! What are",
              "you doing here?"
            ],
            "loseText": "I goofed!",
            "postText": [
              "SILPH CO. will",
              "be merged with",
              "TEAM ROCKET!"
            ]
          }
        },
        {
          "id": "silph2_worker",
          "style": "girl",
          "x": 10,
          "y": 1,
          "dir": "up",
          "onInteract": "silph2_tm36"
        }
      ],
      "items": []
    },
    "silph_co_3f": {
      "name": "SILPH CO. 3F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[[[[[[[[[[[[[;[[[b[d[[[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,z,,,,,,,,,,,,,,,,,,,,,,,z,[",
        "[]]]]][[[[]][[]][[,,,[]]]]]]][",
        "[]]]]],,i[]],,]],[,,,[]]]]]]][",
        "[],,,,,,,[,,,,,,,[,,,[,,,,,,][",
        "[],,[[,,,[,,,,,,,[,,,[,,,,,,][",
        "[,,,[[,,,},,[[,,,,,,,,,,,,[[,[",
        "[,,,[[,,,},,]],,,,,,,,,,,,]],[",
        "[,,,]],,,[,,,,,,,[,,,[,,t,t,,[",
        "[,,z,,,,,[,z,,,,,[,,,[,zt,t,,[",
        "[,,,,,,,,[,,,,,,,[,,,[,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[,,,[[[[[[[[[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[,,z,,,,,,,,,,,,,,,,,,,,,,,z,[",
        "[,,,,,,,,},,,,,,,,,,,,,,,,,,,[",
        "[[[[[[[[[}[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 26,
          "y": 0,
          "to": "silph_co_2f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 24,
          "y": 0,
          "to": "silph_co_4f",
          "toX": 24,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 11,
          "to": "silph_co_3f",
          "toX": 27,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 3,
          "to": "silph_co_5f",
          "toX": 11,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 15,
          "to": "silph_co_5f",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 3,
          "to": "silph_co_2f",
          "toX": 3,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 11,
          "to": "silph_co_9f",
          "toX": 9,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 11,
          "to": "silph_co_7f",
          "toX": 5,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 15,
          "to": "silph_co_3f",
          "toX": 23,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_3f_silphco3f_rocket",
          "style": "rocket",
          "x": 20,
          "y": 7,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_3f_silphco3f_rocket",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "raticate"
              ],
              [
                28,
                "hypno"
              ],
              [
                28,
                "raticate"
              ]
            ],
            "preText": [
              "Quit messing with",
              "us, kid!"
            ],
            "loseText": "I give up!",
            "postText": [
              "A hint? You can",
              "open doors with a",
              "CARD KEY!"
            ]
          }
        },
        {
          "id": "silph_co_3f_silphco3f_scientist",
          "style": "scientist",
          "x": 7,
          "y": 9,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_3f_silphco3f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1450,
            "party": [
              [
                29,
                "electrode"
              ],
              [
                29,
                "weezing"
              ]
            ],
            "preText": [
              "I support TEAM",
              "ROCKET more than",
              "I support SILPH!"
            ],
            "loseText": "You really got me!",
            "postText": [
              "Humph...",
              "TEAM ROCKET said",
              "that if I helped",
              "them, they'd let",
              "me study POKéMON!"
            ]
          }
        }
      ],
      "items": [
        {
          "id": "silph3_hyper",
          "x": 8,
          "y": 5,
          "item": "hyperpotion",
          "qty": 1
        }
      ]
    },
    "silph_co_4f": {
      "name": "SILPH CO. 4F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[[[]]]]]]]][[;[[[d[b[[[",
        "[,,,,,,,,[]]]]]]]][,,,,,,,,,,[",
        "[,tttt,t,[,,,,,,,,[,,,,,,,,,,[",
        "[,tttttt,[,,,,,,,z[,,,,,,,,,,[",
        "[,tttttt,[,,[[[[,,[,[[[[,,[[[[",
        "[,tttttt,[,,]]]],,[,[,,,,,,,,[",
        "[,tttttt,[,,,,,,,,[,[,{,,,,{,[",
        "[,ttittt,[,z,,,,,,[,[,{,[[,{,[",
        "[,tt,itt,[[[}}[[]][,[,,,[[,,,[",
        "[,ti,,tt,[,,,,,,]][,[,,,[[,,,[",
        "[,,,,,,,,[,,,,,,,,[,[,{,[[,{,[",
        "[,,,,,,,,[,,,,,,,z[,[,{,[[,{,[",
        "[[[[}}[[[[[[,,[[[[[,[,,,[[,,,[",
        "[,,,,,,,,,,,,,,,,,,,[,,,[[,,,[",
        "[,,,,,,,,,,,,,,,,,,,[,{,]],{,[",
        "[,,z,,,,,,,,,,,,,,,,[,{,,,,{,[",
        "[,,,,,,,,,,,,,,,,,,,[,,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 24,
          "y": 0,
          "to": "silph_co_3f",
          "toX": 24,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 26,
          "y": 0,
          "to": "silph_co_5f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 7,
          "to": "silph_co_10f",
          "toX": 9,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 3,
          "to": "silph_co_6f",
          "toX": 3,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 15,
          "to": "silph_co_10f",
          "toX": 13,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 11,
          "to": "silph_co_10f",
          "toX": 13,
          "toY": 8,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_4f_silphco4f_rocket1",
          "style": "rocket",
          "x": 9,
          "y": 14,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_4f_silphco4f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 870,
            "party": [
              [
                29,
                "machop"
              ],
              [
                29,
                "drowzee"
              ]
            ],
            "preText": [
              "TEAM ROCKET has",
              "taken command of",
              "SILPH CO.!"
            ],
            "loseText": "Arrgh!",
            "postText": [
              "Fwahahaha!",
              "My BOSS has been",
              "after this place!"
            ]
          }
        },
        {
          "id": "silph_co_4f_silphco4f_scientist",
          "style": "scientist",
          "x": 14,
          "y": 6,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_4f_silphco4f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1650,
            "party": [
              [
                33,
                "electrode"
              ]
            ],
            "preText": [
              "My POKéMON are my",
              "loyal soldiers!"
            ],
            "loseText": "Darn! You weak POKéMON!",
            "postText": [
              "The doors are",
              "electronically",
              "locked! A CARD",
              "KEY opens them!"
            ]
          }
        },
        {
          "id": "silph_co_4f_silphco4f_rocket2",
          "style": "rocket",
          "x": 26,
          "y": 10,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_4f_silphco4f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "ekans"
              ],
              [
                28,
                "zubat"
              ],
              [
                28,
                "cubone"
              ]
            ],
            "preText": [
              "Intruder spotted!"
            ],
            "loseText": "Who are you?",
            "postText": [
              "I better tell the",
              "BOSS on 11F!"
            ]
          }
        }
      ],
      "items": [
        {
          "id": "silph4_fullheal",
          "x": 3,
          "y": 9,
          "item": "fullheal",
          "qty": 1
        },
        {
          "id": "silph4_maxrevive",
          "x": 4,
          "y": 7,
          "item": "maxrevive",
          "qty": 1
        },
        {
          "id": "silph4_escaperope",
          "x": 5,
          "y": 8,
          "item": "escaperope",
          "qty": 1
        }
      ]
    },
    "silph_co_5f": {
      "name": "SILPH CO. 5F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[]]]][[[[[[[[[[[[[[;[[[b[d[[[",
        "[,]]]],[,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,[,,,{{,,,,,,,,,,,,,,,,[",
        "[,,,,,,[,,,{{,,,,,,,,,,,,,,z,[",
        "[,,,,,,},,,,,,,[[[[[[[,,[[[[,[",
        "[,,,,,,},,,z,,,[,,,,,,,,,,,[,[",
        "[,,,i,,[,,[]]][[,,,,[[[[[[,[,[",
        "[,,,,,,[,,[]]],[,,,,]]]][[,[,[",
        "[,,,,,,[,,[],,,[,,,,,,,,[[,[,[",
        "[[[[[[[[,,[],,,[,,,,,,,,[[,[,[",
        "[,,,,,,[,,[,,,,},,,,,,,,[[,[,[",
        "[,,,,,,[,,[,,,,},,,,,,,,[[,[,[",
        "[,tttt,},,[,,,,[,,,,[[[[[[,[,[",
        "[,ittt,},,[,,,,[,,,,]]]]]],[,[",
        "[,,,tt,[,,[,,,,[,,,,,,,,,,,[,[",
        "[,,ztt,[,z[[[[[[[[[[[[[[[[[[,[",
        "[,,,,,,[,,,,,,,,,,,,,i,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 24,
          "y": 0,
          "to": "silph_co_6f",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 26,
          "y": 0,
          "to": "silph_co_4f",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 27,
          "y": 3,
          "to": "silph_co_7f",
          "toX": 21,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 15,
          "to": "silph_co_9f",
          "toX": 17,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 5,
          "to": "silph_co_3f",
          "toX": 3,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 15,
          "to": "silph_co_3f",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_5f_silphco5f_rocket1",
          "style": "rocket",
          "x": 8,
          "y": 16,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_5f_silphco5f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 990,
            "party": [
              [
                33,
                "arbok"
              ]
            ],
            "preText": [
              "I heard a kid was",
              "wandering around."
            ],
            "loseText": "Boom!",
            "postText": [
              "It's not smart",
              "to pick a fight",
              "with TEAM ROCKET!"
            ]
          }
        },
        {
          "id": "silph_co_5f_silphco5f_scientist",
          "style": "scientist",
          "x": 8,
          "y": 3,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_5f_silphco5f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1300,
            "party": [
              [
                26,
                "magneton"
              ],
              [
                26,
                "koffing"
              ],
              [
                26,
                "weezing"
              ],
              [
                26,
                "magnemite"
              ]
            ],
            "preText": [
              "We study POKé",
              "BALL technology",
              "on this floor!"
            ],
            "loseText": "Dang! Blast it!",
            "postText": [
              "We worked on the",
              "ultimate POKé",
              "BALL which would",
              "catch anything!"
            ]
          }
        },
        {
          "id": "silph_co_5f_silphco5f_rocker",
          "style": "rocker",
          "x": 18,
          "y": 10,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_5f_silphco5f_rocker",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 1015,
            "party": [
              [
                29,
                "kadabra"
              ],
              [
                29,
                "mrmime"
              ]
            ],
            "preText": [
              "Whaaat? There",
              "shouldn't be any",
              "children here?"
            ],
            "loseText": "Oh goodness!",
            "postText": [
              "You're only on 5F.",
              "It's a long way",
              "to my BOSS!"
            ]
          }
        },
        {
          "id": "silph_co_5f_silphco5f_rocket2",
          "style": "rocket",
          "x": 28,
          "y": 4,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_5f_silphco5f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 990,
            "party": [
              [
                33,
                "hypno"
              ]
            ],
            "preText": [
              "Show TEAM ROCKET",
              "a little respect!"
            ],
            "loseText": "Cough... Cough...",
            "postText": [
              "Which reminds me.",
              "KOFFING evolves",
              "into WEEZING!"
            ]
          }
        }
      ],
      "items": [
        {
          "id": "silph5_tm",
          "x": 2,
          "y": 13,
          "item": "tm09",
          "qty": 1
        },
        {
          "id": "silph5_protein",
          "x": 4,
          "y": 6,
          "item": "protein",
          "qty": 1
        },
        {
          "id": "silph5_card",
          "x": 21,
          "y": 16,
          "item": "cardkey",
          "qty": 1
        }
      ]
    },
    "silph_co_6f": {
      "name": "SILPH CO. 6F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[]]][[[[[[[[[[d[b[;[[[[[[[",
        "[]]],[,,,,,,,,,,,,,,,,,,,[",
        "[],,,[,,,,,,,,,,,,,,,,,,,[",
        "[],z,[,,,,,,,,,,,,,,,,,z,[",
        "[,,,,,,,[]]][[[[[[,,[[[[,[",
        "[,,,,,,,[]]],,,,,,,,,,,[,[",
        "[{,,{[,,[],,,,,,,,,,,,,[,[",
        "[{,,{[,,[],,[[[[[[[[[[,[,[",
        "[[[[[[,,[,,,[[]]]]]][[,[,[",
        "[,,,,[,,[,,,[[,,,,,,[[,[,[",
        "[,tt,[,,[{,,[[,,,,,,[[,[,[",
        "[,t,,[,,[{,,[[[[[[[[[[,[,[",
        "[,ti,},,[{,,]]]]]]]]]],[,[",
        "[,tt,},,[{,,,,,,,,,,,,,[,[",
        "[,tt,[,,[[[[,,[[[[[[[[[[,[",
        "[,it,[,,,,,,,,,,,,,,,,,,,[",
        "[,,,,[,,,,,,,,,,,,,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 16,
          "y": 0,
          "to": "silph_co_7f",
          "toX": 22,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 14,
          "y": 0,
          "to": "silph_co_5f",
          "toX": 24,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 3,
          "to": "silph_co_4f",
          "toX": 17,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 23,
          "y": 3,
          "to": "silph_co_2f",
          "toX": 9,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_6f_silphco6f_rocket1",
          "style": "rocket",
          "x": 17,
          "y": 3,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_6f_silphco6f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 870,
            "party": [
              [
                29,
                "machop"
              ],
              [
                29,
                "machoke"
              ]
            ],
            "preText": [
              "I am one of the 4",
              "ROCKET BROTHERS!"
            ],
            "loseText": "Flame out!",
            "postText": [
              "No matter!",
              "My brothers will",
              "avenge me!"
            ]
          }
        },
        {
          "id": "silph_co_6f_silphco6f_scientist",
          "style": "scientist",
          "x": 7,
          "y": 8,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_6f_silphco6f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1250,
            "party": [
              [
                25,
                "voltorb"
              ],
              [
                25,
                "koffing"
              ],
              [
                25,
                "magneton"
              ],
              [
                25,
                "magnemite"
              ],
              [
                25,
                "koffing"
              ]
            ],
            "preText": [
              "That rotten",
              "PRESIDENT!",
              "He shouldn't have",
              "sent me to the",
              "TIKSI BRANCH!"
            ],
            "loseText": "Shoot!",
            "postText": [
              "TIKSI BRANCH?",
              "It's in Russian",
              "no man's land!"
            ]
          }
        },
        {
          "id": "silph_co_6f_silphco6f_rocket2",
          "style": "rocket",
          "x": 14,
          "y": 15,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_6f_silphco6f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "zubat"
              ],
              [
                28,
                "zubat"
              ],
              [
                28,
                "golbat"
              ]
            ],
            "preText": [
              "You dare betray",
              "TEAM ROCKET?"
            ],
            "loseText": "You traitor!",
            "postText": [
              "If you stand for",
              "justice, you",
              "betray evil!"
            ]
          }
        }
      ],
      "items": [
        {
          "id": "silph6_hpup",
          "x": 3,
          "y": 12,
          "item": "hpup",
          "qty": 1
        },
        {
          "id": "silph6_xacc",
          "x": 2,
          "y": 15,
          "item": "xaccuracy",
          "qty": 1
        }
      ]
    },
    "silph_co_7f": {
      "name": "SILPH CO. 7F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[]][][[[[[[[[b[;[[[d[[[",
        "[,,,]][],,,,],,[,,,,,,,,,[",
        "[,,,,,[],,,,[,,[,,,,,,,,,[",
        "[,,,,z[],,,,,,,,,,,,,,,,,[",
        "[,,,[[[,,,,,,,{[,[[[}}[[[[",
        "[,,,]][,,,,,,,{[,[,,,,,,,[",
        "[,,,,,[[[[}}[[[[,[{,,,,,,[",
        "[,,,,z[,,,,,,,,[,[{,,,[[,[",
        "[[]]]][,,,,,,,,[,[{,,,[[,[",
        "[i]]]][,[[,,[[,[,[{,,,[[,[",
        "[,,,,,[,[[,,[[,[,[{,,,]],[",
        "[,,,,,[,[[,,[[,[,[{,,,,,i[",
        "[,,{{,[,]],,]],[,[[[}}[[[[",
        "[,,{{,[,,,,,,,,[,[,,,,,,,[",
        "[,,,,,[,,,,,,,,[,[,,,,,,,[",
        "[,,,,,[[[[[[[[[[,[,,,z,,,[",
        "[,,,,,,,,,,,,,,,,[,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 16,
          "y": 0,
          "to": "silph_co_8f",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 22,
          "y": 0,
          "to": "silph_co_6f",
          "toX": 16,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 7,
          "to": "silph_co_11f",
          "toX": 3,
          "toY": 3,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 3,
          "to": "silph_co_3f",
          "toX": 11,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 15,
          "to": "silph_co_5f",
          "toX": 27,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_7f_silphco7f_rocket1",
          "style": "rocket",
          "x": 13,
          "y": 1,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_7f_silphco7f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 780,
            "party": [
              [
                26,
                "raticate"
              ],
              [
                26,
                "arbok"
              ],
              [
                26,
                "koffing"
              ],
              [
                26,
                "golbat"
              ]
            ],
            "preText": [
              "Oh ho! I smell a",
              "little rat!"
            ],
            "loseText": "Lights out!",
            "postText": [
              "You won't find my",
              "BOSS by just",
              "scurrying around!"
            ]
          }
        },
        {
          "id": "silph_co_7f_silphco7f_scientist",
          "style": "scientist",
          "x": 2,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_7f_silphco7f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1450,
            "party": [
              [
                29,
                "electrode"
              ],
              [
                29,
                "muk"
              ]
            ],
            "preText": [
              "Heheh!",
              "You mistook me for",
              "a SILPH worker?"
            ],
            "loseText": "I'm done!",
            "postText": [
              "Despite your age,",
              "you are a skilled",
              "trainer!"
            ]
          }
        },
        {
          "id": "silph_co_7f_silphco7f_rocket2",
          "style": "rocket",
          "x": 20,
          "y": 2,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_7f_silphco7f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 870,
            "party": [
              [
                29,
                "cubone"
              ],
              [
                29,
                "cubone"
              ]
            ],
            "preText": [
              "I am one of the 4",
              "ROCKET BROTHERS!"
            ],
            "loseText": "Aack! Brothers, I lost!",
            "postText": [
              "Doesn't matter.",
              "My brothers will",
              "repay the favor!"
            ]
          }
        },
        {
          "id": "silph_co_7f_silphco7f_rocket3",
          "style": "rocket",
          "x": 19,
          "y": 14,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_7f_silphco7f_rocket3",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 870,
            "party": [
              [
                29,
                "sandshrew"
              ],
              [
                29,
                "sandslash"
              ]
            ],
            "preText": [
              "A child intruder?",
              "That must be you!"
            ],
            "loseText": "Fine! I lost!",
            "postText": [
              "Go on home",
              "before my BOSS",
              "gets ticked off!"
            ]
          }
        },
        {
          "id": "silph7_lapras",
          "style": "gentleman",
          "x": 1,
          "y": 5,
          "dir": "down",
          "onInteract": "silph7_lapras"
        },
        {
          "id": "silph7_rival",
          "style": "blue",
          "x": 3,
          "y": 7,
          "dir": "up",
          "onInteract": "silph7_rival",
          "hideFlag": "silphRivalDone"
        }
      ],
      "items": [
        {
          "id": "silph7_calcium",
          "x": 1,
          "y": 9,
          "item": "calcium",
          "qty": 1
        },
        {
          "id": "silph7_tm",
          "x": 24,
          "y": 11,
          "item": "tm03",
          "qty": 1
        }
      ]
    },
    "silph_co_8f": {
      "name": "SILPH CO. 8F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[]]]]][d[b[;[[[[[[[",
        "[,,,,,,[]]]]][,,,,,,,,,,,[",
        "[,,,,,,[,,,,][,,,,,,,,,,,[",
        "[,[[[[,[,,,,][,,,,,,,,,,,[",
        "[,[[[[,[,,,,,[,,[[[[[[[[[[",
        "[,[[[[,[,,,z,[,,[,,,,,,,,[",
        "[,[[[[,[,,,,,[,,[,t,t,,{,[",
        "[,[[[[,[,,[[[[,,[,t,t,,{,[",
        "[,]][[,},,,,,[,,[,,,,,,,,[",
        "[,,,[[,},,,z,[,,[,,,,,,,,[",
        "[,,,]],[,,[[,[,,[,[[,,,{,[",
        "[,,z,,,[,,]],[,,[,]],,,{,[",
        "[,,,,,,[,,,,,[,,[,,,,,,,,[",
        "[[[[[[[[,,[[[[,,[[[[,,[[[[",
        "[{,,,,,,,,,,,,,,,,,,,,,,,[",
        "[{,z,,,,,,,,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,,,,,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 16,
          "y": 0,
          "to": "silph_co_9f",
          "toX": 16,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 14,
          "y": 0,
          "to": "silph_co_7f",
          "toX": 16,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 11,
          "to": "silph_co_8f",
          "toX": 11,
          "toY": 10,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 15,
          "to": "silph_co_2f",
          "toX": 13,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 5,
          "to": "silph_co_2f",
          "toX": 27,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 9,
          "to": "silph_co_8f",
          "toX": 3,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_8f_silphco8f_rocket1",
          "style": "rocket",
          "x": 19,
          "y": 2,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_8f_silphco8f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 780,
            "party": [
              [
                26,
                "raticate"
              ],
              [
                26,
                "zubat"
              ],
              [
                26,
                "golbat"
              ],
              [
                26,
                "rattata"
              ]
            ],
            "preText": [
              "That's as far as",
              "you'll go!"
            ],
            "loseText": "Not enough grit!",
            "postText": [
              "If you don't turn",
              "back, I'll call",
              "for backup!"
            ]
          }
        },
        {
          "id": "silph_co_8f_silphco8f_scientist",
          "style": "scientist",
          "x": 10,
          "y": 2,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_8f_silphco8f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1450,
            "party": [
              [
                29,
                "grimer"
              ],
              [
                29,
                "electrode"
              ]
            ],
            "preText": [
              "You're causing us",
              "problems!"
            ],
            "loseText": "Huh? I lost?",
            "postText": [
              "So, what do you",
              "think of SILPH",
              "BUILDING's maze?"
            ]
          }
        },
        {
          "id": "silph_co_8f_silphco8f_rocket2",
          "style": "rocket",
          "x": 12,
          "y": 15,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_8f_silphco8f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "weezing"
              ],
              [
                28,
                "golbat"
              ],
              [
                28,
                "koffing"
              ]
            ],
            "preText": [
              "I am one of the 4",
              "ROCKET BROTHERS!"
            ],
            "loseText": "Whoo! Oh brothers!",
            "postText": [
              "I'll leave you up",
              "to my brothers!"
            ]
          }
        }
      ],
      "items": []
    },
    "silph_co_9f": {
      "name": "SILPH CO. 9F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[[[[[[[b[d[;[[[[[[[",
        "[,,,,,,,,,,[,,,,,,,,,,,,,[",
        "[,,,,,,,,,,[,,,,,,,,,,,,,[",
        "[,,,,,,,,z,[,,,,,,,,,,,,,[",
        "[,,[[[[[[[[[,,[[[[}}[[[,,[",
        "[,,[,,,,,,,[,,[,,,,,,,[,,[",
        "[,,[,,[[[[,[,,[,,,,,,,[{,[",
        "[,,[,,]]]],[,,[,,,[[,,[{,[",
        "[,,},,[[[[[[{,[,,,]],,[{,[",
        "[,,},,,,[,,[{,[,,,,,,,[{,[",
        "[,,[,,,,[,,[{,[[[[}}[[[[,[",
        "[,,[,,,,[,,[{,[,,,,,,,,[,[",
        "[,,[t,t,,,,},,[,[[[[,,,[,[",
        "[[[[t,t,,,,},,[,]][[,,,[,[",
        "[,t,t,t,[,,[,,[,,,[[,,,,,[",
        "[,t,t,t,[,,[,,[,,z]],,,,,[",
        "[,,,,,,,[,,[,,[,,,,,,,,,,[",
        "[[[[[[[[[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 14,
          "y": 0,
          "to": "silph_co_10f",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 0,
          "to": "silph_co_8f",
          "toX": 16,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 3,
          "to": "silph_co_3f",
          "toX": 3,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 17,
          "y": 15,
          "to": "silph_co_5f",
          "toX": 9,
          "toY": 16,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_9f_silphco9f_rocket1",
          "style": "rocket",
          "x": 2,
          "y": 4,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_9f_silphco9f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "drowzee"
              ],
              [
                28,
                "grimer"
              ],
              [
                28,
                "machop"
              ]
            ],
            "preText": [
              "Your POKéMON seem",
              "to adore you, kid!"
            ],
            "loseText": "Ghaaah!",
            "postText": [
              "If I had started",
              "as a trainer at",
              "your age..."
            ]
          }
        },
        {
          "id": "silph_co_9f_silphco9f_scientist",
          "style": "scientist",
          "x": 21,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "silph_co_9f_silphco9f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1400,
            "party": [
              [
                28,
                "voltorb"
              ],
              [
                28,
                "koffing"
              ],
              [
                28,
                "magneton"
              ]
            ],
            "preText": [
              "Your POKéMON have",
              "weak points! I",
              "can nail them!"
            ],
            "loseText": "You hammered me!",
            "postText": [
              "Exploiting weak",
              "spots does work!",
              "Think about",
              "element types!"
            ]
          }
        },
        {
          "id": "silph_co_9f_silphco9f_rocket2",
          "style": "rocket",
          "x": 13,
          "y": 16,
          "dir": "up",
          "sight": 3,
          "trainer": {
            "id": "silph_co_9f_silphco9f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 840,
            "party": [
              [
                28,
                "golbat"
              ],
              [
                28,
                "drowzee"
              ],
              [
                28,
                "hypno"
              ]
            ],
            "preText": [
              "I am one of the 4",
              "ROCKET BROTHERS!"
            ],
            "loseText": "Warg! Brothers, I lost!",
            "postText": [
              "My brothers will",
              "avenge me!"
            ]
          }
        },
        {
          "id": "silph9_nurse",
          "style": "nurse",
          "x": 3,
          "y": 14,
          "dir": "down",
          "onInteract": "nurse_heal"
        }
      ],
      "items": []
    },
    "silph_co_10f": {
      "name": "SILPH CO. 10F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[d[b[;[[[",
        "[,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,[",
        "[,,,,,,,,,,,,,,[",
        "[,,,,,,[[[,,[[[[",
        "[,,,,,,[,,,,,,,[",
        "[,,,,,,[{,,,,,,[",
        "[,,,,,,[{,,,,z,[",
        "[[[,,[[[[[}}[[[[",
        "[,,,,,,[,,,,,,,[",
        "[,tttt,[,,,,[[,[",
        "[,ttti,[,z,,[[,[",
        "[,ittt,[,,[[]],[",
        "[,tttt,[,,[[,,,[",
        "[,t,it,[,,]],,,[",
        "[,,,tt,[,,,,,z,[",
        "[,,,,,,[,,,,,,,[",
        "[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 8,
          "y": 0,
          "to": "silph_co_9f",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 0,
          "to": "silph_co_11f",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 11,
          "to": "silph_co_4f",
          "toX": 11,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 15,
          "to": "silph_co_4f",
          "toX": 3,
          "toY": 16,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 7,
          "to": "silph_co_4f",
          "toX": 17,
          "toY": 12,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_co_10f_silphco10f_rocket",
          "style": "rocket",
          "x": 1,
          "y": 9,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "silph_co_10f_silphco10f_rocket",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 990,
            "party": [
              [
                33,
                "machoke"
              ]
            ],
            "preText": [
              "Welcome to the",
              "10F! So good of",
              "you to join me!"
            ],
            "loseText": "I'm stunned!",
            "postText": [
              "Nice try, but the",
              "boardroom is up",
              "one more floor!"
            ]
          }
        },
        {
          "id": "silph_co_10f_silphco10f_scientist",
          "style": "scientist",
          "x": 10,
          "y": 2,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "silph_co_10f_silphco10f_scientist",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1450,
            "party": [
              [
                29,
                "magnemite"
              ],
              [
                29,
                "koffing"
              ]
            ],
            "preText": [
              "Enough of your",
              "silly games!"
            ],
            "loseText": "No continues left!",
            "postText": [
              "Are you satisfied",
              "with beating me?",
              "Then go on home!"
            ]
          }
        }
      ],
      "items": [
        {
          "id": "silph10_tm",
          "x": 2,
          "y": 12,
          "item": "tm26",
          "qty": 1
        },
        {
          "id": "silph10_candy",
          "x": 4,
          "y": 14,
          "item": "rarecandy",
          "qty": 1
        },
        {
          "id": "silph10_carbos",
          "x": 5,
          "y": 11,
          "item": "carbos",
          "qty": 1
        }
      ]
    },
    "silph_co_11f": {
      "name": "SILPH CO. 11F",
      "music": "town",
      "indoor": true,
      "grid": [
        "[[[[[[[[[d[[[;[[[[",
        "[,,,[,,,,,,,,,,,[[",
        "[,,z[,,,,,,,,,,,[[",
        "[,,,[[[[[[[[[[,,[[",
        "[,,,[[tttttt[[,,[[",
        "[,,,[,,,,,,,,[,,[[",
        "[,,,[,tttt,,,[,,[[",
        "[,,,[,tttt,,,[,,[[",
        "[,,,[,tttt,,,[,,[[",
        "[,,,[,,,,,,,,[,,[[",
        "[,,,[,,,,,,,,[,,[[",
        "[,,,[,,,,,,,,[,,[[",
        "[,,,[,,,,,[[,[,,[[",
        "[,,,[[,,[,,,,[,,[[",
        "[,,,,,,,[,,,,[,,[[",
        "[,,,,,,,[,,,,[,,[[",
        "[,,,,,,,[,,,,[,,[[",
        "[[[[[[[[[[[[[[[[[["
      ],
      "warps": [
        {
          "x": 9,
          "y": 0,
          "to": "silph_co_10f",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 2,
          "to": "silph_co_7f",
          "toX": 5,
          "toY": 8,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_president",
          "style": "chairman",
          "x": 7,
          "y": 5,
          "dir": "down",
          "onInteract": "silph_president"
        },
        {
          "id": "silph_beauty",
          "style": "beauty",
          "x": 10,
          "y": 5,
          "dir": "down",
          "text": [
            "SECRETARY: Thank",
            "you for rescuing",
            "all of us!",
            "We admire your",
            "courage."
          ]
        },
        {
          "id": "silph_giovanni",
          "style": "giovanni",
          "x": 6,
          "y": 9,
          "dir": "down",
          "onInteract": "silph_giovanni",
          "hideFlag": "silphSaved"
        },
        {
          "id": "silph11_silphco11f_rocket1",
          "style": "rocket",
          "x": 3,
          "y": 16,
          "dir": "up",
          "sight": 3,
          "hideFlag": "silphSaved",
          "trainer": {
            "id": "silph11_silphco11f_rocket1",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 960,
            "party": [
              [
                32,
                "cubone"
              ],
              [
                32,
                "drowzee"
              ],
              [
                32,
                "marowak"
              ]
            ],
            "preText": [
              "Stop right there!",
              "Don't you move!"
            ],
            "loseText": "Don't... Please!",
            "postText": [
              "So, you want to",
              "see my BOSS?"
            ]
          }
        },
        {
          "id": "silph11_silphco11f_rocket2",
          "style": "rocket",
          "x": 15,
          "y": 9,
          "dir": "up",
          "sight": 3,
          "hideFlag": "silphSaved",
          "trainer": {
            "id": "silph11_silphco11f_rocket2",
            "name": "ROCKET",
            "portrait": "rocket",
            "prize": 750,
            "party": [
              [
                25,
                "rattata"
              ],
              [
                25,
                "rattata"
              ],
              [
                25,
                "zubat"
              ],
              [
                25,
                "rattata"
              ],
              [
                25,
                "ekans"
              ]
            ],
            "preText": [
              "Halt! Do you have",
              "an appointment",
              "with my BOSS?"
            ],
            "loseText": "Gaah! Demolished!",
            "postText": [
              "Watch your step,",
              "my BOSS likes his",
              "POKéMON tough!"
            ]
          }
        }
      ],
      "items": []
    },
    "silph_elevator": {
      "name": "ELEVATOR",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#;;;;;;#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "###mm###"
      ],
      "warps": [
        {
          "x": 3,
          "y": 5,
          "to": "silph_co_1f",
          "toX": 20,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "silph_co_1f",
          "toX": 20,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "silph_elev_panel",
          "style": "clerk",
          "x": 3,
          "y": 3,
          "dir": "down",
          "onInteract": "silph_elevator"
        }
      ]
    },
    "saffron_city": {
      "name": "SAFFRON CITY",
      "music": "town",
      "indoor": false,
      "grid": [
        "...........T......pppp''''''''------pppp",
        "TTTTTTTTTTTTTTTTTTpppp''''''''----------",
        "T.pppppppppppppppppppp````````wwwwwwwwww",
        "T.HHHHHHHHHHHHpppppppp````D```SSSSDYSSSS",
        "T.wwwwHHHHwwwwpppppppppppppppppppppppp.T",
        "T.WWWWwDWwWWWW===!==pppp===!==pp===!==.T",
        "T.pppppppppppppppppppppppppppppppppppp.T",
        "T.pppppppppppppppppppppppppppppppppppp.T",
        "T.ppppppppppppppppppppppBBBBpppppppppp.T",
        "T.ppBBBBBBBBBBBBppppppppBBBBHHHHHHHHpp.T",
        "..ppwwwwwwwwBBBB\"\"\"\"\"\"\"\"wwwwwwwwwwwwpp.T",
        "..ppWWWWWWWWwDWw\"\"\"\"\"\"\"\"WKkwWWWWWWWWpp.T",
        "..pppppppppppppp))))))))pppppppppppppp.T",
        "..pppppppppppppp))))))))pppppppppppppp.T",
        "..ppssssssssssss))))))))sssssssssssspp.T",
        "..ppssssssssssss))))))))sssssssssssspp.T",
        "ppppppMMMMMMMMpp))))))))MMMMMMMMMMMMpppp",
        "ppppppMMMMMMMMpp))))))))MMMMMMMMMMMMpppp",
        "ppppppwwwwwwwwpp))))))))wwwwwwwwwwwwpppp",
        "=!ppppwwwwwwwwpp))))))))wwwwwwwwwwwwpp=!",
        "..ppppwwwwwwwwpp))))))))wwwwwwwwwwwwpp.T",
        "..pp=!SSSSSSSS=!||D|||||SSSSSSSSSSSSpp.T",
        "..pppppppppppppppppppppppppppppppppppp.T",
        "..pppppppppppppppppppppppppppppppppppp.T",
        "T.ppsssssssssssssssssssssssssssssssspp.T",
        "T.ppsssssssssssssssssssssssssssssssspp.T",
        "T.ppppppRRRRpppppppppppppppp''''pppppp.T",
        "T.ppHHHHRRRRHHHHHHHHHHHHpppp''''HHHHpp.T",
        "T.ppwwwwwwwwwwwwwwwwwwwwppppwwwwwwwwpp.T",
        "T.ppWWWWWCcwWWWWWWWWWWWW===!WDWWWWWWpp.T",
        "T.pppppppppppppppppppppppppppppppppppp.T",
        "T.pppppppppppppppppppppppppppppppppppp.T",
        "&&&&pppppppppppppppppppppppppppppppp&&&&",
        "&&&&MMMMMMMMMMMMMMMMppppMMMMMMMMMMMM&&&&",
        "wwwwwwwwwwwwwwwwwwww..ppwwwwwwwwwwwwwwww",
        "WWWWWWWWWWWWWWWWWWWW..==WWWWWWWWWWWWWWWW"
      ],
      "warps": [
        {
          "x": 18,
          "y": 0,
          "to": "route_5_gate",
          "toX": 3,
          "toY": 4,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 0,
          "to": "route_5_gate",
          "toX": 4,
          "toY": 4,
          "dir": "up"
        },
        {
          "x": 20,
          "y": 35,
          "to": "route_6_gate",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 35,
          "to": "route_6_gate",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 0,
          "y": 18,
          "to": "route_7_gate",
          "toX": 6,
          "toY": 2,
          "dir": "left"
        },
        {
          "x": 39,
          "y": 18,
          "to": "route_8_gate",
          "toX": 1,
          "toY": 2,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 19,
          "to": "route_7_gate",
          "toX": 6,
          "toY": 3,
          "dir": "left"
        },
        {
          "x": 39,
          "y": 19,
          "to": "route_8_gate",
          "toX": 1,
          "toY": 3,
          "dir": "right"
        },
        {
          "x": 26,
          "y": 3,
          "to": "fighting_dojo",
          "toX": 4,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 34,
          "y": 3,
          "to": "saffron_gym",
          "toX": 8,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 21,
          "to": "silph_co_1f",
          "toX": 10,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 29,
          "to": "saffron_pokecenter",
          "toX": 6,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 25,
          "y": 11,
          "to": "saffron_mart",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [
        {
          "x": 17,
          "y": 5,
          "text": [
            "SAFFRON CITY",
            "Shining, Golden",
            "Land of Commerce"
          ]
        },
        {
          "x": 27,
          "y": 5,
          "text": [
            "FIGHTING DOJO"
          ]
        },
        {
          "x": 35,
          "y": 5,
          "text": [
            "SAFFRON CITY",
            "POKéMON GYM",
            "LEADER: SABRINA"
          ]
        },
        {
          "x": 15,
          "y": 21,
          "text": [
            "SILPH CO.",
            "OFFICE BUILDING"
          ]
        }
      ],
      "npcs": [
        {
          "id": "saffron_rocket_0",
          "style": "rocket",
          "x": 7,
          "y": 6,
          "dir": "down",
          "hideFlag": "silphSaved",
          "text": [
            "What do you want? Get lost!"
          ]
        },
        {
          "id": "saffron_rocket_1",
          "style": "rocket",
          "x": 20,
          "y": 8,
          "dir": "left",
          "hideFlag": "silphSaved",
          "text": [
            "BOSS said he'll take this town!"
          ]
        },
        {
          "id": "saffron_rocket_2",
          "style": "rocket",
          "x": 34,
          "y": 4,
          "dir": "down",
          "hideFlag": "silphSaved",
          "text": [
            "Get out of the way!"
          ]
        },
        {
          "id": "saffron_rocket_3",
          "style": "rocket",
          "x": 13,
          "y": 12,
          "dir": "down",
          "hideFlag": "silphSaved",
          "text": [
            "SAFFRON belongs to TEAM ROCKET!"
          ]
        },
        {
          "id": "saffron_rocket_4",
          "style": "rocket",
          "x": 11,
          "y": 25,
          "dir": "left",
          "hideFlag": "silphSaved",
          "text": [
            "Being evil makes me feel so alive!"
          ]
        },
        {
          "id": "saffron_rocket_5",
          "style": "rocket",
          "x": 32,
          "y": 13,
          "dir": "left",
          "hideFlag": "silphSaved",
          "text": [
            "Ow! Watch where you're walking!"
          ]
        },
        {
          "id": "saffron_rocket_6",
          "style": "rocket",
          "x": 18,
          "y": 30,
          "dir": "left",
          "hideFlag": "silphSaved",
          "text": [
            "With SILPH under control, we can exploit POKéMON around the world!"
          ]
        },
        {
          "id": "saffron_rocket_7",
          "style": "rocket",
          "x": 18,
          "y": 22,
          "dir": "down",
          "hideFlag": "silphSaved",
          "text": [
            "I'm a security guard.",
            "Suspicious kids I don't allow in!"
          ]
        },
        {
          "id": "saffron_rocket_8",
          "style": "rocket",
          "x": 19,
          "y": 22,
          "dir": "down",
          "hideFlag": "silphSaved",
          "text": [
            "... Snore...",
            "Hah! He's taking a snooze!"
          ]
        }
      ],
      "items": []
    },
    "fighting_dojo": {
      "name": "FIGHTING DOJO",
      "music": "gym",
      "indoor": true,
      "grid": [
        "##########",
        ",##,ii,##,",
        ",##,,,,##,",
        ",##,,,,##,",
        ",#,,,,,,#,",
        ",#,,,,,,#,",
        ",#,,,,,,#,",
        ",#,,,,,,#,",
        ",##,,,,##,",
        ",##,,,,##,",
        ",#,,,,,,#,",
        "####mm####"
      ],
      "warps": [
        {
          "x": 4,
          "y": 11,
          "to": "saffron_city",
          "toX": 26,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 11,
          "to": "saffron_city",
          "toX": 26,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dojo_master",
          "style": "hiker",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "dojo_master"
        },
        {
          "id": "dojo_fightingdojo_blackbelt1",
          "style": "hiker",
          "x": 3,
          "y": 4,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "dojo_fightingdojo_blackbelt1",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 775,
            "party": [
              [
                31,
                "mankey"
              ],
              [
                31,
                "mankey"
              ],
              [
                31,
                "primeape"
              ]
            ],
            "preText": [
              "Hoargh! Take your",
              "shoes off!"
            ],
            "loseText": "I give up!",
            "postText": [
              "You wait 'til you",
              "see our Master!",
              "I'm a small fry",
              "compared to him!"
            ]
          }
        },
        {
          "id": "dojo_fightingdojo_blackbelt2",
          "style": "hiker",
          "x": 3,
          "y": 6,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "dojo_fightingdojo_blackbelt2",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 800,
            "party": [
              [
                32,
                "machop"
              ],
              [
                32,
                "machoke"
              ]
            ],
            "preText": [
              "I hear you're",
              "good! Show me!"
            ],
            "loseText": "Judge! 1 point!",
            "postText": [
              "Our Master is a",
              "pro fighter!"
            ]
          }
        },
        {
          "id": "dojo_fightingdojo_blackbelt3",
          "style": "hiker",
          "x": 5,
          "y": 5,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "dojo_fightingdojo_blackbelt3",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 900,
            "party": [
              [
                36,
                "primeape"
              ]
            ],
            "preText": [
              "Nothing tough",
              "frightens me!",
              "I break boulders",
              "for training!"
            ],
            "loseText": "Yow! Stubbed fingers!",
            "postText": [
              "The only thing",
              "that frightens us",
              "is psychic power!"
            ]
          }
        },
        {
          "id": "dojo_fightingdojo_blackbelt4",
          "style": "hiker",
          "x": 5,
          "y": 7,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "dojo_fightingdojo_blackbelt4",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 775,
            "party": [
              [
                31,
                "machop"
              ],
              [
                31,
                "mankey"
              ],
              [
                31,
                "primeape"
              ]
            ],
            "preText": [
              "Hoohah!",
              "You're trespassing",
              "in our FIGHTING",
              "DOJO!"
            ],
            "loseText": "Oof! I give up!",
            "postText": [
              "The prime fighters",
              "across the land",
              "train here."
            ]
          }
        }
      ],
      "items": [],
      "giftBalls": [
        {
          "x": 4,
          "y": 1,
          "species": "hitmonlee"
        },
        {
          "x": 5,
          "y": 1,
          "species": "hitmonchan"
        }
      ]
    },
    "saffron_gym": {
      "name": "SAFFRON GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "[[[[[[[[[[[[[[[[[[[[",
        ",,,,,,[,,,,,,[,,,,,,",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,,z,z,[,z,,,z",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,,z,z,[,z,,,z",
        "[[[[[[[[[[[[[[[[[[[[",
        ",,,,,,[,,,,,,[,,,,,,",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,,,,,,[,z,,,z",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,,,,z,[,z,,,z",
        "[[[[[[[[[[[[[[[[[[[[",
        ",,,,,,[,,,,,,[,,,,,,",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,,A,z,[,z,,,z",
        ",,,,,,[,,,,,,[,,,,,,",
        ",z,,,z[,mm,,,[,z,,,z"
      ],
      "warps": [
        {
          "x": 8,
          "y": 17,
          "to": "saffron_city",
          "toX": 34,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 17,
          "to": "saffron_city",
          "toX": 34,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 3,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 3,
          "to": "saffron_gym",
          "toX": 11,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 1,
          "y": 5,
          "to": "saffron_gym",
          "toX": 11,
          "toY": 11,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 5,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 11,
          "dir": "down",
          "pad": true
        },
        {
          "x": 1,
          "y": 9,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 11,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 9,
          "to": "saffron_gym",
          "toX": 9,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 1,
          "y": 11,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 11,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 17,
          "dir": "down",
          "pad": true
        },
        {
          "x": 1,
          "y": 15,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 15,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 17,
          "dir": "down",
          "pad": true
        },
        {
          "x": 1,
          "y": 17,
          "to": "saffron_gym",
          "toX": 11,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 5,
          "y": 17,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 11,
          "dir": "down",
          "pad": true
        },
        {
          "x": 9,
          "y": 3,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 11,
          "dir": "down",
          "pad": true
        },
        {
          "x": 11,
          "y": 3,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 9,
          "y": 5,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 9,
          "dir": "down",
          "pad": true
        },
        {
          "x": 11,
          "y": 5,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 17,
          "dir": "down",
          "pad": true
        },
        {
          "x": 11,
          "y": 11,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 5,
          "dir": "down",
          "pad": true
        },
        {
          "x": 11,
          "y": 15,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 17,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 3,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 9,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 3,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 15,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 5,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 5,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 15,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 9,
          "to": "saffron_gym",
          "toX": 15,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 9,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 15,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 11,
          "to": "saffron_gym",
          "toX": 9,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 11,
          "to": "saffron_gym",
          "toX": 1,
          "toY": 9,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 15,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 3,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 15,
          "to": "saffron_gym",
          "toX": 19,
          "toY": 9,
          "dir": "down",
          "pad": true
        },
        {
          "x": 15,
          "y": 17,
          "to": "saffron_gym",
          "toX": 5,
          "toY": 15,
          "dir": "down",
          "pad": true
        },
        {
          "x": 19,
          "y": 17,
          "to": "saffron_gym",
          "toX": 11,
          "toY": 15,
          "dir": "down",
          "pad": true
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "sabrina",
          "style": "girl",
          "x": 9,
          "y": 8,
          "dir": "down",
          "onInteract": "sabrina"
        },
        {
          "id": "saffron_guide",
          "style": "guide",
          "x": 10,
          "y": 15,
          "dir": "down",
          "text": [
            "Yo! Champ in",
            "making!",
            "SABRINA's POKéMON",
            "use psychic power",
            "instead of force!",
            "Fighting POKéMON",
            "are weak against",
            "psychic POKéMON!",
            "They get creamed",
            "before they can",
            "even aim a punch!"
          ]
        },
        {
          "id": "sgym_saffrongym_channeler1",
          "style": "channeler",
          "x": 10,
          "y": 1,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_channeler1",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 1020,
            "party": [
              [
                34,
                "gastly"
              ],
              [
                34,
                "haunter"
              ]
            ],
            "preText": [
              "SABRINA is younger",
              "than I, but I",
              "respect her!"
            ],
            "loseText": "Not good enough!",
            "postText": [
              "In a battle of",
              "equals, the one",
              "with the stronger",
              "will wins!",
              "If you wish",
              "to beat SABRINA,",
              "focus on winning!"
            ]
          }
        },
        {
          "id": "sgym_saffrongym_youngster1",
          "style": "youngster",
          "x": 17,
          "y": 1,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_youngster1",
            "name": "PSYCHIC",
            "portrait": "youngster",
            "prize": 620,
            "party": [
              [
                31,
                "kadabra"
              ],
              [
                31,
                "slowpoke"
              ],
              [
                31,
                "mrmime"
              ],
              [
                31,
                "kadabra"
              ]
            ],
            "preText": [
              "Does our unseen",
              "power scare you?"
            ],
            "loseText": "I never foresaw this!",
            "postText": [
              "Psychic POKéMON",
              "fear only ghosts",
              "and bugs!"
            ]
          }
        },
        {
          "id": "sgym_saffrongym_channeler2",
          "style": "channeler",
          "x": 3,
          "y": 7,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_channeler2",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 1140,
            "party": [
              [
                38,
                "haunter"
              ]
            ],
            "preText": [
              "POKéMON take on",
              "the appearance of",
              "their trainers.",
              "Your POKéMON must",
              "be tough, then!"
            ],
            "loseText": "I knew it!",
            "postText": [
              "I must teach",
              "better techniques",
              "to my POKéMON!"
            ]
          }
        },
        {
          "id": "sgym_saffrongym_youngster2",
          "style": "youngster",
          "x": 17,
          "y": 7,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_youngster2",
            "name": "PSYCHIC",
            "portrait": "youngster",
            "prize": 680,
            "party": [
              [
                34,
                "mrmime"
              ],
              [
                34,
                "kadabra"
              ]
            ],
            "preText": [
              "You know that",
              "power alone isn't",
              "enough!"
            ],
            "loseText": "I don't believe this!",
            "postText": [
              "SABRINA just wiped",
              "out the KARATE",
              "MASTER next door!"
            ]
          }
        },
        {
          "id": "sgym_saffrongym_channeler3",
          "style": "channeler",
          "x": 3,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_channeler3",
            "name": "CHANNELER",
            "portrait": "channeler",
            "prize": 990,
            "party": [
              [
                33,
                "gastly"
              ],
              [
                33,
                "gastly"
              ],
              [
                33,
                "haunter"
              ]
            ],
            "preText": [
              "You and I, our",
              "POKéMON shall",
              "fight!"
            ],
            "loseText": "I lost after all!",
            "postText": [
              "I knew that this",
              "was going to take",
              "place."
            ]
          }
        },
        {
          "id": "sgym_saffrongym_youngster3",
          "style": "youngster",
          "x": 17,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_youngster3",
            "name": "PSYCHIC",
            "portrait": "youngster",
            "prize": 660,
            "party": [
              [
                33,
                "slowpoke"
              ],
              [
                33,
                "slowpoke"
              ],
              [
                33,
                "slowbro"
              ]
            ],
            "preText": [
              "SABRINA is young,",
              "but she's also",
              "our LEADER!",
              "You won't reach",
              "her easily!"
            ],
            "loseText": "I lost my concentration!",
            "postText": [
              "There used to be",
              "2 POKéMON GYMs in",
              "SAFFRON.",
              "The FIGHTING DOJO",
              "next door lost",
              "its GYM status",
              "when we went and",
              "creamed them!"
            ]
          }
        },
        {
          "id": "sgym_saffrongym_youngster4",
          "style": "youngster",
          "x": 3,
          "y": 1,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "sgym_saffrongym_youngster4",
            "name": "PSYCHIC",
            "portrait": "youngster",
            "prize": 760,
            "party": [
              [
                38,
                "slowbro"
              ]
            ],
            "preText": [
              "SAFFRON POKéMON",
              "GYM is famous for",
              "its psychics!",
              "You want to see",
              "SABRINA!",
              "I can tell!"
            ],
            "loseText": "Arrrgh!",
            "postText": [
              "That's right! I",
              "used telepathy to",
              "read your mind!"
            ]
          }
        }
      ],
      "items": []
    },
    "celadon_dept_3f": {
      "name": "CELADON DEPT. STORE 3F",
      "music": "town",
      "indoor": true,
      "grid": [
        "####################",
        "#;##########d,##d,##",
        ",,,,,,,,,,,,,,,,,,##",
        ",,,,,,,,,,,,,,,,,,,,",
        ",,####,#,,,,########",
        ",,#,#,,,,,,,,#,,,,,,",
        ",,####,#,,,,,#,,####",
        ",,#,#,,,,,,,,#,,####"
      ],
      "warps": [
        {
          "x": 12,
          "y": 1,
          "to": "celadon_dept_4f",
          "toX": 12,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 1,
          "to": "celadon_dept_2f",
          "toX": 7,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 1,
          "to": "celadon_dept_elevator",
          "toX": 2,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept3_clerk",
          "style": "clerk",
          "x": 16,
          "y": 5,
          "dir": "left",
          "onInteract": "dept3_tm18"
        },
        {
          "id": "dept3_kid",
          "style": "youngster",
          "x": 11,
          "y": 6,
          "dir": "right",
          "text": [
            "Captured POKéMON",
            "are registered",
            "with an ID No.",
            "and OT, the name",
            "of the Original",
            "Trainer that",
            "caught it!"
          ]
        }
      ],
      "items": []
    },
    "celadon_dept_4f": {
      "name": "CELADON DEPT. STORE 4F",
      "music": "town",
      "indoor": true,
      "grid": [
        "####################",
        "#;##########d,##d,##",
        ",,,,,,,,,,,,,,,,,,,,",
        ",,########,,######,,",
        ",,########,,######,,",
        ",,,,,,,,,,,,,,,,,,,,",
        "##########,,######,,",
        ",,,,,,,,#,,,######,,"
      ],
      "warps": [
        {
          "x": 12,
          "y": 1,
          "to": "celadon_dept_5f",
          "toX": 12,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 1,
          "to": "celadon_dept_3f",
          "toX": 16,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 1,
          "to": "celadon_dept_elevator",
          "toX": 2,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept4_clerk",
          "style": "clerk",
          "x": 5,
          "y": 7,
          "dir": "down",
          "onInteract": "dept4_mart"
        }
      ],
      "items": []
    },
    "celadon_dept_5f": {
      "name": "CELADON DEPT. STORE 5F",
      "music": "town",
      "indoor": true,
      "grid": [
        "####################",
        "#;##########d,##d,##",
        ",,,,,##,,,,,,,,,,,,,",
        ",,,,,##,,,####,,####",
        ",,,,####,,####,,####",
        ",,,,,,,,,,,,,,,,,,,,",
        ",,,,,,,,,,####,,####",
        ",,,,,,,,,,####,,####"
      ],
      "warps": [
        {
          "x": 12,
          "y": 1,
          "to": "celadon_dept_roof",
          "toX": 3,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 16,
          "y": 1,
          "to": "celadon_dept_4f",
          "toX": 16,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 1,
          "to": "celadon_dept_elevator",
          "toX": 2,
          "toY": 3,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept5_clerk1",
          "style": "clerk",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "dept5_mart_a"
        },
        {
          "id": "dept5_clerk2",
          "style": "clerk",
          "x": 6,
          "y": 3,
          "dir": "down",
          "onInteract": "dept5_mart_b"
        }
      ],
      "items": []
    },
    "celadon_dept_elevator": {
      "name": "ELEVATOR",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#;;;;;;#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "###mm###"
      ],
      "warps": [
        {
          "x": 3,
          "y": 5,
          "to": "celadon_dept_1f",
          "toX": 5,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "celadon_dept_1f",
          "toX": 6,
          "toY": 2,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "dept_elev",
          "style": "clerk",
          "x": 2,
          "y": 3,
          "dir": "down",
          "onInteract": "dept_elevator"
        }
      ]
    },
    "celadon_prize_room": {
      "name": "PRIZE EXCHANGE",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "##########",
        "##########",
        "#,#,#,#,#,",
        "#,#,#,#,#,",
        "#,#,#,#,#,",
        "#####,####",
        "####mm####"
      ],
      "warps": [
        {
          "x": 4,
          "y": 7,
          "to": "celadon_city",
          "toX": 33,
          "toY": 20,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 7,
          "to": "celadon_city",
          "toX": 33,
          "toY": 20,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 2,
          "y": 2,
          "onInteract": "prize_vendor_1"
        },
        {
          "x": 4,
          "y": 2,
          "onInteract": "prize_vendor_2"
        },
        {
          "x": 6,
          "y": 2,
          "onInteract": "prize_vendor_3"
        }
      ],
      "npcs": [
        {
          "id": "prize_bald",
          "style": "oldman",
          "x": 1,
          "y": 4,
          "dir": "down",
          "text": [
            "I sure do fancy",
            "that PORYGON!",
            "But, it's hard to",
            "win at slots!"
          ]
        },
        {
          "id": "prize_gambler",
          "style": "gentleman",
          "x": 7,
          "y": 3,
          "dir": "left",
          "text": [
            "I had a major",
            "haul today!"
          ]
        }
      ],
      "items": []
    },
    "route_12": {
      "name": "ROUTE 12",
      "music": "route",
      "indoor": false,
      "grid": [
        "OOOOOOOOpp=OOOOOOOOO",
        "OOOOOOOOpp=OOOOOOOOO",
        "OOOOOOOOpp=OOOOOOOOO",
        "OOOOLLLOppLLLLLLLLLL",
        "OOOO~~~~OO~~~~~T~~~~",
        "OOOO~~~~OO~~~~~T~~~~",
        "OOOO~~~~OO~~~~~T~~~~",
        "OOOO~~~~OO~~~~~TTTTT",
        "OOOO~~~~OO~~~~~~~~~T",
        "OOOO~~~~OO~~~~~~~~~T",
        "OOOOOOOOppOO~~~~~~~T",
        "OOOOOOOOppOO~~~~~~~T",
        "OOOOOO~~~~OOppOOOO~T",
        "OOOOOO~~~~OOp!OOOO~T",
        "OOOOOO~~~~OO~~~~~~~T",
        "OOOOOO~~~~OO~~~~~~~T",
        "OOOOOO~~&&&&&&~~~~~T",
        "OOOOOO~~&&&&&&~~~~~T",
        "OOOO~~~~wwwwww~~~~~T",
        "OOOO~~~~wwwwww~~~~~T",
        "OOOO~~~~wwwwww~~~~~T",
        "OOOOTTTTWWDWWWTTTTTT",
        "OOOO~~~~~~OO~~~~~~~T",
        "OOOO~~~~~~OO~~~~~~~T",
        "OOOO~~~~~~OO~~~~~~~T",
        "OOOO~~~~~~OO~~~~~~~T",
        "OOOOOOOOOOppOOOO~~~T",
        "OOOOOOOOOOppOOOO~~~T",
        "OOOO~~~~~~~~~~OO~~~T",
        "OOOO~~~~~~~~~~OO~~~T",
        "OOOOOO~~~~OOOOOO~~~T",
        "OOOOOO~~~~OOOOOO~~~T",
        "OOOOOO~~~~OO~~~~~~~T",
        "OOOOOO~~~~OO~~~~~~~T",
        "OOOOppOOOOOO~~OO~~~T",
        "OOOOppOOOOOO~~iO~~~T",
        "OOOOOO~~~~~~~~OO~~~T",
        "LLLOOO~~~~~~~~OO~~~T",
        "TTTTOO~~~~~~~~~~~~~T",
        "TTTTOO~~~~~~~~~~~~~T",
        "TTTTppOOppOOOOOO~~~T",
        "TTTTppOOppOOOOOO~~~T",
        "TTTTOO~~OO~~~~~~~~~T",
        "TTTTOO~~OO~~~~~~~~~T",
        "TTTT~~~~OOOOOO~~~~~T",
        "TTTT~~~~OOOOOO~~~~~T",
        "TTTT~~~~~~~~ppOO~~~T",
        "TTTT~~~~~~~~ppOO~~~T",
        "TTTTOOOOOO~~OO~~~~~T",
        "TTTTOOOOOO~~OO~~~~~T",
        "TTTTOO~~OO~~OOOO~~~T",
        "TTTTOO~~OO~~OOOO~~~T",
        "TTTTOO~~OOOOppOO~~~T",
        "TTTTOO~~OOOOppOO~~~T",
        "TTTTOO~~~~~~~~~~~~~T",
        "TTTTOO~~~~~~~~~~~~~T",
        "TTTTOOOOOOppOOOO~~~T",
        "TTTTOOOOOOppOOOO~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        ".T.TTTTTTTOO~~~~~~~T",
        "....pppppppp~~~~~~~T",
        "T.T.TTTTTTp!~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "TTTT~~~~~~OO~~~~~~~T",
        "...T~~~~~~OOOOOO~~~T",
        "...T~~~~~~OOOOOO~~~T",
        "...T~~~~~~~~~~OO~~~T",
        "...T~~~~~~~~~~OO~~~T",
        "...TOOppppRRRRpp~~~T",
        "...TOOppppWDWWpp~~~T",
        "...TOOpppppppppp~~~T",
        "...TOO==========~~~T",
        "...TOO~~~~~~~~~~~~~T",
        "...TOO~~~~~~~~~~~~~T",
        "...TOOOOOOppOO~~~~~T",
        "...TOOOOOOppOO~~~~~T",
        "...T~~~~~~OO~~~~~~~T",
        "...T~~~~~~OO~~~~~~~T",
        "...TTTTT~~OO~~~~~~~T",
        "...T...T~~OO~~~~~~~T",
        "...T...JOOOO~~~~~~~T",
        "...T.iT.OOOO~~~~~~~T",
        "...TTT..~~ppOOOO~~~T",
        "...T....~~ppOOOO~~~T",
        "...TOOOOOOOO~~~~~~~T",
        "...TOOOOOOOO~~~~~~~T",
        "...T~~~~~~OOOOOO~~~T",
        "...T~~~~~~OOOOOO~~~T",
        "...T~~~~~~~~~~OO~~~T",
        "...T~~~~~~~~~~OO~~~T",
        "...TTTTT??OOppOO~~~T",
        "...T....??OOppOO~~~T",
        "...Tgggg.T~~OO~~~~~T",
        "...Tgggg.T~~OO~~~~~T",
        "...Tgggg.T~~OO~~~~~T",
        "...Tgggg.T~~OO~~~~~T",
        "...Tgggg.TOOpp~~~~~T",
        "...Tgggg.TOOpp~~~~~T",
        "...Tgggg.TOO~~~~~~~T",
        "...Tgggg.TOO~~~~~~~T"
      ],
      "warps": [
        {
          "x": 8,
          "y": 0,
          "to": "lavender_town",
          "toX": 8,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "lavender_town",
          "toX": 9,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 107,
          "to": "route_13",
          "toX": 0,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 107,
          "to": "route_13",
          "toX": 1,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 2,
          "y": 107,
          "to": "route_13",
          "toX": 2,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 107,
          "to": "route_13",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 107,
          "to": "route_13",
          "toX": 5,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 107,
          "to": "route_13",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 107,
          "to": "route_13",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 107,
          "to": "route_13",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "snorlax_r12",
          "style": "snorlax",
          "x": 10,
          "y": 62,
          "dir": "down",
          "onInteract": "snorlax",
          "hideFlag": "snorlaxR12Gone"
        }
      ],
      "items": [
        {
          "id": "r12_tm",
          "x": 14,
          "y": 35,
          "item": "tm16",
          "qty": 1
        },
        {
          "id": "r12_iron",
          "x": 5,
          "y": 89,
          "item": "iron",
          "qty": 1
        }
      ]
    },
    "route_13": {
      "name": "ROUTE 13",
      "music": "route",
      "indoor": false,
      "grid": [
        "ppppppppppppppppppppppppppppppppppppTTTTTTTTTTTTTTOO~~~~~~~T",
        "ppppppppppppppppppppppppppppppppppTTTTTTTTTTTTTTTTOO~~~~~~~T",
        "ppppppppppppppppppppppppppppppppppTTTTTTTTTTTTTTTTOO~~~~~~~T",
        "==================================TT............TTOO~~~~~~~T",
        "pppppppppppppppppppppppppp=ppppppp=...gggggggggg.TOO~~~~~~~T",
        "============pppp========pp=p=====!TT..gggggggggg.TOO~~~~~~~T",
        "pppppppppppppppp=pppppppppppppppppTTT.gggggggggg.TOO~~~~~~~T",
        "==========pp=====p==============ppTTT.gggggggggg.TOO~~~~~~~T",
        "pppppppppppp=ppppppppppppppp=pppppTTTT..........TTOO~~~~~~~T",
        "====pp=======p============pp=p==ppTTTTTTTTTTTTTTTTOO~~~~~~~T",
        "pppppp=ppppppppppppppppp=pppppppppppOOOOOOOOOOOOOOOO~~~~~~~T",
        "=======ppp============pp=p=====!==ppOOOOOOOOOOOOOOOO~~~~~~~T",
        "=ppppppppppppppp=ppppppppppppppppppp~~~~~~~~~~~~~~~~~~~~~~~T",
        "=p====pp=======!=p==================~~~~~~~~~~~~~~~~~~~~~~~T",
        "TTTTTTTTTTTTTTTTTT~~~~~~~~~~~~~~~~~T~~~~~~~~~~~~~~~~~~~~~~~T",
        "TTTT..............~~~~~~~~~~~~~~~~~T~~~~~~~~~~~~~~~~~~~~~~~T",
        "TTTT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T~~~~~~~~~~~~~~~~~~~~~~~T",
        "TTTT~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TTTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 0,
          "y": 0,
          "to": "route_12",
          "toX": 0,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 1,
          "y": 0,
          "to": "route_12",
          "toX": 1,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 2,
          "y": 0,
          "to": "route_12",
          "toX": 2,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "route_12",
          "toX": 4,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 0,
          "to": "route_12",
          "toX": 5,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 0,
          "to": "route_12",
          "toX": 6,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "route_12",
          "toX": 7,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "route_12",
          "toX": 8,
          "toY": 106,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 0,
          "to": "route_14",
          "toX": 18,
          "toY": 0,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 1,
          "to": "route_14",
          "toX": 18,
          "toY": 1,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 2,
          "to": "route_14",
          "toX": 18,
          "toY": 2,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 4,
          "to": "route_14",
          "toX": 18,
          "toY": 4,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 6,
          "to": "route_14",
          "toX": 18,
          "toY": 6,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 8,
          "to": "route_14",
          "toX": 18,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 10,
          "to": "route_14",
          "toX": 18,
          "toY": 10,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": []
    },
    "route_14": {
      "name": "ROUTE 14",
      "music": "route",
      "indoor": false,
      "grid": [
        "...Tpppppppppppppppp",
        "...Tpppppppppppppppp",
        "...Tpppppppppppppppp",
        "...T================",
        "...Tpppppppppppppppp",
        "...Tpp==============",
        "...Tpppppppppppppppp",
        "...T==========pp====",
        "...Tpppppppppppppppp",
        "...T==pp============",
        "...Tpppppppppppppppp",
        "...T========pp======",
        "...Tpppppp..ss..pppp",
        "...Tpppppp..ss..p!==",
        "...Tpppppp..ss.TTTTT",
        "...Tpppppp..ss.TTTTT",
        "...Tpppppp..ss.TTTTT",
        "...TTTTTTT..ss.TTTTT",
        "...TggggggT.ss.TTTTT",
        "...TggggggT.ss.TTTTT",
        "...TggggggT.ss.T~~~~",
        "...TggggggT.ss.T~~~~",
        "...TggggggT.ss.T~~~~",
        "...TggggggT.ss.T~~~~",
        "...T.T....T.ss.T~~~~",
        "...T.TLLLLT.ss.T~~~~",
        "...T.J..ssT.ss.T~~~~",
        "...TT...ssT.ss.T~~~~",
        "...T....ssT.ss..TT~~",
        "...T....ssT.ss...T~~",
        "...T....ssT.ss...T~~",
        "...T....ssT.ss...T~~",
        "...T....ss.Jss...T~~",
        "...T....ssT.ss...T~~",
        "...T....ssT.ss...T~~",
        "...T....ssT.ss...T~~",
        "TTTT....ssT.ss...T~~",
        "TTTT....ssT.ss...T~~",
        "TTTT....ssT.ss...T~~",
        "TTTT....ssT.ss...T~~",
        "ss.Tssssss..ss...T~~",
        "ss.Tssssss..ss...T~~",
        "...J........ss...T~~",
        "LLT.........ss...T~~",
        "............ss...T~~",
        "............ss...T~~",
        "ssssssssssssss...T~~",
        "ssssssssssssss...T~~",
        ".................T~~",
        ".................T~~",
        "TTTTTTTTTTTTTTTTTT~~",
        "..................~~",
        "..................~~",
        "..................~~"
      ],
      "warps": [
        {
          "x": 19,
          "y": 0,
          "to": "route_13",
          "toX": 1,
          "toY": 0,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 1,
          "to": "route_13",
          "toX": 1,
          "toY": 1,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 2,
          "to": "route_13",
          "toX": 1,
          "toY": 2,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 4,
          "to": "route_13",
          "toX": 1,
          "toY": 4,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 6,
          "to": "route_13",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 8,
          "to": "route_13",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 10,
          "to": "route_13",
          "toX": 1,
          "toY": 10,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 4,
          "to": "route_15",
          "toX": 58,
          "toY": 4,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 5,
          "to": "route_15",
          "toX": 58,
          "toY": 5,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 6,
          "to": "route_15",
          "toX": 58,
          "toY": 6,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 7,
          "to": "route_15",
          "toX": 58,
          "toY": 7,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 8,
          "to": "route_15",
          "toX": 58,
          "toY": 8,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "route_15",
          "toX": 58,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 10,
          "to": "route_15",
          "toX": 58,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 11,
          "to": "route_15",
          "toX": 58,
          "toY": 11,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 12,
          "to": "route_15",
          "toX": 58,
          "toY": 12,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 13,
          "to": "route_15",
          "toX": 58,
          "toY": 13,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 15,
          "to": "route_15",
          "toX": 58,
          "toY": 15,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 16,
          "to": "route_15",
          "toX": 58,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 17,
          "to": "route_15",
          "toX": 58,
          "toY": 17,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": []
    },
    "route_15": {
      "name": "ROUTE 15",
      "music": "route",
      "indoor": false,
      "grid": [
        "........................................................TTTT",
        "........................................................TTTT",
        "........................................................TTTT",
        "TTT...........TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "TTTT..........T.ssssssssssssssssssssssssssssssssssssssssssss",
        "TTTT..........T.ssssssssssssssssssssssssssssssssssssssssssss",
        "TTTT....&&&&&&T.............................................",
        "TTTTTTTT&&&&&&TTLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL",
        "ppppppppwwwwwwssssgggggg+*+*+*ggggggpppppp+*+*gggg+*gggggg+*",
        "ppppppppWWWWWWssssgggggg*+*+*+ggggggppp!pp*+*+gggg*+gggggg*+",
        "TTTTTTTT......T.ssssssssssssssssssssssssssssssssssssssssssss",
        "TTTT..........T.ssssssssssssssssssssssssssssssssssssssssssss",
        "TTTT..........T.pppppppppppppppppppppppppppppppppppppppppppp",
        "TTTT..........T.pppppppppppppppppppppppppppppppppppppppppppp",
        "TT............TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "............................................................",
        "............................................................",
        "............................................................"
      ],
      "warps": [
        {
          "x": 59,
          "y": 4,
          "to": "route_14",
          "toX": 1,
          "toY": 4,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 5,
          "to": "route_14",
          "toX": 1,
          "toY": 5,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 6,
          "to": "route_14",
          "toX": 1,
          "toY": 6,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 7,
          "to": "route_14",
          "toX": 1,
          "toY": 7,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 8,
          "to": "route_14",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 9,
          "to": "route_14",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 10,
          "to": "route_14",
          "toX": 1,
          "toY": 10,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 11,
          "to": "route_14",
          "toX": 1,
          "toY": 11,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 12,
          "to": "route_14",
          "toX": 1,
          "toY": 12,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 13,
          "to": "route_14",
          "toX": 1,
          "toY": 13,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 15,
          "to": "route_14",
          "toX": 1,
          "toY": 15,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 16,
          "to": "route_14",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 59,
          "y": 17,
          "to": "route_14",
          "toX": 1,
          "toY": 17,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 8,
          "to": "fuchsia_city",
          "toX": 38,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "fuchsia_city",
          "toX": 38,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 16,
          "to": "fuchsia_city",
          "toX": 38,
          "toY": 16,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 17,
          "to": "fuchsia_city",
          "toX": 38,
          "toY": 17,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": []
    },
    "route_16": {
      "name": "ROUTE 16",
      "music": "route",
      "indoor": false,
      "grid": [
        "....................................TTTT",
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "T.................&&&&&&....ggggggggTTTT",
        "T.................&&&&&&....ggggggggTTTT",
        "T.ppppRRRRppppppppwwwwwwppppggggggggTTTT",
        "T.ppppWDWWppppppppWWWWWWppppggggggggTTTT",
        "T.pppppppppp......&&&&&&..ppppppppppTTTT",
        "T.pppppppppp......&&&&&&..ppppppppppTTTT",
        "T.ppppppppppppppppwwwwww...........TTTTT",
        "TT================wwwwwwTTTTTTTTTT=TTTTT",
        "T.pp....ppppppppppwwwwwwpppppppppppppppp",
        "T.pp....ppppppppppWWWWWW===!============",
        "T.pp....ppppppppppppppppTTTTTTTTTTTTTTTT",
        "T.pp....ppppppppppppppppTTTTTTTTTTTTTTTT",
        "T.pp....ppppTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "T.pp....ppppT...........TTTTTTTTTTTTTTTT",
        "T.pppppppp..T.~~~~~~~~~~TTTTTTTTTTTTTTTT",
        "T.ppp!pppp..T.~~~~~~~~~~TTTTTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 1,
          "y": 17,
          "to": "route_17",
          "toX": 1,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 2,
          "y": 17,
          "to": "route_17",
          "toX": 2,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 17,
          "to": "route_17",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 17,
          "to": "route_17",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 17,
          "to": "route_17",
          "toX": 5,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 17,
          "to": "route_17",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 17,
          "to": "route_17",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 17,
          "to": "route_17",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 17,
          "to": "route_17",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 17,
          "to": "route_17",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 17,
          "to": "route_17",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 17,
          "to": "route_17",
          "toX": 13,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 39,
          "y": 10,
          "to": "celadon_city",
          "toX": 1,
          "toY": 18,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "snorlax_r16",
          "style": "snorlax",
          "x": 26,
          "y": 10,
          "dir": "down",
          "onInteract": "snorlax",
          "hideFlag": "snorlaxR16Gone"
        }
      ],
      "items": []
    },
    "route_17": {
      "name": "ROUTE 17",
      "music": "route",
      "indoor": false,
      "grid": [
        "T.pp+*+*pp+*T.~~~~~~",
        "T.pp*+*+pp*+T.~~~~~~",
        "T.pp+*+*pp+*T.~~~~~~",
        "T.pp*+*+pp*+T.~~~~~~",
        "T.pp+*+*pp+*TTTTTTTT",
        "T.pp*+*+pp*+.......T",
        "T.pp+*+*pp+*+*+*+*.T",
        "T.pp*+*+pp*+*+*+*+.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*gggggg.T",
        "T.pp*+*+pp*+gggggg.T",
        "T.pp+*+*pp+*+*+*+*.T",
        "T.pp*+*+pp*+*+*+*+.T",
        "T.pp+*+*pp+*+*+*+*.T",
        "T.pp*+*+pp*+*+*+*+.T",
        "T.pp+*+*pp+*+*+*+*.T",
        "T.pp*+*+pp*+*+*+*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp+*+*pp~~~~pp+*.T",
        "T.pp*+*+pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~p!~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~p!~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~p!~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp~~~~pp~~~~pp+*.T",
        "T.pp~~~~pp~~~~pp*+.T",
        "T.pp+*pppp~~~~pp+*.T",
        "T.pp*+ppp!~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pp+*~~~~~~~~pp+*.T",
        "T.pp*+~~~~~~~~pp*+.T",
        "T.pppppppppppppppp.T",
        "T.ppppppp!pppppppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppp~~~~~~~~pppp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppppppppppp.T",
        "T.pppppppppppppppp.T",
        "T.====pp====pp====.T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~ppp!pppp~~~~~T",
        "T~~~~~pppppppp~~~~~T",
        "T~~~~~LLLLOLLL~~~~~T"
      ],
      "warps": [
        {
          "x": 6,
          "y": 143,
          "to": "route_18",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 143,
          "to": "route_18",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 143,
          "to": "route_18",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 143,
          "to": "route_18",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 143,
          "to": "route_18",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 12,
          "y": 143,
          "to": "route_18",
          "toX": 12,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 143,
          "to": "route_18",
          "toX": 13,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 1,
          "y": 0,
          "to": "route_16",
          "toX": 1,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 2,
          "y": 0,
          "to": "route_16",
          "toX": 2,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 0,
          "to": "route_16",
          "toX": 3,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "route_16",
          "toX": 4,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 0,
          "to": "route_16",
          "toX": 5,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 0,
          "to": "route_16",
          "toX": 6,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "route_16",
          "toX": 7,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "route_16",
          "toX": 8,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "route_16",
          "toX": 9,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "route_16",
          "toX": 10,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "route_16",
          "toX": 11,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 13,
          "y": 0,
          "to": "route_16",
          "toX": 13,
          "toY": 16,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": []
    },
    "route_18": {
      "name": "ROUTE 18",
      "music": "route",
      "indoor": false,
      "grid": [
        "T~~~~~pppppppp~~~~~~T~~~pppppppppppppppppppppppppp",
        "T~~~~~pppppppp~~~~~~TTTTpppppppppppppppppppppppppp",
        "T~~~~~pp+*+*pp~~~~~~~~~~pppppppppppppppppppppppppp",
        "T~~~~~pp*+*+pp~~~~~~~~~~pppppppppppppppppppppppppp",
        "T~~~~~pp+*+*pp~~~~~~~~~~pppppppppp&&&&&&pppppppppp",
        "T~~~~~pp*+*+pp~~~~~~~~~~=========!&&&&&&pppppppppp",
        "T~~~~~pp+*+*pp+*+*+*+*+*+*+*+*+*+*wwwwwwpppppppppp",
        "T~~~~~pp*+*+pp*+*+*+*+*+*+*+*+*+*+wwwwww===!======",
        "T~~~~~ppppppppppppppppppppppppppppwwwwwwpppppppppp",
        "T~~~~~ppppppppppppppppppppppppppppWWWWWWpppppppppp",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~TTTTTTT..TTTTTTT",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T........T.....T",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T.gggggg.T+*+*.T",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T.gggggg.T*+*+.T",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T.gggggg.T+*+*.T",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T.gggggg.T*+*+.T",
        "T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~T........T.....T",
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 49,
          "y": 0,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 1,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 2,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 3,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 4,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 5,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 6,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 8,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 17,
          "dir": "right"
        },
        {
          "x": 49,
          "y": 9,
          "to": "fuchsia_city",
          "toX": 1,
          "toY": 17,
          "dir": "right"
        },
        {
          "x": 6,
          "y": 0,
          "to": "route_17",
          "toX": 6,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "route_17",
          "toX": 7,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "route_17",
          "toX": 8,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "route_17",
          "toX": 9,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "route_17",
          "toX": 10,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "route_17",
          "toX": 11,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 12,
          "y": 0,
          "to": "route_17",
          "toX": 12,
          "toY": 142,
          "dir": "up"
        },
        {
          "x": 13,
          "y": 0,
          "to": "route_17",
          "toX": 13,
          "toY": 142,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": []
    },
    "fuchsia_city": {
      "name": "FUCHSIA CITY",
      "music": "town",
      "indoor": false,
      "grid": [
        "TTTTTTTTTTTTTTTT\\\\\\\\\\\\TTTTTTTTTTTTTTTTTT",
        "TTTTTTTTTTTTTTTT\\\\\\\\\\\\TTTTTTTTTTTTTTTTTT",
        "TTpp..........pp``````pp............ppTT",
        "TTppTTTTTTTTTTpp``D```ppTTTTTTTTTTTTppTT",
        "TT.T~~~~TT+*+*T.ppsspp.TppppTTppppppT.TT",
        "TT.T~~~~TT*+*+T.=!ss==.TppppTTppppppT.TT",
        "TT.TppppTTppppT.pp.....TppppTTppppppT.TT",
        "TT.T===!TT===!T.ppTTTT=T===!TT===!==T.TT",
        "TTpppppppppppppp.TppppppppppppppppppppTT",
        "TTpppppppppppppp.TppppppppppppppppppppTT",
        "TTppBBBB.........TppHHHHHH.TTTTTTTT.ppTT",
        "TTppBBBBTTTTTTTT=TppHHHHHH.T......T.ppTT",
        "TTppwwwwppppppppppppwwwwww.TppppppT.ppTT",
        "TTppWKkwppppppppppppWWDWWW=T===!==T.ppTT",
        "TT..........pppppp.Tppsspppppppppppp..TT",
        "TTTTTTTTTTTTp!pppp.T=!ss=!ppppppppppTTTT",
        "ppppT~~~~~~~T.pppp.TppssppTTTTTTTTTTpppp",
        "ppppT~~~~~~~T.pppp.Tppsspp..........pppp",
        "T.ppT~~~~~~~T......TppssppppppppppppppTT",
        "T.ppTTTTTTTTTTTTTT=Tppsspp========ppppTT",
        "T.ppppppppppppppppppppssp=+*~~~~~~=p.TTT",
        "T.ppppppppppppppppppppssp=*+~~~~~~=p.TTT",
        "T.WOOOOOOOOOOOOOOOOOOOOOp=+*......=p.TTT",
        "T.=OOOOOOOOOOOOOOOOOOOOOp=*+......=p.TTT",
        "T.=O''''''OOOOOOOORRRROOp=pppppppp=p.TTT",
        "T.LL''''''LLLLLLLLRRRRLOp=\\\\\\\\BBBB=p.TTT",
        "T.O.wwwwwwRRRRRRRRwwww.Opp\\\\\\\\BBBBpp.TTT",
        "T.O.SDYSSSWDWWWwWWWCcw.OppwDWwwDWwpp.TTT",
        "T.O.pppppppppppppppppp.Op=pppppppp=p.TTT",
        "T.O.p!pppppppppppppppp.Op==!==pp===p.TTT",
        "T.O.....pp......pp.....Opppppppppppp.TTT",
        "T.LLLLLLOLTTTTTTOLLLLLLOpppppppppppp.TTT",
        "T.........WOOOOO+*+*+*+*T............TTT",
        "TTTTTTTTTT=OOOOO*+*+*+*+TTTTTTTTTTTT.TTT",
        "pppppppppp=OOOOOppppppppWOOOOOTTTTTTTTTT",
        "pppppppppp=OOOOOpppppppp=OOOOOTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 39,
          "y": 16,
          "to": "route_15",
          "toX": 1,
          "toY": 16,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 17,
          "to": "route_15",
          "toX": 1,
          "toY": 17,
          "dir": "right"
        },
        {
          "x": 0,
          "y": 16,
          "to": "route_18",
          "toX": 48,
          "toY": 0,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 17,
          "to": "route_18",
          "toX": 48,
          "toY": 1,
          "dir": "left"
        },
        {
          "x": 18,
          "y": 3,
          "to": "safari_zone_gate",
          "toX": 3,
          "toY": 4,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 27,
          "to": "fuchsia_gym",
          "toX": 4,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 19,
          "y": 27,
          "to": "fuchsia_pokecenter",
          "toX": 6,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 13,
          "to": "fuchsia_mart",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 27,
          "to": "wardens_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        },
        {
          "x": 18,
          "y": 35,
          "to": "route_19",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 19,
          "y": 35,
          "to": "route_19",
          "toX": 11,
          "toY": 1,
          "dir": "down"
        }
      ],
      "signs": [
        {
          "x": 15,
          "y": 23,
          "text": [
            "FUCHSIA CITY Behold! It's Passion Pink!"
          ]
        },
        {
          "x": 25,
          "y": 15,
          "text": [
            "SAFARI GAME POKéMON-U-CATCH!"
          ]
        },
        {
          "x": 17,
          "y": 5,
          "text": [
            "POKéMON PARADISE SAFARI ZONE"
          ]
        },
        {
          "x": 13,
          "y": 15,
          "text": [
            "FUCHSIA CITY POKéMON GYM LEADER: KOGA",
            "The Poisonous Ninja Master"
          ]
        },
        {
          "x": 27,
          "y": 29,
          "text": [
            "SAFARI ZONE WARDEN's HOME"
          ]
        },
        {
          "x": 7,
          "y": 7,
          "text": [
            "Name: VOLTORB",
            "The very image of a POKé BALL."
          ]
        },
        {
          "x": 13,
          "y": 7,
          "text": [
            "Name: KANGASKHAN",
            "A maternal POKéMON that raises its young in a pouch on its belly."
          ]
        },
        {
          "x": 27,
          "y": 7,
          "text": [
            "Name: SLOWPOKE",
            "Friendly and very slow moving."
          ]
        },
        {
          "x": 33,
          "y": 7,
          "text": [
            "Name: LAPRAS",
            "A.K.A. the king of the seas."
          ]
        },
        {
          "x": 31,
          "y": 13,
          "text": [
            "Name: CHANSEY",
            "Catching one is all up to chance."
          ]
        }
      ],
      "npcs": [
        {
          "id": "fuchsia_youngster1",
          "style": "youngster",
          "x": 10,
          "y": 12,
          "dir": "down",
          "text": [
            "Did you try the SAFARI GAME? Some POKéMON can only be caught there."
          ]
        },
        {
          "id": "fuchsia_gambler",
          "style": "gentleman",
          "x": 28,
          "y": 17,
          "dir": "left",
          "text": [
            "SAFARI ZONE has a zoo in front of the entrance.",
            "Out back is the SAFARI GAME for catching POKéMON."
          ]
        },
        {
          "id": "fuchsia_erik",
          "style": "youngster",
          "x": 30,
          "y": 14,
          "dir": "down",
          "text": [
            "ERIK: Where's SARA? I said I'd meet her here."
          ]
        },
        {
          "id": "fuchsia_youngster2",
          "style": "girl",
          "x": 24,
          "y": 8,
          "dir": "right",
          "text": [
            "That item ball in there is really a POKéMON."
          ]
        }
      ],
      "items": []
    },
    "safari_zone_gate": {
      "name": "SAFARI ZONE GATE",
      "music": "town",
      "indoor": true,
      "grid": [
        "??~~~T??",
        "??TT~T??",
        "RRRRpppp",
        "WDWWp!pp",
        "T~TTww~T",
        "T~..ww~T"
      ],
      "warps": [
        {
          "x": 3,
          "y": 5,
          "to": "fuchsia_city",
          "toX": 18,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 5,
          "to": "fuchsia_city",
          "toX": 18,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 0,
          "to": "safari_zone_center",
          "toX": 14,
          "toY": 24,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 0,
          "to": "safari_zone_center",
          "toX": 15,
          "toY": 24,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "safari_worker",
          "style": "guard",
          "x": 6,
          "y": 2,
          "dir": "left",
          "onInteract": "safari_entry"
        },
        {
          "id": "safari_worker2",
          "style": "guard",
          "x": 1,
          "y": 4,
          "dir": "right",
          "text": [
            "Hi! Is it your first time here?",
            "SAFARI ZONE has 4 zones in it.",
            "Each zone has different kinds of POKéMON. Use SAFARI BALLs to catch them!",
            "When you run out of time or SAFARI BALLs, it's game over for you!",
            "Before you go, open an unused POKéMON BOX so there's room for new POKéMON!"
          ]
        }
      ],
      "items": []
    },
    "safari_zone_center": {
      "name": "SAFARI ZONE CENTER",
      "music": "route",
      "indoor": false,
      "grid": [
        "wwwwwwwwwwFFwwffwwwwwwwwwwwwww",
        "WWWWWWWWWWFFWWffWWWWWWWWWWWWww",
        "wwffppppOOwwffffppppppppffffww",
        "wwffppppOOWWffffppppppppffffWW",
        "wwppGGGGppwwffppGGGGGGGGppffww",
        "wwppGGGGppWWffppGGGGGGGGppffWW",
        "wwOOGG=OffwwffOOGG=OOOGG=OOOww",
        "wwLOGGLLffWWffLOGGLLLOGGLLOOWW",
        "wwff=OppppTTTTTTTTTT..wwwwwwFF",
        "wwffLLppOL..........TTWDWDWDFF",
        "ppffffGGO.ppffi~ffss.Off~~ffOO",
        "=!ffffGGLLppff~~ffssLOff~~ffLL",
        "ww~~ffOOO.ppTTTTTT.T.OGGppffww",
        "ww~~ffLOLLpp......TTLOGGppffWW",
        "wwffOOwwwwpppp??ppppffOOGGppww",
        "wwffOOWDWDpppp??ppppffLOGGppWW",
        "FFwwwwffffffffffffffffGGGGppww",
        "FFWWWWffffffffffffffffGGGGppWW",
        "wwffppGGGGppOOff~TppffppGG=Oww",
        "wwffppGGGGppOOff~TTTffppGGLLWW",
        "wwOOOOGGGG=Offffff?fffpp=OOOww",
        "wwOOLOGGGGLLffffffffffppLLOOWW",
        "wwffffOOGGGG=O?fOOOOpp=Offffww",
        "wwffffLOGGGGLLffOOOOppLLffffWW",
        "wwpp??pp????ppffpp????pp??ppww",
        "WWpp??pp????ppffpp????pp??ppww"
      ],
      "warps": [
        {
          "x": 14,
          "y": 25,
          "to": "safari_zone_gate",
          "toX": 3,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 15,
          "y": 25,
          "to": "safari_zone_gate",
          "toX": 4,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 0,
          "y": 10,
          "to": "safari_zone_west",
          "toX": 28,
          "toY": 22,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 11,
          "to": "safari_zone_west",
          "toX": 28,
          "toY": 23,
          "dir": "left"
        },
        {
          "x": 14,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 20,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 21,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 29,
          "y": 10,
          "to": "safari_zone_east",
          "toX": 1,
          "toY": 22,
          "dir": "right"
        },
        {
          "x": 29,
          "y": 11,
          "to": "safari_zone_east",
          "toX": 1,
          "toY": 23,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": [
        {
          "id": "safari_nugget",
          "x": 14,
          "y": 10,
          "item": "nugget",
          "qty": 1
        }
      ],
      "safari": true
    },
    "safari_zone_east": {
      "name": "SAFARI ZONE EAST",
      "music": "route",
      "indoor": false,
      "grid": [
        "ppwwwwwwWWWWWWWWWWWWwwWWWWWWFF",
        "ppWWWWWW+*+*+*+*+*+*WW+*+*+*fF",
        "..wwwwffOOGGGGGG=OffppGGGGGGGF",
        "T.WDWDffLOGGGGGGLLffppGGGGGGGF",
        "ppffff?fffBBBBBBBBWOOOGGGGGGGF",
        "=!ffffffffwDWwWwWw=OLOGGGGGGGF",
        "ppwwwwwwwwppp^pp????OOOO=O=Oww",
        "ppWWWWWWWWppp^pp????LOLOLLLLWW",
        "wwpp=O=OppffffFFOOffOOff~Tppww",
        "wwpp=O=OppffffFFOOffOOff~TTTWW",
        "FG=OGGGG&&T.TTTTTT..ffffff?fww",
        "FG=OGGGG&&TT......TTffffffffWW",
        "FG=OGGGG=OGGGGGGssBBBBBBBBWOFF",
        "FG=OGGGG=OGGGGGGsswDWwWwWw=OFF",
        "wwOO=O=O=OT.TTTT.TppOO~~p^??FF",
        "wwLO=O=OLLTT....TTppOO~~p^??FF",
        "..wwwwOOffOO~~~~~~~~T..TOOffww",
        "T.WDWDOOffOO~~~~~~~~..LTOOffWW",
        "FFFFFFwwOOBBBBBBBBBB??.Tffffww",
        "FFFFFFwwOOwDWwWwWwWw??LTffffWW",
        "wwwwwwwwOOppp^ppppppp^??GGppww",
        "WWWWWWwwOOppp^ppppppp^??GGppWW",
        "ppOO??..wwwwwwwwwwOOGGGGGG=Oww",
        "=!OO??T.WDWDWDWDwwLOGGGGGGLLWW",
        "wwwwwwwwwwwwww????????????ww.T",
        "WDWDWDWDWDWDWD????????????WD.T"
      ],
      "warps": [
        {
          "x": 0,
          "y": 22,
          "to": "safari_zone_center",
          "toX": 28,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 23,
          "to": "safari_zone_center",
          "toX": 28,
          "toY": 11,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 4,
          "to": "safari_zone_north",
          "toX": 38,
          "toY": 30,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 5,
          "to": "safari_zone_north",
          "toX": 38,
          "toY": 31,
          "dir": "left"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": [],
      "safari": true
    },
    "safari_zone_west": {
      "name": "SAFARI ZONE WEST",
      "music": "route",
      "indoor": false,
      "grid": [
        "FFffffFFwwwwwwwwwwFFffFFFFffFF",
        "FFffffFFWDWDWDWDWDFFffFFFFffFF",
        "OO~TppOOffffffff??ffffffwwffww",
        "OO~TTTOOffffffff??ffffffwwffWW",
        "OOffffOOff~~ffffffffffffww?fww",
        "OOffffOOff~~ffffffffffffwwffWW",
        "OOffffffffBBBBBBWOffffffwwffww",
        "OOffffffffwDWwWw=OfiffffwwffWW",
        "OO~~ffffffppppOO.Tffffffwwffww",
        "OO~~ffffffppppOOLTffffffwwffWW",
        "wwppTTTT..~TppT..Tffffffwwffww",
        "WWOL....TT~TTT..LTffffffwwffWW",
        "wwO.~~~~.Off?fT..Tffffffwwffww",
        "WWLL~~~~LOffff..LTffffffwwffWW",
        "FFffffffffffffT.pOBBBBWOffffww",
        "FFffffffffffff..LOWwWw=OffffWW",
        "wwffBBBBBBBBBB??~~pp????ffOOww",
        "wwffwDWwWwWwWw??~~pp????ffOOWW",
        "wwppppp^pppppppp??ffffffffffww",
        "wwppppp^pppppppp??ffffffffffWW",
        "wwGGGGGGGGGGGGGGGGwwOOffOOffww",
        "wwGGGGGGGGGGGGGGGGwwOOffOOffWW",
        "wwffOOGGGG=OOO=Offwwffff?fffOO",
        "wwffLOGGGGLLLOLLffwwffffffffLL",
        "FFwwwwwwwwwwwwwwwwwwwwwwwwwwww",
        "FFWWWWWWWWWDWDWDWWWDWDWWWWWWWW"
      ],
      "warps": [
        {
          "x": 29,
          "y": 22,
          "to": "safari_zone_center",
          "toX": 1,
          "toY": 10,
          "dir": "right"
        },
        {
          "x": 29,
          "y": 23,
          "to": "safari_zone_center",
          "toX": 1,
          "toY": 11,
          "dir": "right"
        },
        {
          "x": 20,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 2,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 21,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 3,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 26,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 8,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 27,
          "y": 0,
          "to": "safari_zone_north",
          "toX": 9,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 3,
          "to": "safari_zone_secret_house",
          "toX": 3,
          "toY": 6,
          "dir": "up"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": [
        {
          "id": "safari_gold_teeth",
          "x": 19,
          "y": 7,
          "item": "goldteeth",
          "qty": 1
        }
      ],
      "safari": true
    },
    "safari_zone_north": {
      "name": "SAFARI ZONE NORTH",
      "music": "route",
      "indoor": false,
      "grid": [
        "FFwwwwwwwwwwwwwwwwwwwwwwwwwwwwWWWWWWWWFF",
        "FFWWWWWWWWWWWWWWWWWWWWWWWWWWWW+*+*+*+*FF",
        "wwppppppppffffffffffffffffffppGG=O~Tppww",
        "wwppppppppffffffffffffffffffppGGLL~TTTWW",
        "wwOOGGGG=OwwwwwwFFwwFFwwwwwwGGGGffff?fww",
        "wwLOGGGGLLWWWWWWFFWWFFWWWWWWGGGGffffffWW",
        "wwppGGGGppwwffffffffffffffffOOGGppffffww",
        "wwppGGGGppWWffffffffffffffffLOGGppffffWW",
        "FFOO=OOOpp..ffffffffffffffffffOOGGppffww",
        "FFLOLLLOOLTTffffffffffffffffffLOGGppffWW",
        "wwffffOOO..OGGppFFffffffffffffffOOGGffww",
        "wwffffOOLLLOGGppFFFFFFFFFFFFFFFFLOGGffWW",
        "wwOOffffO..OGGppwwffffffffffffffBBBBBBWO",
        "wwOOffffLLLOGGppwwffffffffffffffwDWwWw=O",
        "wwffpp..=OGGGG=Owwffffffffffffffppp^OO.T",
        "wwffOLTT=OGGGGLLwwffffffffffffffppp^OOLT",
        "wwffO..OOO=OOOffwwffffffffOOffffffffT..T",
        "wwffLLLOLOLLLOffwwffffffffOOffffffff..LT",
        "wwOOO..OffffffffwwOOffffffffOOffffffT..T",
        "wwOOLLLOffffffffwwOOffffffffOOffffff..LT",
        "wwffwwffffffffBBBBBBBBBBWOffffffffffT..T",
        "wwffWWffffffffwDWwWwWwWw=Offffffffff..LT",
        "wwffwwppppGGppT...~~ppp^??ffffffffffT..T",
        "wwffWWppppGGpp..T.~~ppp^??ffffffffff..LT",
        "wwfffFGGpp..GGT....TGGGGppBBBBBBBBBB??.T",
        "wwff?FGGOLTTGG..T.LTGGGGppwDWwWwWwWw??LT",
        "wwffwwGGO..O=Oppp^??GGGGGGppp^pppppppp??",
        "wwffWWGGLLLOLLppp^??GGGGGGppp^pppppppp??",
        "wwffwwOOO..OffffwwOOGGGGGG?fffffffffff~~",
        "wwffWWLOLLLOffffWWLOGGGGGGffffffffffff~~",
        "wwffwwffffff??ffwwOOGGGGGGppffffffffffOO",
        "wwffWWffffff??ffWWOOGGGGGGppffffffffffLL",
        "wwOOwwffOOffffffww??ff=OOO=Offffffffff~~",
        "wwOOWWffOOffffffWW??ffLLLOLLffffffffff~~",
        "FF.OppFF.OppFFFFFFFF.Oppwwwwwwwwwwwwwwww",
        "fF.OppfF.OppfffffffF.OppWWWWWWWWWWWWWWWW"
      ],
      "warps": [
        {
          "x": 2,
          "y": 35,
          "to": "safari_zone_west",
          "toX": 20,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 35,
          "to": "safari_zone_west",
          "toX": 21,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 35,
          "to": "safari_zone_west",
          "toX": 26,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 35,
          "to": "safari_zone_west",
          "toX": 27,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 20,
          "y": 35,
          "to": "safari_zone_center",
          "toX": 14,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 21,
          "y": 35,
          "to": "safari_zone_center",
          "toX": 15,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 39,
          "y": 30,
          "to": "safari_zone_east",
          "toX": 1,
          "toY": 4,
          "dir": "right"
        },
        {
          "x": 39,
          "y": 31,
          "to": "safari_zone_east",
          "toX": 1,
          "toY": 5,
          "dir": "right"
        }
      ],
      "signs": [],
      "npcs": [],
      "items": [],
      "safari": true
    },
    "safari_zone_secret_house": {
      "name": "SECRET HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,U,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "safari_zone_west",
          "toX": 3,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "safari_zone_west",
          "toX": 3,
          "toY": 4,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "safari_surf_man",
          "style": "gentleman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "safari_surf"
        }
      ],
      "items": []
    },
    "wardens_house": {
      "name": "WARDEN'S HOUSE",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#,,,,,,#",
        "#,,U,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "fuchsia_city",
          "toX": 27,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "fuchsia_city",
          "toX": 27,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "warden",
          "style": "oldman",
          "x": 3,
          "y": 2,
          "dir": "down",
          "onInteract": "warden"
        }
      ],
      "items": []
    },
    "fuchsia_gym": {
      "name": "FUCHSIA GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "##########",
        "##,,,,,,##",
        ",,##,,#,,,",
        ",,,,###,,,",
        "##,,,##,,,",
        ",,,,,##,,,",
        ",###,,,#,,",
        ",#,,,,,#,,",
        ",,####,#,,",
        ",,,,,,,#,,",
        ",,,#,,#,,,",
        "##,#,,#,,,",
        ",,######,,",
        ",,,,,,,,,,",
        ",,#,,,,#,,",
        ",,#,,,,#,,",
        ",,,,,,,,,,",
        ",,,,mm,,,,"
      ],
      "warps": [
        {
          "x": 4,
          "y": 17,
          "to": "fuchsia_city",
          "toX": 5,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 5,
          "y": 17,
          "to": "fuchsia_city",
          "toX": 5,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "koga",
          "style": "rocket",
          "x": 4,
          "y": 10,
          "dir": "down",
          "onInteract": "koga"
        },
        {
          "id": "fgym_guide",
          "style": "guide",
          "x": 7,
          "y": 15,
          "dir": "down",
          "text": [
            "Yo! Champ in making!",
            "KOGA is a master of poison POKéMON!"
          ]
        },
        {
          "id": "fgym_j1",
          "style": "rocker",
          "x": 8,
          "y": 13,
          "dir": "down",
          "sight": 3,
          "trainer": {
            "id": "fgym_j1",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 910,
            "party": [
              [
                38,
                "drowzee"
              ],
              [
                38,
                "hypno"
              ]
            ],
            "preText": [
              "Let me test your skill!"
            ],
            "loseText": "What? Extraordinary!",
            "postText": [
              "KOGA is waiting."
            ],
            "intro": [
              "Strength isn't the key for POKéMON!",
              "It's strategy!",
              "I'll show you how strategy can beat brute strength!"
            ],
            "after": [
              "So, you mix brawn with brains? Good strategy!"
            ]
          }
        },
        {
          "id": "fgym_j2",
          "style": "rocker",
          "x": 7,
          "y": 8,
          "dir": "right",
          "sight": 3,
          "trainer": {
            "id": "fgym_j2",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 820,
            "party": [
              [
                31,
                "drowzee"
              ],
              [
                31,
                "drowzee"
              ],
              [
                31,
                "kadabra"
              ],
              [
                31,
                "drowzee"
              ]
            ],
            "preText": [
              "I use the shadows to hide!"
            ],
            "loseText": "I'm done for!",
            "postText": [
              "The invisible walls are tricky."
            ],
            "intro": [
              "I wanted to become a ninja, so I joined this GYM!"
            ],
            "after": [
              "I will keep on training under KOGA, my ninja master!"
            ]
          }
        },
        {
          "id": "fgym_j3",
          "style": "rocker",
          "x": 1,
          "y": 12,
          "dir": "down",
          "sight": 2,
          "trainer": {
            "id": "fgym_j3",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 850,
            "party": [
              [
                34,
                "drowzee"
              ],
              [
                34,
                "hypno"
              ]
            ],
            "preText": [
              "Stop right there!"
            ],
            "loseText": "You had me fooled!",
            "postText": [
              "Keep going."
            ],
            "intro": [
              "Let's see you beat my special techniques!"
            ],
            "after": [
              "I like poison and sleep techniques, as they linger after battle!"
            ]
          }
        },
        {
          "id": "fgym_t1",
          "style": "rocker",
          "x": 3,
          "y": 5,
          "dir": "up",
          "sight": 2,
          "trainer": {
            "id": "fgym_t1",
            "name": "TAMER",
            "portrait": "rocker",
            "prize": 1320,
            "party": [
              [
                33,
                "arbok"
              ],
              [
                33,
                "sandslash"
              ],
              [
                33,
                "arbok"
              ]
            ],
            "preText": [
              "I raise POKéMON with care!"
            ],
            "loseText": "Whoa! He's got it!",
            "postText": [
              "KOGA is strong."
            ],
            "intro": [
              "Stop right there!",
              "Our invisible walls have you frustrated?"
            ],
            "after": [
              "You impressed me! Here's a hint!",
              "Look very closely for gaps in the invisible walls!"
            ]
          }
        },
        {
          "id": "fgym_t2",
          "style": "rocker",
          "x": 8,
          "y": 2,
          "dir": "down",
          "sight": 2,
          "trainer": {
            "id": "fgym_t2",
            "name": "TAMER",
            "portrait": "rocker",
            "prize": 1480,
            "party": [
              [
                37,
                "sandslash"
              ],
              [
                37,
                "golbat"
              ]
            ],
            "preText": [
              "The walls are invisible!"
            ],
            "loseText": "Awoo!",
            "postText": [
              "You found KOGA?"
            ],
            "intro": [
              "I also study the way of the ninja with master KOGA!",
              "Ninja have a long history of using animals!"
            ],
            "after": [
              "I still have much to learn!"
            ]
          }
        },
        {
          "id": "fgym_j4",
          "style": "rocker",
          "x": 2,
          "y": 7,
          "dir": "left",
          "sight": 3,
          "trainer": {
            "id": "fgym_j4",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 850,
            "party": [
              [
                34,
                "hypno"
              ]
            ],
            "preText": [
              "Fwahaha!"
            ],
            "loseText": "Dropped my balls!",
            "postText": [
              "Go on."
            ],
            "intro": [
              "Master KOGA comes from a long line of ninjas!",
              "What did you descend from?"
            ],
            "after": [
              "Where there is light, there is shadow!",
              "Light and shadow! Which do you choose?"
            ]
          }
        }
      ],
      "items": []
    },
    "fuchsia_pokecenter": {
      "name": "FUCHSIA POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "##############",
        "#P,h,uuuuu,,b#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,tt,,,,tt,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,#",
        "#,,,,,mm,,,,,#",
        "##############"
      ],
      "warps": [
        {
          "x": 6,
          "y": 7,
          "to": "fuchsia_city",
          "toX": 19,
          "toY": 28,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 7,
          "to": "fuchsia_city",
          "toX": 19,
          "toY": 28,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "fuchsia_celadon_pokecenter_0",
          "style": "nurse",
          "x": 6,
          "y": 1,
          "dir": "down",
          "onInteract": "heal"
        }
      ]
    },
    "fuchsia_mart": {
      "name": "FUCHSIA MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "########",
        "#b,,,,b#",
        "#vv,,,,#",
        "#,v,,,,#",
        "#,v,,,,#",
        "#,,,,,,#",
        "#,,mm,,#",
        "########"
      ],
      "warps": [
        {
          "x": 3,
          "y": 6,
          "to": "fuchsia_city",
          "toX": 5,
          "toY": 14,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 6,
          "to": "fuchsia_city",
          "toX": 5,
          "toY": 14,
          "dir": "down"
        }
      ],
      "signs": [],
      "npcs": [
        {
          "id": "fuchsia_lavender_mart_0",
          "style": "clerk",
          "x": 1,
          "y": 3,
          "dir": "right",
          "onInteract": "lavender_mart"
        }
      ]
    },
    "route_19": {
      "name": "ROUTE 19",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTTTTTTTTppTTTTTTTTTT",
        "TTTTTTTTTTppTTTTTTTTTT",
        "TTTT......pp......TTTT",
        "TTT...==..pp..==...TTT",
        "TT....!pppppppp.....TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~pppp~~~~~~~TT",
        "TT~~~~~~~pppp~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~pppp~~~~~~~~~~TT",
        "TT~~~~pppp~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~pppp~~~TT",
        "TT~~~~~~~~~~~pppp~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "TT~~~~~~~~~~~~~~~~~~TT",
        "~~~~~~~~~~~~~~~~~~~~TT",
        "~~~~~~~~~~~~~~~~~~~~TT"
      ],
      "warps": [
        {
          "x": 10,
          "y": 0,
          "to": "fuchsia_city",
          "toX": 18,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 11,
          "y": 0,
          "to": "fuchsia_city",
          "toX": 19,
          "toY": 34,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 22,
          "to": "route_20",
          "toX": 28,
          "toY": 9,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 23,
          "to": "route_20",
          "toX": 28,
          "toY": 10,
          "dir": "left"
        }
      ],
      "npcs": [
        {
          "id": "r19_swimmer1",
          "style": "swimmer",
          "x": 10,
          "y": 8,
          "dir": "up",
          "trainer": {
            "id": "r19_sw1",
            "name": "SWIMMER",
            "portrait": "swimmer",
            "prize": 600,
            "intro": [
              "Wait! You'll have a heart attack!"
            ],
            "loseText": "Ooh! That's chilly!",
            "after": [
              "Watch out for TENTACOOL!"
            ],
            "party": [
              [
                "tentacool",
                30
              ],
              [
                "shellder",
                30
              ]
            ]
          }
        },
        {
          "id": "r19_swimmer2",
          "style": "swimmer",
          "x": 13,
          "y": 17,
          "dir": "left",
          "trainer": {
            "id": "r19_sw2",
            "name": "SWIMMER",
            "portrait": "swimmer",
            "prize": 640,
            "intro": [
              "I love swimming! What about you?"
            ],
            "loseText": "Belly flop!",
            "after": [
              "SEAFOAM ISLANDS are just ahead!"
            ],
            "party": [
              [
                "horsea",
                30
              ],
              [
                "staryu",
                30
              ],
              [
                "seadra",
                32
              ]
            ]
          }
        }
      ],
      "signs": [
        {
          "x": 6,
          "y": 4,
          "text": [
            "SEA ROUTE 19",
            "FUCHSIA CITY - SEAFOAM ISLANDS",
            "(Press Z facing water to use HM03 SURF!)"
          ]
        }
      ]
    },
    "route_20": {
      "name": "ROUTE 20",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~XXXXXXXXXX~~~~~~~~~~",
        "~~~~~~~~~~XxxxxxxxxX~~~~~~~~~~",
        "~~~~~~~~~~XxxpDpxxxX~~~~~~~~~~",
        "~~~~~~~~~~pppppppppp~~~~~~~~~~",
        "~~~~~~~~~~pp!ppppppp~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "~~~~pppp~~~~~~~~~~~~~pppp~~~~~",
        "~~~~pppp~~~~~~~~~~~~~pppp~~~~~",
        "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
        "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      "warps": [
        {
          "x": 29,
          "y": 9,
          "to": "route_19",
          "toX": 1,
          "toY": 22,
          "dir": "right"
        },
        {
          "x": 29,
          "y": 10,
          "to": "route_19",
          "toX": 1,
          "toY": 23,
          "dir": "right"
        },
        {
          "x": 14,
          "y": 5,
          "to": "seafoam_islands_1f",
          "toX": 9,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 0,
          "y": 8,
          "to": "cinnabar_island",
          "toX": 18,
          "toY": 10,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 9,
          "to": "cinnabar_island",
          "toX": 18,
          "toY": 11,
          "dir": "left"
        },
        {
          "x": 0,
          "y": 10,
          "to": "cinnabar_island",
          "toX": 18,
          "toY": 12,
          "dir": "left"
        }
      ],
      "npcs": [
        {
          "id": "r20_swimmer1",
          "style": "swimmer",
          "x": 6,
          "y": 12,
          "dir": "up",
          "trainer": {
            "id": "r20_sw1",
            "name": "SWIMMER",
            "portrait": "swimmer",
            "prize": 700,
            "intro": [
              "CINNABAR is a volcanic island!"
            ],
            "loseText": "No! My POKéMON!",
            "after": [
              "CINNABAR ISLAND is just west of here!"
            ],
            "party": [
              [
                "seaking",
                33
              ],
              [
                "dewgong",
                35
              ]
            ]
          }
        }
      ],
      "signs": [
        {
          "x": 12,
          "y": 7,
          "text": [
            "SEAFOAM ISLANDS"
          ]
        }
      ]
    },
    "seafoam_islands_1f": {
      "name": "SEAFOAM ISLANDS 1F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxXXXXxxxxxxXXXXxxX",
        "XxxXxxXxxxxxxXxxXxxX",
        "XxxxxxXxxllxxXxxxxxX",
        "XxxxxxXxxxxxxXxxxxxX",
        "XxxXXXXxxxxxxXXXXxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "Xxxx~~~~xxxx~~~~xxxX",
        "Xxxx~~~~xxxx~~~~xxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxppppxxxxxxxX",
        "XxxxxxxxppppxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XXXXXXXXXmmXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 14,
          "to": "route_20",
          "toX": 14,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 14,
          "to": "route_20",
          "toX": 14,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 4,
          "to": "seafoam_islands_b4f",
          "toX": 9,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 4,
          "to": "seafoam_islands_b4f",
          "toX": 10,
          "toY": 13,
          "dir": "up"
        }
      ],
      "npcs": [],
      "signs": []
    },
    "seafoam_islands_b4f": {
      "name": "SEAFOAM ISLANDS B4F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXX",
        "X~~~~~~~~~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~~~~~~~~~~~~~~~~~X",
        "X~~~~~~~~~~~~~~~~~~X",
        "X~~~~~~~xxxx~~~~~~~X",
        "Xxxxxxxx!xxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxIIxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 12,
          "to": "seafoam_islands_1f",
          "toX": 9,
          "toY": 5,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 12,
          "to": "seafoam_islands_1f",
          "toX": 10,
          "toY": 5,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "sf_boulder_1",
          "style": "boulder",
          "x": 8,
          "y": 10,
          "dir": "down",
          "pushable": true
        },
        {
          "id": "sf_boulder_2",
          "style": "boulder",
          "x": 11,
          "y": 10,
          "dir": "down",
          "pushable": true
        },
        {
          "id": "articuno_boss",
          "style": "bird_ice",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "legendary_articuno",
          "hideFlag": "articunoGone"
        }
      ],
      "signs": [
        {
          "x": 8,
          "y": 9,
          "text": [
            "Boulders might change the flow of water!"
          ]
        }
      ]
    },
    "cinnabar_island": {
      "name": "CINNABAR ISLAND",
      "music": "town",
      "indoor": false,
      "grid": [
        "~~~~~~pppppppp~~~~~~",
        "~~~~~~pppppppp~~~~~~",
        "~~''''ppppppppMMMM~~",
        "~~''''ppppppppMMMM~~",
        "~~````ppppppppSSSS~~",
        "~~`D``ppppppppSDYS~~",
        "~~pppppppppppppppp~~",
        "~~p!pppppppppppp!p~~",
        "~~pppppppppppppppp~~",
        "~~BBBBppppppppRRRR~~",
        "~~BBBBppppppppRRRR~~",
        "~~wwwwppppppppwwww~~",
        "~~WKkwppppppppWCcw~~",
        "~~pppppppppppppppp~~",
        "~~\"\"\"\"\"\"pppppp!ppp~~",
        "~~))))))pppppppppp~~",
        "~~||D|||pppppppppp~~",
        "~~~~~~~~~~~~~~~~~~~~"
      ],
      "warps": [
        {
          "x": 19,
          "y": 10,
          "to": "route_20",
          "toX": 1,
          "toY": 8,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 11,
          "to": "route_20",
          "toX": 1,
          "toY": 9,
          "dir": "right"
        },
        {
          "x": 19,
          "y": 12,
          "to": "route_20",
          "toX": 1,
          "toY": 10,
          "dir": "right"
        },
        {
          "x": 6,
          "y": 0,
          "to": "route_21",
          "toX": 9,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "route_21",
          "toX": 10,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "route_21",
          "toX": 11,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 3,
          "y": 5,
          "to": "pokemon_mansion_1f",
          "toX": 5,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 5,
          "to": "cinnabar_gym",
          "toX": 9,
          "toY": 13,
          "dir": "up",
          "requireItem": "secretkey"
        },
        {
          "x": 3,
          "y": 12,
          "to": "cinnabar_mart",
          "toX": 3,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 15,
          "y": 12,
          "to": "cinnabar_pokecenter",
          "toX": 5,
          "toY": 7,
          "dir": "up"
        },
        {
          "x": 4,
          "y": 16,
          "to": "cinnabar_lab",
          "toX": 5,
          "toY": 8,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "cinnabar_girl",
          "style": "girl",
          "x": 10,
          "y": 7,
          "dir": "down",
          "text": [
            "CINNABAR GYM's BLAINE is an odd man who has lived here for decades."
          ]
        },
        {
          "id": "cinnabar_oldman",
          "style": "oldman",
          "x": 10,
          "y": 12,
          "dir": "left",
          "text": [
            "Scientists conduct experiments in the burned out building."
          ]
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 7,
          "text": [
            "POKéMON MANSION",
            "A burned-out mansion said to hold the SECRET KEY."
          ]
        },
        {
          "x": 16,
          "y": 7,
          "text": [
            "CINNABAR ISLAND POKéMON GYM LEADER: BLAINE",
            "The Hot-Headed Quiz Master!"
          ]
        },
        {
          "x": 14,
          "y": 14,
          "text": [
            "CINNABAR ISLAND The Fiery Town of Burning Desire"
          ]
        }
      ]
    },
    "cinnabar_pokecenter": {
      "name": "CINNABAR POKéMON CENTER",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#,,,,hu,,,P#",
        "#,,,,uu,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#####mm#####"
      ],
      "warps": [
        {
          "x": 5,
          "y": 7,
          "to": "cinnabar_island",
          "toX": 15,
          "toY": 13,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 7,
          "to": "cinnabar_island",
          "toX": 15,
          "toY": 13,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "cinnabar_nurse",
          "style": "nurse",
          "x": 5,
          "y": 2,
          "dir": "down",
          "onInteract": "heal"
        }
      ],
      "signs": []
    },
    "cinnabar_mart": {
      "name": "CINNABAR POKé MART",
      "music": "town",
      "indoor": true,
      "grid": [
        "##########",
        "#,,vv,,,,#",
        "#,,vv,,,,#",
        "#,,,,,,,,#",
        "#,,,,,b,,#",
        "#,,,,,,,,#",
        "#,,,,,,,,#",
        "###mm#####"
      ],
      "warps": [
        {
          "x": 3,
          "y": 7,
          "to": "cinnabar_island",
          "toX": 3,
          "toY": 13,
          "dir": "down"
        },
        {
          "x": 4,
          "y": 7,
          "to": "cinnabar_island",
          "toX": 3,
          "toY": 13,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "cinnabar_clerk",
          "style": "clerk",
          "x": 2,
          "y": 2,
          "dir": "right",
          "onInteract": "mart",
          "shopItems": [
            "ultraball",
            "greatball",
            "hyperpotion",
            "maxpotion",
            "fullrestore",
            "revive",
            "fullheal",
            "escaperope"
          ]
        }
      ],
      "signs": []
    },
    "cinnabar_lab": {
      "name": "CINNABAR POKéMON LAB",
      "music": "town",
      "indoor": true,
      "grid": [
        "############",
        "#P,b,,q,,bP#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,,t,,,,t,,#",
        "#,,,,,,,,,,#",
        "#####mm#####"
      ],
      "warps": [
        {
          "x": 5,
          "y": 8,
          "to": "cinnabar_island",
          "toX": 4,
          "toY": 15,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 8,
          "to": "cinnabar_island",
          "toX": 4,
          "toY": 15,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "fossil_dr",
          "style": "scientist",
          "x": 6,
          "y": 2,
          "dir": "down",
          "onInteract": "fossil_scientist"
        },
        {
          "id": "amber_aide",
          "style": "scientist",
          "x": 2,
          "y": 5,
          "dir": "right",
          "onInteract": "old_amber_gift"
        },
        {
          "id": "lab_trader",
          "style": "gentleman",
          "x": 9,
          "y": 5,
          "dir": "left",
          "text": [
            "I found this very strange fossil in MT.MOON!",
            "I think it's a rare, prehistoric POKéMON!"
          ]
        }
      ],
      "signs": []
    },
    "pokemon_mansion_1f": {
      "name": "POKéMON MANSION 1F",
      "music": "cave",
      "indoor": true,
      "grid": [
        "################",
        "#66666666666666#",
        "#6A6677777766l6#",
        "#66667xxxx76666#",
        "#66667xxxx76666#",
        "#66667766776666#",
        "#66666666666666#",
        "#66b66666666b66#",
        "#66666666666666#",
        "#66777666677766#",
        "#66666666666666#",
        "#66666666666666#",
        "#66666666666666#",
        "#####mm#########"
      ],
      "warps": [
        {
          "x": 5,
          "y": 13,
          "to": "cinnabar_island",
          "toX": 3,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 6,
          "y": 13,
          "to": "cinnabar_island",
          "toX": 3,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 13,
          "y": 2,
          "to": "pokemon_mansion_b1f",
          "toX": 13,
          "toY": 2,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "pm1_statue",
          "style": "guide",
          "x": 2,
          "y": 2,
          "dir": "down",
          "onInteract": "mansion_switch"
        },
        {
          "id": "pm1_sci",
          "style": "scientist",
          "x": 8,
          "y": 8,
          "dir": "left",
          "trainer": {
            "id": "pm1_sci1",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1450,
            "intro": [
              "Who are you? There shouldn't be anyone here."
            ],
            "loseText": "Ouch!",
            "after": [
              "A key? I don't know what you're talking about."
            ],
            "party": [
              [
                "electrode",
                34
              ],
              [
                "weezing",
                34
              ]
            ]
          }
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 7,
          "text": [
            "Diary: July 5",
            "Guyana, South America",
            "A new POKéMON was discovered deep in the jungle."
          ]
        },
        {
          "x": 12,
          "y": 7,
          "text": [
            "Diary: July 10",
            "We christened the newly discovered POKéMON, MEW."
          ]
        }
      ]
    },
    "pokemon_mansion_b1f": {
      "name": "POKéMON MANSION B1F",
      "music": "cave",
      "indoor": true,
      "grid": [
        "################",
        "#66666666666666#",
        "#666677777766I6#",
        "#66666666666666#",
        "#66777766777766#",
        "#66666666666666#",
        "#66b66666666A66#",
        "#66666666666666#",
        "#66777766777766#",
        "#66o66666666666#",
        "#66666666666666#",
        "################"
      ],
      "warps": [
        {
          "x": 13,
          "y": 2,
          "to": "pokemon_mansion_1f",
          "toX": 12,
          "toY": 2,
          "dir": "left"
        }
      ],
      "npcs": [
        {
          "id": "pmb_key",
          "style": "guide",
          "x": 3,
          "y": 9,
          "dir": "down",
          "onInteract": "mansion_secret_key",
          "hideFlag": "gotSecretKey"
        },
        {
          "id": "pmb_statue",
          "style": "guide",
          "x": 12,
          "y": 6,
          "dir": "down",
          "onInteract": "mansion_switch"
        },
        {
          "id": "pmb_burglar",
          "style": "rocket",
          "x": 8,
          "y": 5,
          "dir": "down",
          "trainer": {
            "id": "pmb_burg1",
            "name": "BURGLAR",
            "portrait": "rocket",
            "prize": 3060,
            "intro": [
              "Uh-oh. Where am I now?"
            ],
            "loseText": "Awooh!",
            "after": [
              "You can find stuff lying around."
            ],
            "party": [
              [
                "growlithe",
                34
              ],
              [
                "ponyta",
                34
              ]
            ]
          }
        },
        {
          "id": "pmb_sci",
          "style": "scientist",
          "x": 5,
          "y": 7,
          "dir": "right",
          "trainer": {
            "id": "pmb_sci1",
            "name": "SCIENTIST",
            "portrait": "scientist",
            "prize": 1700,
            "intro": [
              "This place is ideal for a lab."
            ],
            "loseText": "What was that for?",
            "after": [
              "I like it here! It's conducive to my studies!"
            ],
            "party": [
              [
                "magnemite",
                34
              ],
              [
                "magneton",
                34
              ],
              [
                "voltorb",
                34
              ]
            ]
          }
        }
      ],
      "signs": [
        {
          "x": 3,
          "y": 6,
          "text": [
            "Diary; Sept. 1 MEWTWO is far too powerful.",
            "We have failed to curb its vicious tendencies..."
          ]
        }
      ]
    },
    "cinnabar_gym": {
      "name": "CINNABAR GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "##################",
        "#::::::::::::::::#",
        "#::A::::::::::A::#",
        "#::::::::::::::::#",
        "#%%%%%%%::%%%%%%%#",
        "#::::::::::::::::#",
        "#::P:::::::::::::#",
        "#%%%%%%%::%%%%%%%#",
        "#::::::::::::::::#",
        "#::P:::::::::::::#",
        "#%%%%%%%::%%%%%%%#",
        "#::::::::::::::::#",
        "#::P:::::::::::::#",
        "########mm########"
      ],
      "warps": [
        {
          "x": 8,
          "y": 13,
          "to": "cinnabar_island",
          "toX": 15,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 13,
          "to": "cinnabar_island",
          "toX": 15,
          "toY": 6,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "blaine_boss",
          "style": "blaine",
          "x": 8,
          "y": 2,
          "dir": "down",
          "onInteract": "blaine"
        },
        {
          "id": "cg_guide",
          "style": "guide",
          "x": 11,
          "y": 12,
          "dir": "down",
          "text": [
            "Yo! Champ in making!",
            "The hot-headed BLAINE is a fire POKéMON pro!",
            "Douse his spirits with water!",
            "You better take some BURN HEALs!"
          ]
        },
        {
          "id": "cg_quiz1",
          "style": "scientist",
          "x": 8,
          "y": 10,
          "dir": "down",
          "onInteract": "blaine_quiz_1",
          "hideFlag": "cinnabarQuiz1Done"
        },
        {
          "id": "cg_quiz2",
          "style": "scientist",
          "x": 8,
          "y": 7,
          "dir": "down",
          "onInteract": "blaine_quiz_2",
          "hideFlag": "cinnabarQuiz2Done"
        },
        {
          "id": "cg_quiz3",
          "style": "scientist",
          "x": 8,
          "y": 4,
          "dir": "down",
          "onInteract": "blaine_quiz_3",
          "hideFlag": "cinnabarQuiz3Done"
        }
      ],
      "signs": []
    },
    "route_21": {
      "name": "ROUTE 21",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTT~~~~~~TTTTTTTTTT",
        "TTTT~~~~~~TTTTTTTTTT",
        "TTTT~~~~~~TTTTTTTTTT",
        "TTTT~~gggggg~~TTTTTT",
        "TTTT~~gggggg~~TTTTTT",
        "TTTT~~gppppg~~TTTTTT",
        "TTTT~~gggggg~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~~~pppp~~TTTTTT",
        "TTTT~~~~pppp~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~pppp~~~~TTTTTT",
        "TTTT~~pppp~~~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT",
        "TTTT~~~~~~~~~~TTTTTT"
      ],
      "warps": [
        {
          "x": 4,
          "y": 0,
          "to": "pallet_town",
          "toX": 4,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 5,
          "y": 0,
          "to": "pallet_town",
          "toX": 5,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 0,
          "to": "pallet_town",
          "toX": 6,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 7,
          "y": 0,
          "to": "pallet_town",
          "toX": 7,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "pallet_town",
          "toX": 5,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 9,
          "y": 0,
          "to": "pallet_town",
          "toX": 6,
          "toY": 16,
          "dir": "up"
        },
        {
          "x": 6,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 6,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 7,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 8,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 17,
          "to": "cinnabar_island",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "r21_fisher",
          "style": "oldman",
          "x": 9,
          "y": 10,
          "dir": "left",
          "trainer": {
            "id": "r21_f1",
            "name": "FISHER",
            "portrait": "oldman",
            "prize": 1155,
            "intro": [
              "Did you get a bite?"
            ],
            "loseText": "Darn! My line snapped!",
            "after": [
              "PALLET TOWN is just north of here!"
            ],
            "party": [
              [
                "seadra",
                33
              ],
              [
                "tentacruel",
                33
              ],
              [
                "gyarados",
                35
              ]
            ]
          }
        }
      ],
      "signs": []
    },
    "viridian_gym": {
      "name": "VIRIDIAN GYM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "####################",
        "#::::::::::::::::::#",
        "#::A::::::::::::A::#",
        "#::::::::::::::::::#",
        "#::%%%%%%::%%%%%%::#",
        "#::444445::533333::#",
        "#::::::::::::::::::#",
        "#::::::1::::1::::::#",
        "#::::::1::::1::::::#",
        "#::%%%%5::::5%%%%::#",
        "#::::::::::::::::::#",
        "#::4445::::::5333::#",
        "#::::::::::::::::::#",
        "#::::::::::::::::::#",
        "#::A::::::::::::A::#",
        "#::::::::::::::::::#",
        "#::::::::::::::::::#",
        "#########mm#########"
      ],
      "warps": [
        {
          "x": 9,
          "y": 17,
          "to": "viridian_city",
          "toX": 32,
          "toY": 8,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 17,
          "to": "viridian_city",
          "toX": 32,
          "toY": 8,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "viridian_giovanni",
          "style": "giovanni",
          "x": 9,
          "y": 2,
          "dir": "down",
          "onInteract": "viridian_giovanni"
        },
        {
          "id": "vg_guide",
          "style": "guide",
          "x": 12,
          "y": 15,
          "dir": "down",
          "text": [
            "Yo! Champ in making!",
            "Even I don't know VIRIDIAN LEADER's identity!",
            "This will be the toughest of all the GYM LEADERs!",
            "I heard that the trainers here like ground-type POKéMON!"
          ]
        },
        {
          "id": "vg_t1",
          "style": "youngster",
          "x": 6,
          "y": 12,
          "dir": "right",
          "trainer": {
            "id": "vg_cool1",
            "name": "COOLTRAINER",
            "portrait": "jrtrainer",
            "prize": 1365,
            "intro": [
              "Heh! You must be running out of steam by now!"
            ],
            "loseText": "I ran out of gas!",
            "after": [
              "You need power to keep up with our GYM LEADER!"
            ],
            "party": [
              [
                "nidorino",
                39
              ],
              [
                "nidoking",
                39
              ]
            ]
          }
        },
        {
          "id": "vg_t2",
          "style": "hiker",
          "x": 13,
          "y": 10,
          "dir": "left",
          "trainer": {
            "id": "vg_bb1",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 1000,
            "intro": [
              "Rrrroar! I'm working myself into a rage!"
            ],
            "loseText": "Wargh!",
            "after": [
              "I'm still not worthy!"
            ],
            "party": [
              [
                "machoke",
                40
              ],
              [
                "machamp",
                40
              ]
            ]
          }
        },
        {
          "id": "vg_t3",
          "style": "gentleman",
          "x": 9,
          "y": 6,
          "dir": "down",
          "trainer": {
            "id": "vg_tamer1",
            "name": "TAMER",
            "portrait": "gentleman",
            "prize": 1720,
            "intro": [
              "POKéMON and I, we make wonderful music together!"
            ],
            "loseText": "You are in perfect harmony!",
            "after": [
              "Do you know the identity of our GYM LEADER?"
            ],
            "party": [
              [
                "arbok",
                43
              ],
              [
                "tauros",
                43
              ]
            ]
          }
        }
      ],
      "signs": []
    },
    "route_23": {
      "name": "ROUTE 23",
      "music": "route",
      "indoor": false,
      "grid": [
        "TTTTTTXXXXXXXXTTTTTT",
        "TTTTTTXxxpDxxXTTTTTT",
        "TTTTTTppppppppTTTTTT",
        "TTTTTTpp!pppppTTTTTT",
        "TTTTggggppppggggTTTT",
        "TTTTggggppppggggTTTT",
        "TTTTT===pppp===TTTTT",
        "TTTTT===pppp===TTTTT",
        "TTTTggggppppggggTTTT",
        "TTTTggggppppggggTTTT",
        "TTTT~~~~~~~~~~~TTTTT",
        "TTTT~~~~pppp~~~TTTTT",
        "TTTT~~~~pppp~~~TTTTT",
        "TTTT~~~~~~~~~~~TTTTT",
        "TTTTT===pppp===TTTTT",
        "TTTTggggppppggggTTTT",
        "TTTTggggppppggggTTTT",
        "TTTTT===pppp===TTTTT",
        "TTTTppppppppppppTTTT",
        "TTTTpp!pppppppppTTTT",
        "TTTTppppppppppppTTTT",
        "TTTTTTppppppppTTTTTT",
        "TTTTTTppppppppTTTTTT",
        "TTTTTTTTppppTTTTTTTT"
      ],
      "warps": [
        {
          "x": 8,
          "y": 23,
          "to": "route_22",
          "toX": 8,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 23,
          "to": "route_22",
          "toX": 8,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 23,
          "to": "route_22",
          "toX": 8,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 11,
          "y": 23,
          "to": "route_22",
          "toX": 8,
          "toY": 6,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 1,
          "to": "victory_road_1f",
          "toX": 9,
          "toY": 13,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "r23_g1",
          "style": "guard",
          "x": 12,
          "y": 17,
          "dir": "left",
          "text": [
            "You can pass here only if you have the BOULDERBADGE and CASCADEBADGE!",
            "Oh! You have all 8 KANTO BADGEs! Go right ahead!"
          ]
        },
        {
          "id": "r23_g2",
          "style": "guard",
          "x": 7,
          "y": 14,
          "dir": "right",
          "text": [
            "THUNDERBADGE, RAINBOWBADGE, SOULBADGE, MARSHBADGE... All verified!"
          ]
        },
        {
          "id": "r23_g3",
          "style": "guard",
          "x": 12,
          "y": 7,
          "dir": "left",
          "text": [
            "VOLCANOBADGE and EARTHBADGE! You are worthy of VICTORY ROAD and the POKéMON LEAGUE!"
          ]
        }
      ],
      "signs": [
        {
          "x": 8,
          "y": 3,
          "text": [
            "VICTORY ROAD GATE - POKéMON LEAGUE"
          ]
        },
        {
          "x": 6,
          "y": 19,
          "text": [
            "ROUTE 23",
            "POKéMON LEAGUE BADGE CHECKPOINT"
          ]
        }
      ]
    },
    "victory_road_1f": {
      "name": "VICTORY ROAD 1F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxXXXXxxxxxxXXXXxxX",
        "XxxXxxXxxllxxXxxXxxX",
        "XxxxxxXxxxxxxXxxxxxX",
        "XxxxxxXxxxxxxXxxxxxX",
        "XxxXXXXxx55xxXXXXxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxXXXXxxXXXXxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XXXXXXXXXmmXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 14,
          "to": "route_23",
          "toX": 10,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 14,
          "to": "route_23",
          "toX": 10,
          "toY": 2,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 3,
          "to": "victory_road_2f",
          "toX": 9,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 3,
          "to": "victory_road_2f",
          "toX": 10,
          "toY": 13,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "vr1_boulder",
          "style": "boulder",
          "x": 9,
          "y": 8,
          "dir": "down",
          "pushable": true
        },
        {
          "id": "vr1_t1",
          "style": "girl",
          "x": 5,
          "y": 7,
          "dir": "right",
          "trainer": {
            "id": "vr1_coolf",
            "name": "COOLTRAINER",
            "portrait": "girl",
            "prize": 1540,
            "intro": [
              "I wonder if you are good enough for me!"
            ],
            "loseText": "I lost out!",
            "after": [
              "I never wanted to lose to anybody!"
            ],
            "party": [
              [
                "persian",
                44
              ],
              [
                "ponyta",
                44
              ],
              [
                "rapidash",
                44
              ],
              [
                "vulpix",
                44
              ],
              [
                "ninetales",
                44
              ]
            ]
          }
        }
      ],
      "signs": []
    },
    "victory_road_2f": {
      "name": "VICTORY ROAD 2F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXDDXXXXXXXXX",
        "XxxxxxxxxppxxxxxxxxX",
        "XxxXXXXxxppxxXXXXxxX",
        "XxxXxxXxxppxxXxxXxxX",
        "XxxXxxxxxppxxxxxXxxX",
        "XxxXxxxxxxxxxxxxXxxX",
        "XxxXXXXxxxxxxXXXXxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxXXXXxxXXXXxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxIIxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 11,
          "to": "victory_road_1f",
          "toX": 9,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 11,
          "to": "victory_road_1f",
          "toX": 10,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 0,
          "to": "indigo_plateau_lobby",
          "toX": 7,
          "toY": 11,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 0,
          "to": "indigo_plateau_lobby",
          "toX": 8,
          "toY": 11,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "moltres_boss",
          "style": "bird_fire",
          "x": 15,
          "y": 4,
          "dir": "down",
          "onInteract": "legendary_moltres",
          "hideFlag": "moltresGone"
        },
        {
          "id": "vr2_boulder",
          "style": "boulder",
          "x": 10,
          "y": 7,
          "dir": "down",
          "pushable": true
        },
        {
          "id": "vr2_t1",
          "style": "hiker",
          "x": 5,
          "y": 4,
          "dir": "right",
          "trainer": {
            "id": "vr2_bb",
            "name": "BLACKBELT",
            "portrait": "hiker",
            "prize": 1075,
            "intro": [
              "VICTORY ROAD is the final test for trainers!"
            ],
            "loseText": "Aiyah!",
            "after": [
              "If you get stuck, try moving some boulders around!"
            ],
            "party": [
              [
                "machoke",
                43
              ],
              [
                "machop",
                43
              ],
              [
                "machamp",
                43
              ]
            ]
          }
        },
        {
          "id": "vr2_t2",
          "style": "gentleman",
          "x": 13,
          "y": 9,
          "dir": "left",
          "trainer": {
            "id": "vr2_jug",
            "name": "JUGGLER",
            "portrait": "rocker",
            "prize": 1435,
            "intro": [
              "Ah, so you wish to challenge the ELITE FOUR?"
            ],
            "loseText": "You got me!",
            "after": [
              "{RIVAL} also came through here!"
            ],
            "party": [
              [
                "drowzee",
                41
              ],
              [
                "hypno",
                41
              ],
              [
                "kadabra",
                41
              ],
              [
                "alakazam",
                41
              ]
            ]
          }
        }
      ],
      "signs": []
    },
    "indigo_plateau_lobby": {
      "name": "INDIGO PLATEAU",
      "music": "town",
      "indoor": true,
      "grid": [
        "#######DD#######",
        "#,,,,,,,,,,,,,,#",
        "#,,A,,,,,,,,A,,#",
        "#,,,,,,,,,,,,,,#",
        "#,,vv,,,,hu,,P,#",
        "#,,vv,,,,uu,,,,#",
        "#,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,#",
        "#,,t,,,,,,,,t,,#",
        "#,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,#",
        "#######mm#######"
      ],
      "warps": [
        {
          "x": 7,
          "y": 11,
          "to": "victory_road_2f",
          "toX": 9,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 8,
          "y": 11,
          "to": "victory_road_2f",
          "toX": 10,
          "toY": 1,
          "dir": "down"
        },
        {
          "x": 7,
          "y": 0,
          "to": "loreleis_room",
          "toX": 5,
          "toY": 10,
          "dir": "up"
        },
        {
          "x": 8,
          "y": 0,
          "to": "loreleis_room",
          "toX": 6,
          "toY": 10,
          "dir": "up"
        }
      ],
      "npcs": [
        {
          "id": "indigo_nurse",
          "style": "nurse",
          "x": 10,
          "y": 5,
          "dir": "down",
          "onInteract": "heal"
        },
        {
          "id": "indigo_clerk",
          "style": "clerk",
          "x": 2,
          "y": 5,
          "dir": "right",
          "onInteract": "mart",
          "shopItems": [
            "ultraball",
            "hyperpotion",
            "maxpotion",
            "fullrestore",
            "revive",
            "fullheal"
          ]
        },
        {
          "id": "indigo_guide",
          "style": "guide",
          "x": 5,
          "y": 2,
          "dir": "down",
          "text": [
            "Yo! Champ in making!",
            "At POKéMON LEAGUE, you have to face the ELITE FOUR in succession.",
            "If you lose, you have to start all over again! This is it! Go for it!"
          ]
        }
      ],
      "signs": []
    },
    "loreleis_room": {
      "name": "LORELEI's ROOM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "#####DD#####",
        "#,,,,,,,,,,#",
        "#,~,,,,,,~,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,~,,,,,,~,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,~,,,,,,~,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 0,
          "to": "brunos_room",
          "toX": 5,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4LoreleiDone"
        },
        {
          "x": 6,
          "y": 0,
          "to": "brunos_room",
          "toX": 6,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4LoreleiDone"
        }
      ],
      "npcs": [
        {
          "id": "e4_lorelei",
          "style": "lorelei",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "e4_lorelei",
          "winFlag": "e4LoreleiDone"
        }
      ],
      "signs": []
    },
    "brunos_room": {
      "name": "BRUNO's ROOM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "%%%%%DD%%%%%",
        "%::::::::::%",
        "%:O::::::O:%",
        "%::::::::::%",
        "%::::::::::%",
        "%:O::::::O:%",
        "%::::::::::%",
        "%::::::::::%",
        "%:O::::::O:%",
        "%::::::::::%",
        "%::::::::::%",
        "%%%%%%%%%%%%"
      ],
      "warps": [
        {
          "x": 5,
          "y": 0,
          "to": "agathas_room",
          "toX": 5,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4BrunoDone"
        },
        {
          "x": 6,
          "y": 0,
          "to": "agathas_room",
          "toX": 6,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4BrunoDone"
        }
      ],
      "npcs": [
        {
          "id": "e4_bruno",
          "style": "bruno",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "e4_bruno",
          "winFlag": "e4BrunoDone"
        }
      ],
      "signs": []
    },
    "agathas_room": {
      "name": "AGATHA's ROOM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "77777DD77777",
        "766666666667",
        "76@666666@67",
        "766666666667",
        "766666666667",
        "76@666666@67",
        "766666666667",
        "766666666667",
        "76@666666@67",
        "766666666667",
        "766666666667",
        "777777777777"
      ],
      "warps": [
        {
          "x": 5,
          "y": 0,
          "to": "lances_room",
          "toX": 5,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4AgathaDone"
        },
        {
          "x": 6,
          "y": 0,
          "to": "lances_room",
          "toX": 6,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4AgathaDone"
        }
      ],
      "npcs": [
        {
          "id": "e4_agatha",
          "style": "agatha",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "e4_agatha",
          "winFlag": "e4AgathaDone"
        }
      ],
      "signs": []
    },
    "lances_room": {
      "name": "LANCE's ROOM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "#####DD#####",
        "#::::::::::#",
        "#:A::::::A:#",
        "#::::::::::#",
        "#::::::::::#",
        "#:A::::::A:#",
        "#::::::::::#",
        "#::::::::::#",
        "#:A::::::A:#",
        "#::::::::::#",
        "#::::::::::#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 0,
          "to": "champions_room",
          "toX": 5,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4LanceDone"
        },
        {
          "x": 6,
          "y": 0,
          "to": "champions_room",
          "toX": 6,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4LanceDone"
        }
      ],
      "npcs": [
        {
          "id": "e4_lance",
          "style": "lance",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "e4_lance",
          "winFlag": "e4LanceDone"
        }
      ],
      "signs": []
    },
    "champions_room": {
      "name": "CHAMPION's ROOM",
      "music": "gym",
      "indoor": true,
      "grid": [
        "#####DD#####",
        "#,,,,,,,,,,#",
        "#,A,,,,,,A,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,A,,,,,,A,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,A,,,,,,A,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "############"
      ],
      "warps": [
        {
          "x": 5,
          "y": 0,
          "to": "hall_of_fame",
          "toX": 5,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4ChampionDone"
        },
        {
          "x": 6,
          "y": 0,
          "to": "hall_of_fame",
          "toX": 6,
          "toY": 10,
          "dir": "up",
          "requireFlag": "e4ChampionDone"
        }
      ],
      "npcs": [
        {
          "id": "e4_champion",
          "style": "blue",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "e4_champion",
          "winFlag": "e4ChampionDone"
        }
      ],
      "signs": []
    },
    "hall_of_fame": {
      "name": "HALL OF FAME",
      "music": "gym",
      "indoor": true,
      "grid": [
        "#####DD#####",
        "#,,,,,,,,,,#",
        "#,P,,,,,,P,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,P,,,,,,P,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "#,P,,,,,,P,#",
        "#,,,,,,,,,,#",
        "#,,,,,,,,,,#",
        "############"
      ],
      "warps": [],
      "npcs": [
        {
          "id": "hof_oak",
          "style": "oak",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "hof_ceremony"
        }
      ],
      "signs": []
    },
    "power_plant": {
      "name": "POWER PLANT",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "####################",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,[[[[[,,,,[[[[[,,#",
        "#,,[,,,[,,,,[,,,[,,#",
        "#,,[,,,[,,,,[,,,[,,#",
        "#,,[,,,,,,,,[,,,,,,#",
        "#,,[[[[[,,,,[[[[[,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,]]]]]]]],,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,[[[[[,,,,[[[[[,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "#,,,,,,,,,,,,,,,,,,#",
        "##mm################"
      ],
      "warps": [
        {
          "x": 2,
          "y": 13,
          "to": "route_10",
          "toX": 12,
          "toY": 21,
          "dir": "down"
        },
        {
          "x": 3,
          "y": 13,
          "to": "route_10",
          "toX": 12,
          "toY": 21,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "zapdos_boss",
          "style": "bird_elec",
          "x": 15,
          "y": 4,
          "dir": "down",
          "onInteract": "legendary_zapdos",
          "hideFlag": "zapdosGone"
        }
      ],
      "signs": []
    },
    "cerulean_cave_1f": {
      "name": "CERULEAN CAVE 1F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXX",
        "XxxxxxxxxxxxxxxxxxxX",
        "Xxx~~~~xxxxxx~~~~xxX",
        "Xxx~~~~xxllxx~~~~xxX",
        "Xxxxxxxxxxxxx~~~~xxX",
        "XxxXXXXxxxxxxXXXXxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxXXXXXXXXXXxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "Xxx~~~~xxxxxx~~~~xxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XxxxxxxxxppxxxxxxxxX",
        "XXXXXXXXXmmXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 14,
          "to": "cerulean_city",
          "toX": 4,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 14,
          "to": "cerulean_city",
          "toX": 4,
          "toY": 12,
          "dir": "down"
        },
        {
          "x": 9,
          "y": 3,
          "to": "cerulean_cave_b1f",
          "toX": 9,
          "toY": 13,
          "dir": "up"
        },
        {
          "x": 10,
          "y": 3,
          "to": "cerulean_cave_b1f",
          "toX": 10,
          "toY": 13,
          "dir": "up"
        }
      ],
      "npcs": [],
      "signs": []
    },
    "cerulean_cave_b1f": {
      "name": "CERULEAN CAVE B1F",
      "music": "cave",
      "indoor": true,
      "cave": true,
      "grid": [
        "XXXXXXXXXXXXXXXXXXXX",
        "X~~~~~~~~~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~xxxxxx~~~~~~~~~~X",
        "X~~~~pppp~~~~~~~~~~X",
        "X~~~~pppp~~~~~~~~~~X",
        "X~~~~pppp~~~~~~~~~~X",
        "XxxxxppppxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxIIxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XxxxxxxxxxxxxxxxxxxX",
        "XXXXXXXXXXXXXXXXXXXX"
      ],
      "warps": [
        {
          "x": 9,
          "y": 11,
          "to": "cerulean_cave_1f",
          "toX": 9,
          "toY": 4,
          "dir": "down"
        },
        {
          "x": 10,
          "y": 11,
          "to": "cerulean_cave_1f",
          "toX": 10,
          "toY": 4,
          "dir": "down"
        }
      ],
      "npcs": [
        {
          "id": "mewtwo_boss",
          "style": "mewtwo_ow",
          "x": 5,
          "y": 3,
          "dir": "down",
          "onInteract": "legendary_mewtwo",
          "hideFlag": "mewtwoGone"
        }
      ],
      "signs": []
    }
  }
};
