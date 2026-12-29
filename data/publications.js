/*
 * Publications · 논문
 * ------------------------------------------------------------------
 * †first author / *corresponding author
 * 새 논문은 해당 목록(international / domestic)의 맨 위에 추가하세요. 번호는 자동으로 매겨집니다.
 *
 *  authors : 저자 (†, * 그대로 표기)
 *            __이름__ → 진한 글씨 + 밑줄 (이하은 교수)    예) __H. Lee*__
 *            **이름** → 진한 글씨 (연구실 구성원)          예) **J. Park†**
 *  title   : 논문 제목
 *  venue   : 저널/학회명 (기울임으로 표시)
 *  detail  : 권·호·페이지·장소·날짜 등 나머지 정보 (선택)
 *  year    : 연도 (선택)
 *  status  : "under review" 등 (선택)
 *  metric  : "IF 6.1, JCR top 5.2%" 등 (선택)
 *  link    : DOI 등 링크 (선택)
 */
window.AITEL = window.AITEL || {};
window.AITEL.publications = {
  international: [
    {
      authors: "**M. Jung†**, **J. Park**, __H. Lee*__",
      title: "Parametric POD-Based Surrogate Modeling of Three-Dimensional Thermal Stress Fields in Radiant Tubes",
      status: "submitted"
    },
    {
      authors: "Y. Kim†, J. Nam, S. Lee, __H. Lee__, H. Lee*",
      title: "Spatially Selective Thermal Coupling for Crosstalk Mitigation in AI Accelerators",
      status: "submitted"
    },
    {
      authors: "S. Lee†, N. Kang, G. Geum, C. Han, D. Shin, __H. Lee*__, J. Choe, H. Lee*",
      title: "Directional Pin-Fin Arrays for Multi-Nozzle Jet Impingement Cooling of High-Heat-Flux SiC Power Modules",
      venue: "Applied Thermal Engineering",
      detail: "315 (2027) 134481", year: 2027, metric: "IF 6.1, JCR top 5.2%"
    },
    {
      authors: "J. Lee†, **J. Park†**, J. Park, K. Kim, K. Yu, H.-J. Pyo, __H. Lee*__, H. Lee*",
      title: "Coupled Thermal-Electromagnetic Performance of Slot-Integrated Vapor Chambers in High-Speed Hairpin Motors",
      status: "in revision"
    },
    {
      authors: "__H. Lee†__, H. Lee*",
      title: "Physics-Constrained Machine Learning for Enhanced Prediction of Critical Heat Flux in Pool Boiling",
      status: "in revision"
    },
    {
      authors: "Y. Kim†, C. Yoon, __H. Lee__, C. Han, D. Shin, S. Lee*, H. Lee*",
      title: "Physics-Informed Thermal Spreading Prediction Enabling High-Power Multichip Modules",
      venue: "International Communications in Heat and Mass Transfer",
      detail: "(2026), 112739", year: 2026
    },
    {
      authors: "Y. Kim†, __H. Lee*__, S. Jeong, N. Kang, C. Han, D. Shin, H. Lee*",
      title: "Physics-Guided Genetic Algorithm for Optimization of Multi-Jet Impingement Cooling",
      venue: "Applied Thermal Engineering",
      detail: "(2026), 129889", year: 2026, metric: "IF 6.1, JCR top 5.2%"
    },
    {
      authors: "D. Kong†, H. Kwon, __H. Lee__, H. Lee, M. Asheghi, K. E. Goodson*",
      title: "Computational Fluid Dynamics Modeling and Optimization of Large-Scale (3 CM× 3 CM) Silicon-Based Embedded Microchannels With Three-Dimensional Manifold Microcoolers",
      venue: "Journal of Electronic Packaging",
      detail: "(2025)", year: 2025
    },
    {
      authors: "__H. Lee†__, C. Lee, H. Lee*",
      title: "Physics-informed machine learning for enhanced predicting condensation heat transfer",
      venue: "Energy and AI",
      detail: "(2025)", year: 2025, metric: "IF 9.6, JCR top 6.9%"
    },
    {
      authors: "__H. Lee†__, G. Lee, K. Kim, D. Kong, H. Lee*",
      title: "Multimodal machine learning for predicting heat transfer characteristics in micro-pin fin heat sinks",
      venue: "Case Studies in Thermal Engineering",
      detail: "(2024), 57, 104331", year: 2024, metric: "IF 6.4, JCR top 5.8%"
    },
    {
      authors: "__H. Lee†__, K. Kim, D. Kong, D. Lee, H. Jun, H. Lee*",
      title: "Dynamic artificial neural network model for ultra-low temperature prediction in hydrogen storage tank",
      venue: "Journal of Energy Storage",
      detail: "(2023), 69, 107866", year: 2023, metric: "IF 8.9, JCR top 16.7%"
    },
    {
      authors: "K. Kim†, __H. Lee__, M. Kang, G. Lee, K. Jung, C. R. Kharangate, M. Asheghi, K. E. Goodson, H. Lee*",
      title: "A machine learning approach for predicting heat transfer characteristics in micro-pin fin heat sinks",
      venue: "Int. J. Heat Mass Transfer",
      detail: "194 (2022) 123087", year: 2022, metric: "IF 5.0, JCR top 9.7%"
    },
    {
      authors: "E. Cho†, __H. Lee†__, D. Jung, M. Kang, G. Lee, S. Lee, C.R. Kharangate, H. Ha, S. Huh, H. Lee*",
      title: "A neural network model for free-falling condensation heat transfer in the presence of non-condensable gases",
      venue: "Int. J. Thermal Science",
      detail: "(2022) 107202", year: 2022, metric: "IF 4.9, JCR top 15%"
    },
    {
      authors: "__H. Lee†__, M. Kang†, K.W. Jung, C.R. Kharangate, S. Lee, M. Iyengar, C. Malone, M. Asheghi, K.E. Goodson, H. Lee*",
      title: "An artificial neural network model for predicting frictional pressure drop in micro-pin fin heat sinks",
      venue: "Applied Thermal Engineering",
      detail: "(2021) 117012", year: 2021, metric: "IF 6.1, JCR top 5.2%"
    },
    {
      authors: "D. Jung†, __H. Lee__, D. Kong, E. Cho, K.W. Jung, C.R. Kharangate, M. Iyengar, C. Malone, M. Asheghi, K.E. Goodson, H. Lee*",
      title: "Thermal design and management of micro-pin fin heat sinks for energy-efficient three-dimensional stacked integrated circuits",
      venue: "Int. J. Heat Mass Transfer",
      detail: "175 (2021) 121192", year: 2021, metric: "IF 5.0, JCR top 9.7%"
    }
  ],

  domestic: [
    {
      authors: "**M. Jung†**, **J. Park**, __H. Lee*__",
      title: "Parametric POD-Based Surrogate Modeling of Three-Dimensional Thermal Stress Fields in Radiant Tubes",
      venue: "2026 Winter Conference of the Korean Society for Fluid Machinery",
      detail: "Jeju, Republic of Korea, December 1–5, 2026.", year: 2026
    },
    {
      authors: "**G. Kim†**, __H. Lee*__",
      title: "POD-Informed Symbolic Regression for Predicting Heat Transfer and Pressure Drop across Diverse Pin-Fin Geometries",
      venue: "2026 Winter Conference of the Korean Society for Fluid Machinery",
      detail: "Jeju, Republic of Korea, December 1–5, 2026.", year: 2026
    },
    {
      authors: "**J. Kwon†**, Y. Kim, H. Park, S. Kwon, N. Kang, H. Lee, __H. Lee*__",
      title: "2.5D Topology Optimization of Multichannel Heat Sinks for Power Module Cooling",
      venue: "2026 Winter Conference of the Korean Society for Fluid Machinery",
      detail: "Jeju, Republic of Korea, December 1–5, 2026.", year: 2026
    },
    {
      authors: "**S. Kim†**, **G. Kim**, __H. Lee*__",
      title: "Multi-Objective Optimization of a Fluid-Jet Nozzle Using Multiple Surrogate Models",
      venue: "2026 Winter Conference of the Korean Society for Fluid Machinery",
      detail: "Jeju, Republic of Korea, December 1–5, 2026.", year: 2026
    },
    {
      authors: "**J. Park†**, J. Hwang, H. Park, S. Kwon, N. Kang, H. Lee*, __H. Lee*__",
      title: "Optimization of Multichannel Heat Sinks for Double-Sided Cooling of Power Modules Using a Physics-Informed Surrogate Model",
      venue: "2026 Winter Conference of the Korean Society for Fluid Machinery",
      detail: "Jeju, Republic of Korea, December 1–5, 2026.", year: 2026
    },
    {
      authors: "**J. Park†**, Y. Kim, __H. Lee__, H. Lee*",
      title: "Two-way Thermal Co-Simulation and PINN Framework for Electric motors",
      venue: "ASME International Technical Conference and Exhibition on Packaging and Integration of Electronic and Photonic Microsystems",
      detail: "San Diego, CA, Oct 26 – Oct 29, 2026.", year: 2026
    },
    {
      authors: "**J. Park†**, J. Lee, Y. Kim, __H. Lee*__, and H. Lee*",
      title: "Two-Way Electromagnetic–Thermal Coupled Analysis Framework for Electric Motor Thermal Management",
      venue: "2026 Summer Conference of the Korean Society for Fluid Machinery (14NCFE)",
      detail: "Pyeongchang, Republic of Korea, July 8–11, 2026.", year: 2026
    },
    {
      authors: "**J. Park†**, **M. Jeong†**, and __H. Lee*__",
      title: "Comparative Analysis of Thermal Stress and Safety Factor in High-Temperature Radiant Tubes Fabricated Using Different Manufacturing Methods",
      venue: "2026 Spring Conference of the Daegu–Gyeongbuk Branch, The Korean Society of Mechanical Engineers",
      detail: "Daegu, Republic of Korea, June 26, 2026.", year: 2026
    },
    {
      authors: "Y. Kim†, __H. Lee__, C. Han, D. Shin and H. Lee*",
      title: "Physics regulated genetic algorithm for optimization of multi-jet impingement cooling",
      venue: "Thermal Engineers of Korean Society of Mechanical Engineers",
      detail: "2025.", year: 2025
    },
    {
      authors: "S. Bae†, __H. Lee__, H. Kim, C. Lee and H. Lee*",
      title: "Analysis of LN₂ cryogenic flow characteristics according to aspect ratio of rectangular microchannel",
      venue: "Thermal Engineers of Korean Society of Mechanical Engineers",
      detail: "2025.", year: 2025
    },
    {
      authors: "__H. Lee†__, C. Lee, D. Kong, H. Lee*",
      title: "Nusselt-constrained physics-driven learning for condensation heat transfer in non-condensable gas",
      venue: "ASME International Technical Conference and Exhibition on Packaging and Integration of Electronic and Photonic Microsystems",
      detail: "San Jose, CA, Oct 8 – Oct 10, 2024.", year: 2024
    },
    {
      authors: "D. Kong†, H. Kwon, __H. Lee__, H. Lee, M. Asheghi, K. E. Goodson*",
      title: "Computational Fluid Dynamics (CFD) modeling and optimization of large-scale (3 cm x 3 cm) silicon-based embedded microchannels with 3D manifold micro-coolers",
      venue: "ASME International Technical Conference and Exhibition on Packaging and Integration of Electronic and Photonic Microsystems",
      detail: "San Jose, CA, Oct 8 – Oct 10, 2024.", year: 2024
    },
    {
      authors: "__H. Lee†__, C. Lee, H. Lee*",
      title: "Physics-driven learning for two phase heat transfer",
      venue: "Korean Society of Mechanical Engineers",
      detail: "Jeju, 2024.", year: 2024
    },
    {
      authors: "__H. Lee†__, H. Lee*, H. Jun, C. Jeong, D. Lee, S. W. Kim",
      title: "Performance analysis of heat exchanger for cryogenic chamber for safety evaluation of hydrogen parts",
      venue: "Trans. Korean Soc. Mech. Eng. B.",
      detail: "46(4) pp. 187~193, 2022.", year: 2022
    },
    {
      authors: "__H. Lee†__, C. Kharangate, H. Lee*",
      title: "Multimodal prediction for flow boiling heat transfer",
      venue: "ASME International Technical Conference and Exhibition on Packaging and Integration of Electronic and Photonic Microsystems",
      detail: "Orange County, CA, Oct 25 – Oct 27, 2022.", year: 2022
    },
    {
      authors: "__H. Lee†__, K. Kim, M. Kang, H. Lee*, H. Jeon, C. Jung, K. Ha, D. Baek, S. Kim",
      title: "Development of dynamic artificial intelligence network model for efficiency and temperature of hydrogen heat exchanger",
      venue: "Korean Automotive Safety Academic Conference",
      detail: "Yeosu, 2021.", year: 2021
    },
    {
      authors: "D. Baek†, H. Jun, __H. Lee__, Y. Kim, G. Lee, H. Lee*",
      title: "Hydrogen component safety evaluation technology and equipment development",
      venue: "Korean Automotive Safety Academic Conference",
      detail: "Jeju, 2020.", year: 2020
    },
    {
      authors: "E. Cho†, D. Jung, __H. Lee__, M. Kang, H. Lee*",
      title: "Prediction modelling of condensation heat transfer in non-condensable gas using artificial neural network",
      venue: "Korean Society of Mechanical Engineers",
      detail: "online, 2020.", year: 2020
    },
    {
      authors: "__H. Lee†__, D. Jung, M. Kang, D. Kong, H. Lee*",
      title: "Analysis of two-phase pressure drop and flow boiling heat transfer in micro-pin fin heat sink",
      venue: "Korean Society of Mechanical Engineers",
      detail: "online, 2020.", year: 2020
    },
    {
      authors: "D. Jung†, D. Kong, M. Kang, __H. Lee__ and H. Lee*",
      title: "Thermal and hydraulic analysis in embedded micro-pin fin arrays for high performance 3D ICS",
      venue: "Thermal engineers of Korean Society of Mechanical Engineers",
      detail: "2019.", year: 2019
    }
  ]
};
