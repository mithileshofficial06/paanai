// Two looks for the same film. Every scene reads its colours and fonts from a Theme.
export type Theme = {
  id: 'riso' | 'terra';
  paper: string; // background
  ink: string; // main text and outlines
  a: string; // first accent ink (riso orange / turmeric)
  b: string; // second accent ink (riso teal / lime white)
  soft: string; // quiet text
  panel: string; // card fill
  dark: boolean;
  display: string; // big headline font
  displayCase: 'upper' | 'title';
  serif: string; // second display voice
  body: string;
  mono: string;
  /** Duotone for real-world footage: shadows -> highlights. */
  duo: [string, string];
  /** Offset print shadow behind frames and phones. */
  shadow: string;
  misregister: boolean;
};

export const RISO: Theme = {
  id: 'riso',
  paper: '#F1E9DA',
  ink: '#161412',
  a: '#FF5A2C',
  b: '#127C78',
  soft: 'rgba(22,20,18,0.62)',
  panel: '#F7F1E6',
  dark: false,
  display: 'ArchivoBlack',
  displayCase: 'upper',
  serif: 'ArchivoBlack',
  body: 'Archivo',
  mono: 'SpaceMono',
  duo: ['#0E4F4C', '#F1E9DA'],
  shadow: '#FF5A2C',
  misregister: true,
};

export const TERRA: Theme = {
  id: 'terra',
  paper: '#6A1F14',
  ink: '#F4EDE0',
  a: '#E3A532',
  b: '#F4EDE0',
  soft: 'rgba(244,237,224,0.7)',
  panel: '#4A140D',
  dark: true,
  display: 'YoungSerif',
  displayCase: 'title',
  serif: 'YoungSerif',
  body: 'Manrope',
  mono: 'Manrope',
  duo: ['#2A0B07', '#F0C27A'],
  shadow: '#2A0B07',
  misregister: false,
};
