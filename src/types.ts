export interface MathTopic {
  id: string;
  emoji: string;
  title: string;
  description: string;
  difficulty: string;
  trick: string;
  funFact: string;
}

export interface ClassroomQuote {
  id: string;
  quote: string;
  context: string;
  reaction: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  src: string;
  style: string;
}
