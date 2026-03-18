export interface NewsItem {
  date: string;
  dateFormatted: string;
  title: string;
  href: string;
}

export const newsItems: NewsItem[] = [
  {
    date: '2026-10-11',
    dateFormatted: '2026.10.11',
    title: '新宿サイトオープン記念Webサイトを見て特別ケーキをもらおう！',
    href: '#',
  },
  {
    date: '2026-10-11',
    dateFormatted: '2026.10.11',
    title: '新作マカロン登場！！',
    href: '#',
  },
  {
    date: '2026-10-10',
    dateFormatted: '2026.10.10',
    title: 'お待たせ致しました！カフェ・ド・パリWebサイトをオープン致しました。',
    href: '#',
  },
];
