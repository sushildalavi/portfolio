export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  link: string;
}

export const publications: Publication[] = [
  {
    id: "ip-emosentry",
    title:
      "Hate Speech Detection through Emoji-Based Classification Using Bi-LSTM and GloVe Embeddings",
    venue: "Government of India — Intellectual Property",
    year: "2024",
    link: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/PatentSearch",
  },
  {
    id: "ieee-comparative",
    title:
      "Comparative Analysis of Vectorization Techniques and ML Models for Hate Speech Detection",
    venue: "IEEE",
    year: "2024",
    link: "https://ieeexplore.ieee.org/document/10426214",
  },
  {
    id: "ieee-emoji",
    title:
      "Enhancing Hate Speech Detection using Emoji-Based Classification with Bi-LSTM and GloVe Embeddings",
    venue: "IEEE",
    year: "2024",
    link: "https://ieeexplore.ieee.org/document/10455077",
  },
];
