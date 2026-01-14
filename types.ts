export enum ViewState {
  WELCOME = 'WELCOME',
  MAIN_MENU = 'MAIN_MENU',
  SUB_MENU = 'SUB_MENU',
  CONTENT = 'CONTENT',
  READING_MODE = 'READING_MODE', // New state for continuous reading
}

export enum CategoryId {
  SURAT_DOA = 'surat_doa',
  KOMPILASI_AYAT = 'kompilasi_ayat',
  KOMPILASI_DZIKIR = 'kompilasi_dzikir',
}

export interface ContentItem {
  id: string;
  title: string;
  arabic: string;
  latin?: string;
  meaning: string;
  note: string;
}

export interface CategoryData {
  id: CategoryId;
  title: string;
  items: ContentItem[];
}