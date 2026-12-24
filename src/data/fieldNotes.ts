// Public writing is kept separate from the university press archive.
export const fieldNotes = [
  {
    slug: 'career-line', category: 'Design',
    title: 'Why Fujitsu gets one station',
    summary: 'Four roles, three employers and one small decision about how to draw a career.',
    paragraphs: [
      'Plot every job title on a train line and two consecutive stops have the same name. The first Fujitsu stop marks July 2021. The second marks September 2022, when the role changed from Systems Engineer to Senior Systems Engineer.',
      'The Career line gives each employer a station. The date underneath records the first year there. Select Fujitsu and both roles appear, each with its own dates and responsibilities.',
      'There is a trade-off. The distance between Daikin and Fujitsu looks the same as the distance between Fujitsu and Rakan KKM, although the gaps are one year and five years. The line shows the order of the stops. The dates tell you how long the journey took.'
    ],
    link: '/experience/', action: 'Explore the career line'
  },
  {
    slug: 'drawing-kl', category: 'Engineering',
    title: 'How the MRT moves across Kuala Lumpur',
    summary: 'The train crosses a strip of canvas just 40 drawing units tall.',
    paragraphs: [
      'Look closely at the buildings behind the train. The lights look scattered, but reload the page and the same windows light up again. The skyline starts with a fixed number, 426, and uses it to generate the positions of the buildings and lights.',
      'The towers, windows and track are drawn once. Before the first train appears, the page saves a thin strip of the image around the track. Each animation frame restores that strip, then draws four carriages and a headlamp a little farther along.',
      'The train starts slowly, speeds up and returns to its original spot. With reduced motion enabled, pressing Run MRT moves it straight to a second position. The skyline stays still in both versions.'
    ],
    link: '/', action: 'Run the MRT'
  }
];
