var APP_DATA = {
  "scenes": [
    {
      "id": "0-majlis",
      "name": "Majlis",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 1.6006694580783591,
          "pitch": 0.051348303788264715,
          "rotation": 3.141592653589793,
          "target": "1-living-room"
        },
        {
          "yaw": 0.7938249252919594,
          "pitch": 0.047534931571645345,
          "rotation": 0,
          "target": "2-wash-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-room",
      "name": "living room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.7620960392027332,
          "pitch": 0.09008545576581284,
          "rotation": 3.141592653589793,
          "target": "0-majlis"
        },
        {
          "yaw": -0.4664206447320822,
          "pitch": 0.03570501393913439,
          "rotation": 0.7853981633974483,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-wash-",
      "name": "Wash ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -1.475857841838856,
          "pitch": -0.026921290086960425,
          "rotation": 0,
          "target": "5-main-kitchen"
        },
        {
          "yaw": -0.9195315040804388,
          "pitch": 0.057576553618652326,
          "rotation": 3.141592653589793,
          "target": "3-dining"
        },
        {
          "yaw": 1.0495224705891584,
          "pitch": 0.03146236765126531,
          "rotation": 3.141592653589793,
          "target": "1-living-room"
        },
        {
          "yaw": 1.9290025551422616,
          "pitch": 0.04997171440400372,
          "rotation": 9.42477796076938,
          "target": "0-majlis"
        },
        {
          "yaw": -2.1175748191694,
          "pitch": 0.004752681276441351,
          "rotation": 5.497787143782138,
          "target": "4-bedroom-ff"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4603531997884787,
          "pitch": -0.10588101441559772,
          "rotation": 3.141592653589793,
          "target": "5-main-kitchen"
        },
        {
          "yaw": 1.2268586675316087,
          "pitch": 0.05686948291617,
          "rotation": 3.141592653589793,
          "target": "2-wash-"
        },
        {
          "yaw": 1.6255787521163443,
          "pitch": 0.05702022900946346,
          "rotation": 0,
          "target": "1-living-room"
        },
        {
          "yaw": 2.133753187839729,
          "pitch": 0.003335920027165429,
          "rotation": 1.5707963267948966,
          "target": "4-bedroom-ff"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bedroom-ff",
      "name": "Bedroom ff",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 2.2641884957505667,
          "pitch": 0.04436623618931357,
          "rotation": 5.497787143782138,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-main-kitchen",
      "name": "Main Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 2.45276837345539,
          "pitch": -0.04278064129902326,
          "rotation": 1.5707963267948966,
          "target": "6-maid-kitchen"
        },
        {
          "yaw": 1.4074300249302745,
          "pitch": 0.05126049655549991,
          "rotation": 3.141592653589793,
          "target": "3-dining"
        },
        {
          "yaw": 1.598076493373938,
          "pitch": 0.01828364898548429,
          "rotation": 0,
          "target": "1-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-maid-kitchen",
      "name": "Maid Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.46770148114172194,
          "pitch": -0.06996913717709319,
          "rotation": 0,
          "target": "5-main-kitchen"
        },
        {
          "yaw": 2.9863045036175633,
          "pitch": -0.22190467062608477,
          "rotation": 3.141592653589793,
          "target": "7-utility-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-utility-",
      "name": "Utility ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.27369194435000566,
          "pitch": -0.0983047701681734,
          "rotation": 0,
          "target": "5-main-kitchen"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
