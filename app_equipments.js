// Technology data
const technologies = [
  {
    id: 1,
    name: "DS3 Dodecahedron Speaker",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "건축 음향 측정용 무지향성 음원",
    image: "equipments/room-acoustics-measurement/3-OMNI-5-4.jpg"
  },
  {
    id: 2,
    name: "M30 Measurement Microphone",
    category: "room-acoustics-measurement",
    type: "Earthworks Audio",
    description: "음향측정용 무지향성 마이크로폰",
    image: "equipments/room-acoustics-measurement/earthworks_measurement_M30.jpg"
  },
  {
    id: 3,
    name: "TalkBox",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "음성 명료도 측정용 음원",
    image: "equipments/room-acoustics-measurement/images.jpg"
  },
  {
    id: 4,
    name: "XL2 - MRPRO Acoustic Analyzer",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "휴대용 건축음향, 전기음향 측정 및 분석장비",
    image: "equipments/room-acoustics-measurement/kit-xl2.webp"
  },
  {
    id: 5,
    name: "Fireface UCX II",
    category: "room-acoustics-measurement",
    type: "RME",
    description: "녹음 및 측정용 고성능 오디오 인터페이스",
    image: "equipments/room-acoustics-measurement/RME.png"
  },
  {
    id: 6,
    name: "Turntable",
    category: "speaker-microphone-measurement",
    type: "A49",
    description: "스피커 음향 방사 특성 측정용 턴테이블 장치",
    image: "assets/web/turntable4.webp"
  },
  {
    id: 7,
    name: "FINE Cone",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "라우드스피커 유닛 진동판 설계 및 분석 소프트웨어",
    image: "assets/web/fine-cone-hero.webp"
  },
  {
    id: 8,
    name: "FINE X-over",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "라우드스피커 크로스오버 설계 소프트웨어",
    image: "equipments/speaker-design-software/FINE-X-over-Full.webp"
  },
  {
    id: 9,
    name: "FINE Box",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "라우드스피커 인클로저 설계 소프트웨어",
    image: "equipments/speaker-design-software/finebox.jpg"
  },
  {
    id: 10,
    name: "FINE Motor",
    category: "speaker-design-software",
    type: "Loudsoft",
    description: "라우드스피커 유닛 구동부 설계 소프트웨어",
    image: "equipments/speaker-design-software/FINEMotorPRO-FEA.webp"
  },
  {
    id: 11,
    name: "APx555 B Series",
    category: "speaker-microphone-measurement",
    type: "Audio Precision",
    description: "국제 표준 전기음향 측정 및 분석 장비",
    image: "assets/web/APx555-B-Series.webp"
  },
  {
    id: 12,
    name: "GRAS 43AG Ear Simulator Kit",
    category: "speaker-microphone-measurement",
    type: "GRAS Sound & Vibration",
    description: "헤드폰 및 이어폰 측정용 국제 표쥰 이어 시뮬레이터",
    image: "equipments/speaker-microphone-measurement/audiology_ear_simulators_couplers.jpg"
  },
  {
    id: 13,
    name: "HATS Type 4128-C",
    category: "speaker-microphone-measurement",
    type: "Bruel & Kjaer",
    description: "음향 통신기기 측정용 국제 표준 머리 및 몸통 시뮬레이터(HATS)",
    image: "equipments/speaker-microphone-measurement/B&K 4128C.jpg"
  },
  {
    id: 14,
    name: "DSX-8000 Cable Analyzer",
    category: "speaker-microphone-measurement",
    type: "Fluke Networks",
    description: "국제 표준 이더넷 케이블 측정 및 분석 장비",
    image: "equipments/speaker-microphone-measurement/Fn-dsx-8000mi_01f_ko.jpg"
  },
  {
    id: 15,
    name: "Production Analyzer",
    category: "speaker-microphone-measurement",
    type: "Klippel",
    description: "국제 표준 라우드스피커 측정 및 분석 장비",
    image: "assets/web/klippel-production-analyzer.webp"
  },
  {
    id: 16,
    name: "LibreVNA",
    category: "speaker-microphone-measurement",
    type: "LibreVNA",
    description: "디지털 케이블 측정용 벡터 네트워크 분석기",
    image: "equipments/speaker-microphone-measurement/LibreVNA-2-0-100KHz-6GHz-USB-2-6-PCB.webp"
  },
  {
    id: 17,
    name: "AmpConnect ISC",
    category: "speaker-microphone-measurement",
    type: "Listen Inc",
    description: "국제 표쥰 음향기기 측정 및 분석 장비",
    image: "equipments/speaker-microphone-measurement/listen ampconnect.jpg"
  },
  {
    id: 18,
    name: "Active Loadbox",
    category: "speaker-microphone-measurement",
    type: "Audio Graph",
    description: "파워앰프 정밀 측정용 장비",
    image: "assets/catalog/loadbox.webp"
  },
  {
    id: 19,
    name: "무향 챔버",
    category: "speaker-microphone-measurement",
    type: "Sontek",
    description: "이어폰/헤드폰/ 마이크로폰 음향 및 통화품질 측정",
    image: "equipments/speaker-microphone-measurement/Sontek_anechoicbox.jpg"
  },
  {
    id: 20,
    name: "SoundConnect mic power supply",
    category: "speaker-microphone-measurement",
    type: "Listen Inc",
    description: "측정용 마이크로폰 전원 공급 및 제어 장치",
    image: "assets/catalog/soundconnect.jpg"
  },
  {
    id: 21,
    name: "PA3",
    category: "room-acoustics-measurement",
    type: "NTi Audio",
    description: "무지향성 스피커 전용 파워앰프",
    image: "equipments/room-acoustics-measurement/nti_pa3.jpeg"
  },
  {
    id: 22,
    name: "CAL200",
    category: "speaker-microphone-measurement",
    type: "Larson Davis",
    description: "측정용 마이크로폰 교정장치",
    image: "assets/catalog/cal200.jpg"
  },
  {
    id: 23,
    name: "B20",
    category: "miscellaneous-test-equipment",
    type: "HIKMICRO",
    description: "전자회로 및 장비의 열 특성 분석용 열화상 카메라",
    image: "equipments/miscellaneous-test-equipment/B20.png"
  },
  {
    id: 24,
    name: "무향실",
    category: "speaker-microphone-measurement",
    type: "Sontek",
    description: "음향 측정용 완전무향실",
    image: "assets/web/anechoic-chamber.webp"
  },
  {
    id: 25,
    name: "Audio Power Amplifier Type 2716-C",
    category: "speaker-microphone-measurement",
    type: "Bruel & Kjaer",
    description: "정밀 음향 측정용 파워앰프",
    image: "assets/catalog/2716-c.jpg"
  },
  {
    id: 26,
    name: "FLEXUS FX100",
    category: "speaker-microphone-measurement",
    type: "NTi Audio",
    description: "국제표준 다기능 오디오 및 음향 분석장비",
    image: "assets/catalog/fx100.jpg"
  },
  {
    id: 27,
    name: "Turntable TT01",
    category: "speaker-microphone-measurement",
    type: "NTi Audio",
    description: "마이크로폰 지향성 측정용 턴테이블",
    image: "assets/web/nti_turntable.webp"
  },
  {
    id: 28,
    name: "SG-2423B",
    category: "speaker-microphone-measurement",
    type: "Sigma eltec",
    description: "스피커 이음 분석용 주파수 발생기",
    image: "equipments/speaker-microphone-measurement/SigmaEltech SG-2423B.jpg"
  },
  {
    id: 29,
    name: "VOLTAGE DETECTOR 3480",
    category: "miscellaneous-test-equipment",
    type: "Hioki",
    description: "전기회로 전압 유/무 체크용 비접촉식 검전기",
    image: "equipments/miscellaneous-test-equipment/hioki_3480.jpeg"
  },
  {
    id: 30,
    name: "TDS 2024B",
    category: "miscellaneous-test-equipment",
    type: "Tektronix",
    description: "전기신호 파형 분석용 디지털 오실로스코프",
    image: "assets/web/Tektronix_TDS2024B.webp"
  },
  {
    id: 31,
    name: "TS250",
    category: "miscellaneous-test-equipment",
    type: "Accel Instrument",
    description: "초음파 전용 앰프",
    image: "equipments/miscellaneous-test-equipment/ts250.jpg"
  },
  {
    id: 32,
    name: "Active Probe AP020",
    category: "miscellaneous-test-equipment",
    type: "Lecroy",
    description: "전원 측정용 전압 강하 장치",
    image: "assets/web/AP020-2.webp"
  },
  {
    id: 33,
    name: "liteVNA",
    category: "miscellaneous-test-equipment",
    type: "VNA",
    description: "RF 회로 및 안테나 특성 분석용 벡터 네트워크 분석기",
    image: "equipments/miscellaneous-test-equipment/litevna.jpeg"
  },
  {
    id: 34,
    name: "tinySA",
    category: "miscellaneous-test-equipment",
    type: "SA",
    description: "소형 휴대용 스펙트럼 분석기",
    image: "equipments/miscellaneous-test-equipment/tinysa.jpeg"
  },
  {
    id: 35,
    name: "돌비 애트모스 시연실",
    category: "room-acoustics-measurement",
    type: "A49",
    description: "몰입형 음향 콘텐츠 제작 및 평가를 위한 돌비 애트모스 시연",
    image: "assets/web/dolby-room.webp"
  }
];
