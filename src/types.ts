export interface WorkItem {
  id: number;
  client: string;
  project: string;
  category: string;
  image: string;
  video?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  items: string[];
}
