// Technology data
const technologies = [
  {
    id: 1,
    name: "DS3 Dodecahedron Speaker",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "Omnidirectional sound source for room acoustic measurement",
    image: "equipments/room-acoustics-measurement/3-OMNI-5-4.jpg"
  },
  {
    id: 2,
    name: "M30 Measurement Microphone",
    category: "room-acoustics-measurement",
    type: "Earthworks Audio",
    description: "Omnidirectional microphone for acoustic measurement",
    image: "equipments/room-acoustics-measurement/earthworks_measurement_M30.jpg"
  },
  {
    id: 3,
    name: "TalkBox",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "Sound source for speech intelligibility measurement",
    image: "equipments/room-acoustics-measurement/images.jpg"
  },
  {
    id: 4,
    name: "XL2 - MRPRO Acoustic Analyzer",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "Portable room acoustic, electro-acoustic measurement and analysis equipment",
    image: "equipments/room-acoustics-measurement/kit-xl2.webp"
  },
  {
    id: 5,
    name: "Fireface UCX II",
    category: "room-acoustics-measurement",
    type: "RME",
    description: "High-performance audio interface for recording and measurement",
    image: "equipments/room-acoustics-measurement/RME.png"
  },
  {
    id: 6,
    name: "Turntable",
    category: "speaker-microphone-measurement",
    type: "A49",
    description: "Turntable device for measuring speaker acoustic radiation characteristics",
    image: "assets/web/turntable4.webp"
  },
  {
    id: 7,
    name: "FINE Cone",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "Loudspeaker unit diaphragm design and analysis software",
    image: "assets/web/fine-cone-hero.webp"
  },
  {
    id: 8,
    name: "FINE X-over",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "Loudspeaker crossover design software",
    image: "equipments/speaker-design-software/FINE-X-over-Full.webp"
  },
  {
    id: 9,
    name: "FINE Box",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "Loudspeaker enclosure design software",
    image: "equipments/speaker-design-software/finebox.jpg"
  },
  {
    id: 10,
    name: "FINE Motor",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "Loudspeaker unit motor design software",
    image: "equipments/speaker-design-software/FINEMotorPRO-FEA.webp"
  },
  {
    id: 11,
    name: "APx555 B Series",
    category: "speaker-microphone-measurement",
    type: "Audio Precision",
    description: "International standard electro-acoustic measurement and analysis equipment",
    image: "assets/web/APx555-B-Series.webp"
  },
  {
    id: 12,
    name: "GRAS 43AG Ear Simulator Kit",
    category: "speaker-microphone-measurement",
    type: "GRAS Sound & Vibration",
    description: "International standard ear simulator for headphone and earphone measurement",
    image: "equipments/speaker-microphone-measurement/audiology_ear_simulators_couplers.jpg"
  },
  {
    id: 13,
    name: "HATS Type 4128-C",
    category: "speaker-microphone-measurement",
    type: "Bruel & Kjaer",
    description: "International standard Head and Torso Simulator (HATS) for acoustic communication device measurement",
    image: "equipments/speaker-microphone-measurement/B&K 4128C.jpg"
  },
  {
    id: 14,
    name: "DSX-8000 Cable Analyzer",
    category: "speaker-microphone-measurement",
    type: "Fluke Networks",
    description: "International standard Ethernet cable measurement and analysis equipment",
    image: "equipments/speaker-microphone-measurement/Fn-dsx-8000mi_01f_ko.jpg"
  },
  {
    id: 15,
    name: "Production Analyzer",
    category: "speaker-microphone-measurement",
    type: "Klippel",
    description: "International standard loudspeaker measurement and analysis equipment",
    image: "assets/web/klippel-production-analyzer.webp"
  },
  {
    id: 16,
    name: "LibreVNA",
    category: "speaker-microphone-measurement",
    type: "LibreVNA",
    description: "Vector network analyzer for digital cable measurement",
    image: "equipments/speaker-microphone-measurement/LibreVNA-2-0-100KHz-6GHz-USB-2-6-PCB.webp"
  },
  {
    id: 17,
    name: "AmpConnect ISC",
    category: "speaker-microphone-measurement",
    type: "Listen Inc",
    description: "International standard acoustic equipment measurement and analysis equipment",
    image: "equipments/speaker-microphone-measurement/listen ampconnect.jpg"
  },
  {
    id: 18,
    name: "Active Loadbox",
    category: "speaker-microphone-measurement",
    type: "Audio Graph",
    description: "Precise active load for power amplifiers",
    image: "assets/catalog/loadbox.webp"
  },
  {
    id: 19,
    name: "Anechoic Chamber",
    category: "speaker-microphone-measurement",
    type: "Sontek",
    description: "Acoustic and call quality measurement for earphones/headphones/microphones",
    image: "equipments/speaker-microphone-measurement/Sontek_anechoicbox.jpg"
  },
  {
    id: 20,
    name: "SoundConnect mic power supply",
    category: "speaker-microphone-measurement",
    type: "Listen Inc",
    description: "Power supply and control unit for measurement microphones",
    image: "assets/catalog/soundconnect.jpg"
  },
  {
    id: 21,
    name: "PA3",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "Dedicated power amplifier for omnidirectional speakers",
    image: "equipments/room-acoustics-measurement/nti_pa3.jpeg"
  },
  {
    id: 22,
    name: "CAL200",
    category: "speaker-microphone-measurement",
    type: "Larson Davis",
    description: "Measurement microphone calibrator",
    image: "assets/catalog/cal200.jpg"
  },
  {
    id: 23,
    name: "B20",
    category: "miscellaneous-test-equipment",
    type: "HIKMICRO",
    description: "Thermal imaging camera for analyzing thermal characteristics of electronic circuits and equipment",
    image: "equipments/miscellaneous-test-equipment/B20.png"
  },
  {
    id: 24,
    name: "Anechoic Room",
    category: "speaker-microphone-measurement",
    type: "Sontek",
    description: "Anechoic room for acoustic measurement",
    image: "assets/web/anechoic-chamber.webp"
  },
  {
    id: 25,
    name: "Audio Power Amplifier Type 2716-C",
    category: "speaker-microphone-measurement",
    type: "Bruel & Kjaer",
    description: "Power amplifier for acoustic measurement",
    image: "assets/catalog/2716-c.jpg"
  },
  {
    id: 26,
    name: "FLEXUS FX100",
    category: "speaker-microphone-measurement",
    type: "NTi Audio",
    description: "International standard multi-function audio and acoustic analysis equipment",
    image: "assets/catalog/fx100.jpg"
  },
  {
    id: 27,
    name: "Turntable TT01",
    category: "speaker-microphone-measurement",
    type: "NTi Audio",
    description: "Turntable for measuring microphone directivity",
    image: "assets/web/nti_turntable.webp"
  },
  {
    id: 28,
    name: "SG-2423B",
    category: "speaker-microphone-measurement",
    type: "Sigma eltec",
    description: "Frequency generator for loudspeaker buzz and rattle analysis",
    image: "equipments/speaker-microphone-measurement/SigmaEltech SG-2423B.jpg"
  },
  {
    id: 29,
    name: "VOLTAGE DETECTOR 3480",
    category: "miscellaneous-test-equipment",
    type: "Hioki",
    description: "Non-contact voltage detector",
    image: "equipments/miscellaneous-test-equipment/hioki_3480.jpeg"
  },
  {
    id: 30,
    name: "TDS 2024B",
    category: "miscellaneous-test-equipment",
    type: "Tektronix",
    description: "Digital oscilloscope for analyzing electrical signal waveforms",
    image: "assets/web/Tektronix_TDS2024B.webp"
  },
  {
    id: 31,
    name: "TS250",
    category: "miscellaneous-test-equipment",
    type: "Accel Instrument",
    description: "Dedicated amplifier for ultrasound",
    image: "equipments/miscellaneous-test-equipment/ts250.jpg"
  },
  {
    id: 32,
    name: "Active Probe AP020",
    category: "miscellaneous-test-equipment",
    type: "Lecroy",
    description: "Voltage attenuator for power measurement",
    image: "assets/web/AP020-2.webp"
  },
  {
    id: 33,
    name: "liteVNA",
    category: "miscellaneous-test-equipment",
    type: "VNA",
    description: "Vector network analyzer for RF circuit and antenna analysis",
    image: "equipments/miscellaneous-test-equipment/litevna.jpeg"
  },
  {
    id: 34,
    name: "tinySA",
    category: "miscellaneous-test-equipment",
    type: "SA",
    description: "Portable spectrum analyzer",
    image: "equipments/miscellaneous-test-equipment/tinysa.jpeg"
  },
  {
    id: 35,
    name: "Dolby Atmos Demo Room",
    category: "room-acoustics-measurement",
    type: "A49",
    description: "Dolby Atmos demonstration for immersive audio contents production and evaluation",
    image: "assets/web/dolby-room.webp"
  }
];
