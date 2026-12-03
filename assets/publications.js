/* Publications data (source: CV_Jonghyeok_LEE.pdf, Dec 2026). Edit this file to update publications.html.
   articles:      { year, title, authors, venue, type, links[{label,url}] }
   presentations: { year, title, authors, event, detail, code | type, links[] }
   awards:        { year, title, org, topic, type } */
window.PUBLICATIONS = {
  updated: '2026-12-02',
  scholar: 'https://scholar.google.com/citations?user=217wzTQAAAAJ&hl=en',
  articles: [
    {
      year: '2027',
      title: 'From detection to evidence: translating satellite rainfall into daily flood extent',
      authors: 'Lee, J., & AghaKouchak, A.',
      venue: '',
      type: 'In preparation'
    },
    {
      year: '2026',
      title: 'Role of river network information in streamflow prediction using Graph WaveNet and entity-aware LSTM models',
      authors: 'Seo, H., Lee, J., Choi, S., Kim, J., & Kim, Y.',
      venue: 'Journal of Hydrology',
      type: 'Journal'
    },
    {
      year: '2022',
      title: 'Prediction of dam inflow based on LSTM-s2s model using Luong attention',
      authors: 'Lee, J., Choi, S., & Kim, Y.',
      venue: 'Journal of Korea Water Resources Association, 55(7), 495–504 (in Korean)',
      type: 'Journal'
    }
  ],
  presentations: [
    {
      year: '2026',
      title: 'From Detection to Evidence: Rainfall-to-Flood Translator from Satellites',
      authors: 'Lee, J., Nguyen, P., Do, S. K., Shearer, E. J., & AghaKouchak, A.',
      event: 'AGU Annual Meeting 2026',
      detail: 'Oral',
      code: 'H31J-03',
      type: 'Oral'
    },
    {
      year: '2025',
      title: 'HuWaSI: Global Human-Centric Water Stress Assessment with CLM5',
      authors: 'Lee, J., & Kim, Y.',
      event: 'Korea Water Resources Association Annual Meeting',
      detail: 'Poster · in Korean · Best Presentation Award',
      type: 'Poster'
    },
    {
      year: '2024',
      title: 'Enhancing CLM5.0 with Sectoral Water Withdrawals: Analysis of Hydrological Impacts',
      authors: 'Lee, J., & Kim, Y.',
      event: 'AGU Annual Meeting 2024, Washington, D.C.',
      detail: 'Poster · Mon 9 Dec 2024',
      code: 'H13O-1199',
      links: [
        { label: 'Poster (PDF)', url: 'https://1drv.ms/b/c/f285a1a56c2ee09d/ETBsfsLu7gdImhT4UWbmtA0BpZmqhNZdyb6ndD7HlPVRcw?e=e7WG0D' },
        { label: 'Code', url: 'https://github.com/HYDRO-CHRIS-LEE/CESM_SECTORAL' }
      ]
    },
    {
      year: '2024',
      title: 'Assessing Streamflow Prediction Performance of GNNs Informed by Hydrological Distances in Watershed Networks',
      authors: 'Lee, J., Kim, J., Choi, S., & Kim, Y.',
      event: 'AGU Annual Meeting 2024, Washington, D.C.',
      detail: 'Poster · Fri 13 Dec 2024',
      code: 'H11T-0991',
      links: [
        { label: 'Poster (PDF)', url: 'https://1drv.ms/b/c/f285a1a56c2ee09d/EcyQuVsBgWVOqH2vvQgDd80BbdksYvXl8YhznrS2L1VGbg?e=CUoxQz' },
        { label: 'Adjacency-matrix tool', url: 'https://github.com/HYDRO-CHRIS-LEE/Hydrological-Adjacency-Matrix/' }
      ]
    },
    {
      year: '2024',
      title: 'Integrating Sectoral Water Usage for Improving Hydrologic Simulations in CLM5.0',
      authors: 'Lee, J., & Kim, Y.',
      event: '9th GEWEX Open Science Conference',
      detail: 'Oral',
      type: 'Oral'
    },
    {
      year: '2024',
      title: 'Improving Streamflow Prediction with Hydrologically-Informed Graph Neural Network for Stream Network',
      authors: 'Lee, J., Kim, J., Choi, S., Hong, M., & Kim, Y.',
      event: 'HydroML Symposium 2024, PNNL, Richland, WA',
      detail: 'Poster',
      type: 'Poster'
    },
    {
      year: '2024',
      title: 'Enhancing Global Hydrologic Variables Assessment with CLM5.0: Incorporating Groundwater Source Sectoral Water Withdrawal',
      authors: 'Lee, J., & Kim, Y.',
      event: 'Korea Water Resources Association Annual Meeting, Jeju',
      detail: 'Oral · in Korean · Best Presentation Award',
      type: 'Oral'
    },
    {
      year: '2023',
      title: 'Enhancing Global Water Resource Assessment with CLM5: Incorporating Flood Irrigation and Groundwater Source Irrigation',
      authors: 'Lee, J., & Kim, Y.',
      event: 'AGU Fall Meeting 2023',
      detail: 'Poster',
      type: 'Poster'
    },
    {
      year: '2023',
      title: 'Improving Dam Inflow Prediction in LSTM-s2s Model with Luong Attention',
      authors: 'Lee, J., & Kim, Y.',
      event: 'Korea Water Resources Association Annual Meeting',
      detail: 'Oral · in Korean',
      type: 'Oral'
    }
  ],
  awards: [
    { year: '2025', title: 'Best Presentation Award', org: 'CEE Resilient Infrastructure Technology Seminar, May 2025', topic: 'Global Water Stress Assessment Using Global Land Surface Model' },
    { year: '2025', title: 'Best Presentation Award', org: 'Korea Water Resources Association, May 2025', topic: 'HuWaSI: Global Human-Centric Water Stress Assessment with CLM5' },
    { year: '2024', title: 'Best Presentation Award', org: 'Korea Water Resources Association, May 2024', topic: 'Enhancing Global Hydrologic Variables Assessment with CLM5.0' },
    { year: '2023', title: 'Commendation', org: 'Korean Society of Civil Engineers, Feb 2023', topic: 'Highest distinction in the department for academic excellence and leadership' },
    { year: '2021', title: 'First Place, Yonsei Social Entrepreneurship Award', org: 'Yonsei University, Fall 2021', topic: 'Preventing climate-change disasters with inflow forecasting' },
    { year: '2017–22', title: "Dean's List, six semesters", org: 'Yonsei University', topic: 'Top 1–10% · Fall 2017, Spring 2020 – Fall 2021, Fall 2022', type: 'Honor' }
  ]
};
