export interface PageContent {
  title: string;
  intro: string;
  description: string;
}

export interface GeneratedPage {
  city: string;
  service: string;
  content: PageContent;
}

export interface PagesResponse {
  pages: GeneratedPage[];
}

export type Props = {
  data: PagesResponse;
};
