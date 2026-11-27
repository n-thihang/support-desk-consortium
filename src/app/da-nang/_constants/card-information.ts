export type CardInformationType = {
  id: number
  title?: string
  location?: string
  description?: string
  image?: string
  customClass?: string
  cardHeight?: string
  mapLink?: string
}

const GLOBAL_CARD_HEIGHT = '100'

export const cardInformation: CardInformationType[] = [
  {
    id: 0,
    title: 'Dragon Bridge',
    location:
      'Dragon Bridge, Tran Hung Dao Street – Bach Dang Street, Hai Chau District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/dragon-bridge.png',
    customClass: 'invisible',
    cardHeight: GLOBAL_CARD_HEIGHT,
  },
  {
    id: 1,
    title: 'Da Nang International Airport',
    location: 'Duy Tan Street, Hoa Cuong Ward, Da Nang City, Vietnam',
    description:
      'ダナン国際空港は、ベトナム中部最大の空港であり、観光とビジネスの中心的ハブです。近代的なターミナルと整備された設備を備え、ハノイやホーチミンはもちろん、東京、ソウル、バンコクなどアジア各国への直行便も運航しています。年間数百万人の旅行者が利用し、ダナンを訪れる際の第一歩となる場所です。利便性の高さと清潔で快適な空港環境が高く評価されています。',
    image: '/assets/images/floating-card/danang-international-airport.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'justify-end',
    mapLink: 'https://maps.app.goo.gl/74eBA9w1FVopCLky5',
  },

  {
    id: 1.5,
    title: 'Dragon Bridge',
    location:
      'Dragon Bridge, Tran Hung Dao Street – Bach Dang Street, Hai Chau District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/dragon-bridge.png',
    customClass: 'invisible',
    cardHeight: GLOBAL_CARD_HEIGHT,
  },
  {
    id: 2,
    title: 'Dragon Bridge',
    location:
      'Dragon Bridge, Tran Hung Dao Street – Bach Dang Street, Hai Chau District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/dragon-bridge.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/z3sxHAgsZg5ooHKPA',
  },
  {
    id: 2.5,
    title: 'Ba Na Hills',
    location:
      'An Son Hamlet, Hoa Ninh Commune, Hoa Vang District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/bana-hills.png',
    customClass: 'invisible',
    cardHeight: GLOBAL_CARD_HEIGHT,
  },
  {
    id: 3,
    title: 'Hoi An Ancient Town',
    location: 'Hoi An Ward, Da Nang City, Vietnam',
    description:
      'ホイアンは、ダナン市から南へ約30kmに位置する古都で、16～17世紀にかけて東西交易の重要な港町として栄えました。日本、中国、ヨーロッパの建築様式が調和した町並みが今も美しく残り、ベトナム文化と国際的な歴史の融合を感じることができます。特に夜になると、通りには無数のランタンが灯り、幻想的でロマンチックな雰囲気に包まれます。1999年にはユネスコの世界文化遺産に登録され、訪れる人々に古き良きアジアの風情を体験させてくれます。',
    image: '/assets/images/floating-card/hoi-an-ancient-town.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/cNUBhEeXfHe9rHD1A',
  },
  {
    id: 3.5,
    title: 'Hoi An Ancient Town ',
    location: 'Cam Pho Ward, Hoi An City, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/hoi-an-ancient-town.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 4,
    title: 'My Son Sanctuary',
    location: 'My Son Hamlet, Thu Bon Commune, Da Nang City, Vietnam',
    description:
      'ミーソン聖域は、ダナン市から約40km西に位置する古代チャンパ王国の宗教遺跡です。4世紀から13世紀にかけて建てられたヒンドゥー教寺院群で、チャンパ文化の精神と建築技術を今に伝えています。1999年にはユネスコの世界遺産に登録され、ベトナム中部を代表する歴史的観光地として多くの旅行者を魅了しています。',
    image: '/assets/images/floating-card/my-son-sanctuary.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/gQXozNDVqqiiWzkQ7',
  },
  {
    id: 4.5,
    title: 'My Son Sanctuary',
    location:
      'My Son Village, Duy Phu Commune, Duy Xuyen District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/my-son-sanctuary.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 5,
    title: 'Ba Na Hills',
    location: 'Ba Na Commune, Da Nang City, Vietnam',
    description:
      'バナヒルズは、ダナン市中心部から約25km西に位置する人気の山岳リゾートです。フランス植民地時代の雰囲気を再現した建築や、雲海に浮かぶような壮大な景観が魅力です。特に「ゴールデンブリッジ（金の橋）」は、巨大な石の手に支えられたユニークなデザインで、世界的にも有名な観光スポットとなっています。',
    image: '/assets/images/floating-card/bana-hills.png',
    customClass: 'justify-end',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/daUcJNnBApCFTGBcA',
  },
  {
    id: 5.5,
    title: 'Ba Na Hills',
    location:
      'An Son Hamlet, Hoa Ninh Commune, Hoa Vang District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/bana-hills.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 6,
    title: 'Da Nang IT Park',
    location: 'Hien Phuoc Hamlet, Hai Van Ward, Da Nang City, Vietnam',
    description:
      'ダナンITパークは、ベトナム政府のハイテク開発戦略の一環として整備されたテクノロジー拠点です。広大な敷地内には、IT企業、研究機関、スタートアップ支援センターなどが集まり、イノベーションと国際協力の中心地として発展を続けています。将来的には「シリコンバレー・オブ・ベトナム」として、スマートシティ・AI・クラウド技術の推進に大きく貢献すると期待されています。',
    image: '/assets/images/floating-card/danang-it-park.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'justify-end',
    mapLink: 'https://maps.app.goo.gl/7hiPQd7Fejj1cSpq7',
  },
  {
    id: 6.5,
    title: 'Da Nang IT Park',
    location: 'Hoa Lien Commune, Hoa Vang District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/danang-it-park.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 7,
    title: 'Da Nang Software Park 1',
    location: 'No. 2 Quang Trung Street, Hai Chau Ward, Da Nang City, Vietnam',
    description:
      'ダナンソフトウェアパーク1は、市中心部に位置するIT産業の中核施設で、多くのソフトウェア企業やテクノロジースタートアップが入居しています。モダンなオフィス環境と高速ネットワークインフラを備え、若いエンジニアや開発者たちの交流の場としても機能しています。ここから生まれる新しい技術とアイデアが、ダナンのデジタル経済を支えています。',
    image: '/assets/images/floating-card/danang-software-park-1.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/X6senCn2mA5U93bC9',
  },
  {
    id: 7.5,
    title: 'Da Nang Software Park 1',
    location:
      'No. 2 Quang Trung Street, Thach Thang Ward, Hai Chau District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/danang-software-park-1.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 8,
    title: 'Da Nang City Administrative Center',
    location: 'No. 24 Tran Phu Street, Hai Chau Ward, Da Nang City, Vietnam',
    description:
      'ダナン市行政センターは、市の中心部にそびえ立つ象徴的な高層ビルで、市政府や主要な行政機関が集まる場所です。高さ166メートルの建物は、近代的なガラス張りのデザインで、ダナンの都市発展とスマートシティ化の象徴となっています。夜になるとライトアップされ、ハン川沿いの夜景を彩るランドマークの一つとしても知られています。',
    image: '/assets/images/floating-card/danang-city-administrative-center.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/GNRRcmonmjWL8mrcA',
  },
  {
    id: 8.5,
    title: 'Da Nang City Administrative Center',
    location:
      'Dragon Bridge, An Hải Trung Ward, Sơn Trà District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/danang-city-administrative-center.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 9,
    title: 'Da Nang Software Park 2',
    location: 'Nhu Nguyet Street, Hai Chau Ward, Da Nang City, Vietnam',
    description:
      'ダナンソフトウェアパーク2は、IT産業の急成長に対応するために開発された新しい技術拠点です。最先端の設備と環境が整い、AI、IoT、クラウドなど先進分野の研究開発が活発に行われています。国内外の企業が集うことで、ダナン全体のテクノロジー・エコシステムをさらに拡大させる役割を担っています。',
    image: '/assets/images/floating-card/danang-software-park-2.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/6tUphLTHD3hz2qSa7',
  },
  {
    id: 9.5,
    title: 'Da Nang Software Park 2',
    location:
      '153‑155 2/9 Street, Hoa Cuong Nam Ward, Hai Chau District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/danang-software-park-2.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
  {
    id: 10,
    title: 'Tien Sa Port',
    location: 'No. 1 Yet Kieu Street, Son Tra Ward, Da Nang City, Vietnam',
    description:
      'ティエンサ港は、ダナン湾の北東部に位置する国際貿易港であり、中部ベトナムの経済と観光を支える重要な玄関口です。深い水深と安定した地形により、大型船の入港が可能で、貨物輸送だけでなく、世界各国からのクルーズ船も多く寄港します。港周辺は美しい海岸線と自然景観に恵まれ、観光地としての魅力も高まっています。ダナン市の国際的な発展を象徴する拠点の一つです。',
    image: '/assets/images/floating-card/tien-sa-port.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    mapLink: 'https://maps.app.goo.gl/dfNJsBtsZGb38a3B9',
  },
  {
    id: 10.5,
    title: 'Tien Sa Port',
    location:
      '1597 Luong The Vinh Street, Tho Quang Ward, Son Tra District, Da Nang City, Vietnam',
    description:
      'ドラゴン橋（カウロン）は、ベトナムのダナン市を代表する象徴的な建造物の一つです。2013年に開通したこの橋は、李朝時代の龍がハン川を飛び越えている姿を模して設計されました。週末や祝日の夜には、火や水を吹き出すショーが行われ、多くの観光客を魅了します。',
    image: '/assets/images/floating-card/tien-sa-port.png',
    cardHeight: GLOBAL_CARD_HEIGHT,
    customClass: 'invisible',
  },
]
