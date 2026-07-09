export type Project = {
  id: string;
  title: string;
  artist: string;
  role: string;
  description: string;
  imageUrl: string;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtube?: string;
  };
};

export const projects: Project[] = [
  {
    id: 'daniel-ekay-te-vas',
    title: 'Te vas',
    artist: 'Daniel Ekay',
    role: 'Producción, Mezcla y Mastering',
    description: 'Una fusión de pop urbano con elementos electrónicos. El reto principal fue lograr un balance entre las vocales íntimas y los drops potentes sin perder claridad ni pegada.',
    imageUrl: '/images/cover-te-vas.jpg',
    links: {
      spotify: 'https://open.spotify.com/',
      appleMusic: 'https://music.apple.com/',
      youtube: 'https://youtube.com/'
    }
  }
];
