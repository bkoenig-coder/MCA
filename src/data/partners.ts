import amoxLogo from '../assets/media/amoxlogo.png';
import deutschotekLogo from '../assets/media/deutschoteklogo.jpg';
import euactiveLogo from '../assets/media/euactivelogo.png';
import delgerLogo from '../assets/media/delgerlogo.png';

/** The organisations shown as partners on the Membership and Partners pages. */
export const partners: { name: string; logo: string; url: string }[] = [
  { name: 'Embassy of Mongolia in Vienna', logo: '/embassy logo.png', url: 'https://vienna.embassy.mn/' },
  { name: 'AMOX', logo: amoxLogo, url: 'https://www.facebook.com/MongolianStudentAssociationInAustria' },
  { name: 'Deutschothek', logo: deutschotekLogo, url: 'https://deutschothek.com/' },
  { name: 'EU Active', logo: euactiveLogo, url: 'https://www.euactive.org/' },
  { name: 'Gmax Mongolischer Kinder- und Jugendverein', logo: '/gmax logo.jpg', url: 'https://www.facebook.com/gmax.gmax.9406' },
  { name: 'Delger Mongolian Placement', logo: delgerLogo, url: 'https://www.delger-placement.at/' },
  { name: 'ISCA – International Sport and Culture Association', logo: '/media/isca-logo.svg', url: 'https://www.isca.org/' },
];
