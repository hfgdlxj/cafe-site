export interface MenuCategory {
  id: string;
  titleEn: string;
  titleJa: string;
  image: string;
  href: string;
}

export interface MenuItem {
  title: string;
  description: string;
  price: string;
  image: string;
}

export interface MenuPageContent {
  titleEn: string;
  titleJa: string;
  leadTitle: string;
  leadText: string;
  heroImage: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'dessert',
    titleEn: 'Dessert',
    titleJa: 'デザート',
    image: '/images/dessertmenu.jpg',
    href: '/menu/dessert',
  },
  {
    id: 'drink',
    titleEn: 'Drink',
    titleJa: 'お飲み物',
    image: '/images/drinkmenu.jpg',
    href: '/menu/drink',
  },
  {
    id: 'food',
    titleEn: 'Food',
    titleJa: 'お食事',
    image: '/images/foodmenu.jpg',
    href: '/menu/food',
  },
];

export const menuPageContents: Record<string, MenuPageContent> = {
  dessert: {
    titleEn: 'Dessert',
    titleJa: 'デザート',
    leadTitle: '甘いひとときに、やさしい余白を。',
    leadText:
      '季節の果実や軽やかな甘さを楽しめる、カフェ・ド・パリのデザートメニューです。食後のひと皿にも、午後のごほうびにも寄り添うラインナップを揃えています。',
    heroImage: '/images/menu/dessert/dessert-hero.jpg',
    items: [
      {
        title: '季節のタルト',
        description: '旬の果実を使った軽やかな味わいの一皿です。',
        price: '¥780',
        image: '/images/menu/dessert/dessert1.jpg',
      },
      {
        title: 'クラシックプリン',
        description: 'なめらかな口あたりとやさしい甘さを楽しめます。',
        price: '¥720',
        image: '/images/menu/dessert/dessert2.jpg',
      },
      {
        title: 'フルーツショート',
        description: 'ふんわりした食感と爽やかな余韻が広がります。',
        price: '¥860',
        image: '/images/menu/dessert/dessert3.jpg',
      },
      {
        title: 'ガトーショコラ',
        description: 'コーヒーにもよく合う、しっとり濃厚な定番です。',
        price: '¥840',
        image: '/images/menu/dessert/dessert4.jpg',
      },
      {
        title: 'ワッフルプレート',
        description: '午後のカフェタイムを彩る満足感のある一皿です。',
        price: '¥980',
        image: '/images/menu/dessert/dessert6.jpg',
      },
      {
        title: 'デザートアソート',
        description: '少しずついろいろ楽しみたい方におすすめです。',
        price: '¥1,050',
        image: '/images/menu/dessert/dessert7.jpg',
      },
      {
        title: 'ベリーカップ',
        description: '果実の香りを楽しめる、軽やかなデザートです。',
        price: '¥790',
        image: '/images/menu/dessert/dessert8.jpg',
      },
      {
        title: '季節のパフェ',
        description: '食感の重なりを楽しめる、華やかな一品です。',
        price: '¥1,180',
        image: '/images/menu/dessert/dessert9.jpg',
      },
    ],
  },
  drink: {
    titleEn: 'Drink',
    titleJa: 'お飲み物',
    leadTitle: '気分に合わせて選べる、やわらかな一杯を。',
    leadText:
      '朝の一杯から午後のカフェタイムまで、心地よく寄り添うドリンクをご用意しています。定番のコーヒーやティーを中心に、気軽に楽しめるラインナップです。',
    heroImage: '/images/menu/drink/drink-hero.jpg',
    items: [
      {
        title: 'ブレンドコーヒー',
        description: '香りと飲みやすさのバランスを大切にした一杯です。',
        price: '¥620',
        image: '/images/menu/drink/drink1.jpg',
      },
      {
        title: 'カフェラテ',
        description: 'ミルクのまろやかさを感じるやさしい味わいです。',
        price: '¥680',
        image: '/images/menu/drink/drink3.jpg',
      },
      {
        title: 'アールグレイ',
        description: 'すっきりとした香りが広がる人気の紅茶です。',
        price: '¥650',
        image: '/images/menu/drink/drink5.jpg',
      },
      {
        title: 'レモネード',
        description: 'ほどよい酸味で気分を軽やかに整える一杯です。',
        price: '¥700',
        image: '/images/menu/drink/drink6.jpg',
      },
      {
        title: 'カフェモカ',
        description: '甘さとコクのバランスを楽しめるドリンクです。',
        price: '¥720',
        image: '/images/menu/drink/drink7.jpg',
      },
      {
        title: 'アイスティー',
        description: '食事にも合わせやすい、すっきりした後味です。',
        price: '¥620',
        image: '/images/menu/drink/drink8.jpg',
      },
      {
        title: '季節のドリンク',
        description: 'その時期ならではの味わいを楽しめる一杯です。',
        price: '¥760',
        image: '/images/menu/drink/drink9.jpg',
      },
    ],
  },
  food: {
    titleEn: 'Food',
    titleJa: 'お食事',
    leadTitle: '日常の食事に、少しだけ特別な満足感を。',
    leadText:
      '朝食にもランチにも選びやすい、親しみやすいフードメニューです。軽やかさと満足感のちょうどよさを意識しながら、毎日楽しめる味を揃えています。',
    heroImage: '/images/menu/food/food-hero.jpg',
    items: [
      {
        title: 'クロワッサンサンド',
        description: '香ばしさと食べごたえを両立した人気メニューです。',
        price: '¥980',
        image: '/images/menu/food/food1.jpg',
      },
      {
        title: 'キッシュプレート',
        description: 'サラダと一緒に楽しめる軽やかなランチです。',
        price: '¥1,120',
        image: '/images/menu/food/food2.jpg',
      },
      {
        title: 'モーニングトースト',
        description: '一日の始まりにちょうどいい定番の朝食です。',
        price: '¥860',
        image: '/images/menu/food/food3.jpg',
      },
      {
        title: '本日のパスタ',
        description: '季節感のある素材を生かしたおすすめの一皿です。',
        price: '¥1,280',
        image: '/images/menu/food/food4.jpg',
      },
      {
        title: 'サラダランチ',
        description: '彩りよく、気軽に楽しめる満足感のあるセットです。',
        price: '¥1,050',
        image: '/images/menu/food/food5.jpg',
      },
      {
        title: 'スーププレート',
        description: 'ほっとしたい時間に寄り添うやさしい味わいです。',
        price: '¥930',
        image: '/images/menu/food/food6.jpg',
      },
      {
        title: 'グリルチキンプレート',
        description: '香ばしさと食べやすさを両立した満足メニューです。',
        price: '¥1,260',
        image: '/images/menu/food/food7.jpg',
      },
      {
        title: 'サンドプレート',
        description: '軽めのランチにもぴったりな人気の組み合わせです。',
        price: '¥1,040',
        image: '/images/menu/food/food8.jpg',
      },
      {
        title: '本日のごはんセット',
        description: '日替わりで楽しめる、バランスの良い一皿です。',
        price: '¥1,320',
        image: '/images/menu/food/food9.jpg',
      },
    ],
  },
};

export const galleryImages = [
  { src: '/images/gallery1.jpg', alt: 'クロワッサンサンド', productNameJa: 'クロワッサンサンド' },
  { src: '/images/gallery2.jpg', alt: 'クラシックプリン', productNameJa: 'クラシックプリン' },
  { src: '/images/gallery3.jpg', alt: '季節のタルト', productNameJa: '季節のタルト' },
  { src: '/images/gallery4.jpg', alt: 'カフェラテ', productNameJa: 'カフェラテ' },
  { src: '/images/gallery5.jpg', alt: 'キッシュプレート', productNameJa: 'キッシュプレート' },
  { src: '/images/gallery6.jpg', alt: '本日のパスタ', productNameJa: '本日のパスタ' },
  { src: '/images/gallery7.jpg', alt: 'ワッフルプレート', productNameJa: 'ワッフルプレート' },
  { src: '/images/gallery8.jpg', alt: '季節のパフェ', productNameJa: '季節のパフェ' },
];
