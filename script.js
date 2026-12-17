// =========================================================
// აფხაზეთი — სუფთა HTML, CSS, JS ინტერაქტიული გზამკვლევი
// =========================================================

const PAGES = [
  { id: 'hero', shortLabel: 'მთავარი', title: 'მთავარი' },
  { id: 'intro', shortLabel: 'შესავალი', title: 'შესავალი' },
  { id: 'location', shortLabel: 'მდებარეობა', title: 'მდებარეობა' },
  { id: 'population', shortLabel: 'მოსახლეობა', title: 'მოსახლეობა' },
  { id: 'rivers', shortLabel: 'მდინარეები', title: 'მდინარეები' },
  { id: 'climate', shortLabel: 'კლიმატი', title: 'რელიეფი და კლიმატი' },
  { id: 'landmarks', shortLabel: 'ძეგლები', title: 'ღირსშესანიშნაობები' },
  { id: 'summary', shortLabel: 'შეჯამება', title: 'შეჯამება' },
];

const MAP_POINTS = [
  {
    id: 'psou',
    name: 'მდ. ფსოუ',
    category: 'ჩრდილო-დასავლეთი საზღვარი',
    x: 92,
    y: 96,
    elevation: '0 – 120 მ',
    coords: '43°23′ N, 40°00′ E',
    summary:
      'აფხაზეთის უკიდურესი ჩრდილო-დასავლეთი სასაზღვრო მდინარე, რომელიც კავკასიონის დასავლეთ კალთებიდან ეშვება შავ ზღვაში.',
  },
  {
    id: 'gagra',
    name: 'გაგრა',
    category: 'სანაპირო კურორტი',
    x: 145,
    y: 125,
    elevation: '15 მ',
    coords: '43°17′ N, 40°16′ E',
    summary:
      'გაგრის ქედის ძირში გაშენებული სუბტროპიკული ზღვისპირა ქალაქი, სადაც მთები თითქმის უშუალოდ ეშვება ზღვის სანაპიროზე.',
  },
  {
    id: 'pitsunda',
    name: 'ბიჭვინთა',
    category: 'ალუვიური კონცხი',
    x: 174,
    y: 162,
    elevation: '4 მ',
    coords: '43°09′ N, 40°20′ E',
    summary:
      'მდინარე ბზიფის ნატანით წარმოქმნილი კონცხი, ცნობილი რელიქტური ფიჭვნარითა და X საუკუნის საკათედრო ტაძრით.',
  },
  {
    id: 'ritsa',
    name: 'რიწის ტბა',
    category: 'მაღალმთიანი ტბა',
    x: 246,
    y: 84,
    elevation: '950 მ',
    coords: '43°28′ N, 40°32′ E',
    summary:
      'მდინარე ლაშიფსეს ხეობაში კლდის ჩამოქცევით წარმოქმნილი ზურმუხტისფერი ტბა ბზიფისა და აწეთუკის ქედებს შორის.',
  },
  {
    id: 'new-athon',
    name: 'ახალი ათონი',
    category: 'ისტორიული ცენტრი',
    x: 288,
    y: 175,
    elevation: '30 – 345 მ',
    coords: '43°05′ N, 40°49′ E',
    summary:
      'ივერიის მთის ძირში მდებარე კურორტი, ანაკოფიის ციხით, მონასტრითა და გრანდიოზული კარსტული მღვიმით.',
  },
  {
    id: 'sokhumi',
    name: 'სოხუმი',
    category: 'ცენტრალური ქალაქი',
    x: 342,
    y: 196,
    elevation: '10 მ',
    coords: '43°00′ N, 41°01′ E',
    summary:
      'აფხაზეთის მთავარი ქალაქი და ნავსადგური სოხუმის ყურეში, გუმისთისა და კელასურის შესართავებს შორის.',
  },
  {
    id: 'kodori',
    name: 'კოდორის ხეობა',
    category: 'ალპური და მთიანი ზონა',
    x: 426,
    y: 146,
    elevation: '600 – 2,800 მ',
    coords: '43°07′ N, 41°48′ E',
    summary:
      'აფხაზეთის ყველაზე წყალუხვი მდინარის — კოდორის ღრმა ხეობა, რომელიც ზემო სვანეთის საზღვართან უერთდება მთავარ ქედს.',
  },
  {
    id: 'ochamchire',
    name: 'ოჩამჩირე და გალი',
    category: 'სამურზაყანოს ვაკე',
    x: 454,
    y: 256,
    elevation: '5 – 60 მ',
    coords: '42°42′ N, 41°28′ E',
    summary:
      'სამხრეთ-აღმოსავლეთით გადაშლილი დაბლობი მდინარე ენგურამდე, მდიდარი სუბტროპიკული ნიადაგებითა და მდინარე ღალიძგათი.',
  },
];

const POPULATION_ERAS = [
  {
    id: '1989',
    year: '1989',
    label: '1989 წ. აღწერა',
    total: 525061,
    totalFormatted: '525,061',
    changeNote: 'ისტორიული მაქსიმუმი',
    description:
      '1989 წლის საყოველთაო აღწერის მიხედვით აფხაზეთის მოსახლეობა ნახევარ მილიონს აჭარბებდა და მრავალეთნიკური სტრუქტურით გამოირჩეოდა.',
    breakdown: [
      { group: 'ქართველები', share: 45.7, count: '239,872', color: '#0F5C58' },
      { group: 'აფხაზები', share: 17.8, count: '93,267', color: '#1E3A8A' },
      { group: 'სომხები', share: 14.6, count: '76,541', color: '#9A3412' },
      { group: 'რუსები', share: 14.3, count: '74,913', color: '#57534E' },
      { group: 'სხვა (ბერძნები და სხვ.)', share: 7.6, count: '40,468', color: '#A8A29E' },
    ],
  },
  {
    id: '2003',
    year: '2003',
    label: '2003 წ. შეფასება',
    total: 215972,
    totalFormatted: '~215,972',
    changeNote: '−58.9% კლება 1989 წელთან შედარებით',
    description:
      '1992–1993 წლების შეიარაღებული კონფლიქტისა და 250 000-ზე მეტი ადამიანის იძულებით გადაადგილების შედეგად მოსახლეობა თითქმის ორნახევარჯერ შემცირდა.',
    breakdown: [
      { group: 'აფხაზები', share: 43.8, count: '~94,600', color: '#1E3A8A' },
      { group: 'ქართველები (ძირითადად გალი)', share: 21.3, count: '~45,950', color: '#0F5C58' },
      { group: 'სომხები', share: 20.8, count: '~44,870', color: '#9A3412' },
      { group: 'რუსები', share: 10.8, count: '~23,420', color: '#57534E' },
      { group: 'სხვა', share: 3.3, count: '~7,132', color: '#A8A29E' },
    ],
  },
  {
    id: '2011',
    year: '2011',
    label: '2011 წ. შეფასება',
    total: 240705,
    totalFormatted: '~240,705',
    changeNote: '−54.2% კლება 1989 წელთან შედარებით',
    description:
      '2011 წლის მონაცემებით მოსახლეობა კვლავ 1989 წლის მაჩვენებლის ნახევარზე ნაკლები დარჩა, კონცენტრაციით სოხუმში, გაგრასა და გუდაუთაში.',
    breakdown: [
      { group: 'აფხაზები', share: 50.8, count: '~122,175', color: '#1E3A8A' },
      { group: 'ქართველები', share: 19.3, count: '~46,400', color: '#0F5C58' },
      { group: 'სომხები', share: 17.4, count: '~41,860', color: '#9A3412' },
      { group: 'რუსები', share: 9.2, count: '~22,070', color: '#57534E' },
      { group: 'სხვა', share: 3.3, count: '~8,200', color: '#A8A29E' },
    ],
  },
  {
    id: 'current',
    year: '2024–2026',
    label: 'თანამედროვე შეფასება',
    total: 244000,
    totalFormatted: '~244,000',
    changeNote: 'სტაგნაცია და დემოგრაფიული დაბერება',
    description:
      'ბოლო შეფასებით მუდმივი მოსახლეობა ~240–244 ათასის ფარგლებშია. ნარჩუნდება კლებადი დინამიკა: დაბალი შობადობა, ახალგაზრდების გადინება და სოფლების დაცლა.',
    breakdown: [
      { group: 'ურბანული მოსახლეობა (სოხუმი, გაგრა, გუდაუთა)', share: 52.0, count: '~126,900', color: '#0F5C58' },
      { group: 'სასოფლო მოსახლეობა', share: 48.0, count: '~117,100', color: '#9A3412' },
    ],
  },
];

const RIVERS_DATA = [
  {
    id: 'kodori',
    name: 'კოდორი',
    lengthKm: 105,
    basinKm2: 2030,
    source: 'საკენისა და გვანდრის შეერთება',
    mouth: 'შავი ზღვა (ვარჩესთან)',
    character:
      'აფხაზეთის ყველაზე წყალუხვი მდინარე. მიედინება ღრმა კანიონებში, გამოირჩევა ჩქარი დინებით, ჭორომებითა და მაღალი ჰიდროენერგეტიკული პოტენციალით.',
    feedingSummary:
      'შერეული საზრდოობა — ძირითადად მყინვარული და თოვლის წყლები, რომლებსაც ემატება წვიმისა და მიწისქვეშა ნაკადები.',
    feeding: { snowGlacial: 54, rain: 28, undergroundKarst: 18 },
  },
  {
    id: 'bzipi',
    name: 'ბზიფი',
    lengthKm: 110,
    basinKm2: 1510,
    source: 'მთავარი კავკასიონის კალთა (2,300 მ)',
    mouth: 'შავი ზღვა (ბიჭვინთის კონცხთან)',
    character:
      'აფხაზეთის უგრძესი მთლიანად შიდა მდინარე. კვეთს კირქვულ მასივებს, ქმნის ვიწრო კანიონებს და მის აუზში მდებარეობს რიწისა და ცისფერი ტბები.',
    feedingSummary:
      'თოვლისა და წვიმის წყლების ძლიერი წილი, მნიშვნელოვანი კარსტულ-მიწისქვეშა საზრდოობით შუა წელში.',
    feeding: { snowGlacial: 46, rain: 30, undergroundKarst: 24 },
  },
  {
    id: 'enguri',
    name: 'ენგური (სასაზღვრო)',
    lengthKm: 213,
    basinKm2: 4060,
    source: 'შხარას მყინვარი (ზემო სვანეთი)',
    mouth: 'შავი ზღვა (ანაკლიასთან)',
    character:
      'აფხაზეთისა და სამეგრელოს ბუნებრივი სამხრეთ-აღმოსავლეთი საზღვარი. ენგურჰესის კასკადით საქართველოს ენერგოსისტემის მთავარი არტერიაა.',
    feedingSummary:
      'გამოკვეთილი მყინვარულ-თოვლური საზრდოობა მაღალმთიან სათავეში და წვიმის წყლები ქვემო წელში.',
    feeding: { snowGlacial: 60, rain: 24, undergroundKarst: 16 },
  },
  {
    id: 'gumista',
    name: 'გუმისთა',
    lengthKm: 12,
    basinKm2: 576,
    source: 'აღმოსავლეთ და დასავლეთ გუმისთის შეერთება',
    mouth: 'შავი ზღვა (სოხუმთან)',
    character:
      'მთის სწრაფი მდინარე დასავლეთ და აღმოსავლეთ შენაკადებით; გამოირჩევა მკვეთრი გაზაფხულის წყალდიდობებითა და ალუვიური ნატანით.',
    feedingSummary:
      'შერეული საზრდოობა — თოვლის დნობა, ინტენსიური წვიმები და კარსტული წყაროები.',
    feeding: { snowGlacial: 42, rain: 38, undergroundKarst: 20 },
  },
  {
    id: 'psou',
    name: 'ფსოუ (სასაზღვრო)',
    lengthKm: 53,
    basinKm2: 421,
    source: 'აგეფსთას მთის კალთა',
    mouth: 'შავი ზღვა (ლესელიძესთან)',
    character:
      'ჩრდილო-დასავლეთის სასაზღვრო მდინარე. ზემო წელში კლდოვან ხეობაში მიედინება, ქვემოთ კი ფართო ხრეშიან ჭალას ქმნის.',
    feedingSummary:
      'თოვლისა და წვიმის წყლები ჭარბობს, ხოლო კარსტული ქანები ასტაბილურებს ზაფხულის დონეს.',
    feeding: { snowGlacial: 40, rain: 38, undergroundKarst: 22 },
  },
  {
    id: 'ghalidzga',
    name: 'ღალიძგა, მოქვი და კელასური',
    lengthKm: 53,
    basinKm2: 483,
    source: 'კოდორისა და ჩხალთის ქედის კალთები',
    mouth: 'შავი ზღვა (ოჩამჩირე–სოხუმის ზოლი)',
    character:
      'საშუალო სიგრძის მთისა და მთისწინეთის მდინარეები. კელასური და მოქვი ღრმა ტყიან ხეობებს კვეთენ, ხოლო ღალიძგა ვაკეზე იტოტება.',
    feedingSummary:
      'წვიმისა და თოვლის შერეული საზრდოობა, შემოდგომა-ზამთრის წყალმოვარდნებით.',
    feeding: { snowGlacial: 32, rain: 46, undergroundKarst: 22 },
  },
];

const ELEVATION_ZONES = [
  {
    id: 'coastal',
    range: '0 – 500 მ',
    title: 'ზღვისპირა დაბლობი და მთისწინეთი',
    climateType: 'ნოტიო სუბტროპიკული კლიმატი',
    janTemp: '+4°C … +7°C',
    julTemp: '+23°C … +25°C',
    precipitation: '1,400 – 1,800 მმ',
    reliefText:
      'სამურზაყანოსა და ბიჭვინთის ალუვიური ვაკეები, ზღვის ტერასები და რბილი გორაკები. ზამთარი თბილი და უთოვლოა, ზაფხული — ცხელი და ნოტიო.',
    floraText:
      'კოლხური მარადმწვანე ქვეტყე, ბიჭვინთის ფიჭვი, კვიპაროსი, ციტრუსები, დაფნა და პალმები.',
  },
  {
    id: 'forest',
    range: '500 – 1,500 მ',
    title: 'საშუალომთიანი და კარსტული სარტყელი',
    climateType: 'ზომიერად გრილი და უხვნალექიანი',
    janTemp: '−2°C … +2°C',
    julTemp: '+16°C … +20°C',
    precipitation: '1,800 – 2,400 მმ',
    reliefText:
      'გაგრის, ბზიფისა და კოდორის კირქვული ქედები მრავალრიცხოვანი კარსტული ძაბრებით, კანიონებითა და მღვიმეებით (კრუბერა-ვორონია, ვერიოვკინა, ახალი ათონი).',
    floraText: 'წაბლი, წიფელი, რცხილა, ბზა და მუქწიწვოვანი კავკასიური სოჭის ტყეები.',
  },
  {
    id: 'alpine',
    range: '1,500 – 2,600 მ',
    title: 'სუბალპური და ალპური მდელოების სარტყელი',
    climateType: 'მაღალმთიანი ცივი კლიმატი',
    janTemp: '−8°C … −4°C',
    julTemp: '+9°C … +14°C',
    precipitation: '2,200 – 2,800 მმ',
    reliefText:
      'ციცაბო ფერდობები, მყინვარული ცირკები და საზაფხულო საძოვრები. თოვლის საფარი წელიწადში 5–7 თვეს ნარჩუნდება.',
    floraText:
      'დეკიანები, კავკასიური როდოდენდრონი, ტანბრეცილი არყნარი და ხასხასა ალპური ხალიჩები.',
  },
  {
    id: 'nival',
    range: '2,600 – 4,046 მ',
    title: 'ნივალური და მყინვარული მაღალმთიანეთი',
    climateType: 'მუდმივი ყინულისა და თოვლის ზონა',
    janTemp: '−16°C … −11°C',
    julTemp: '0°C … +5°C',
    precipitation: '2,500+ მმ (თოვლი)',
    reliefText:
      'მთავარი კავკასიონის წყალგამყოფი ქედის კლდოვანი პიკები — დომბაი-ულგენი (4,046 მ), გვანდრა, ერცახუ — და მყინვარები, რომლებიც კოდორსა და ბზიფს კვებავენ.',
    floraText: 'ლიქენები, ხავსები და შიშველი კლდოვან-მყინვარული ლანდშაფტები.',
  },
];

const LANDMARKS = [
  {
    id: 'ritsa',
    indexLabel: '01',
    title: 'რიწის ტბა',
    location: 'გუდაუთის მუნიციპალიტეტი',
    eraOrAltitude: '950 მ სიმაღლე · სიღრმე 116 მ',
    category: 'ბუნებრივი ძეგლი',
    image: './assets/images/lake_ritsa_vista_1797511788365.jpg',
    shortText:
      'კავკასიონის მთებში, 950 მეტრ სიმაღლეზე მდებარე ტექტონიკურ-მეწყრული წარმოშობის ტბა, რომლის წყალი სეზონურად იცვლის ფერს.',
    fullDetails:
      'რიწის ტბა აფხაზეთის ერთ-ერთი მთავარი ბუნებრივი საგანძურია. იგი წარმოიქმნა დაახლოებით 250–300 წლის წინ ფშეგიშხას მთის კალთის ჩამოქცევისა და მდინარე ლაშიფსეს კალაპოტის ჩაკეტვის შედეგად. ტბის სიგრძე 2.5 კმ-ია, მაქსიმალური სიღრმე კი 116 მეტრს აღწევს.',
    highlights: [
      'წარმოშობა: მეწყრულ-ტექტონიკური დაგუბება',
      'მაქსიმალური სიღრმე: 116 მეტრი',
      'კვება: მდინარე ლაშიფსე და ნაკადულები',
    ],
  },
  {
    id: 'new-athon',
    indexLabel: '02',
    title: 'ახალი ათონის მონასტერი და მღვიმე',
    location: 'ახალი ათონი · ივერიის მთა',
    eraOrAltitude: 'XIX ს. · მღვიმე ~1 მლნ მ³',
    category: 'კულტურული და კარსტული კომპლექსი',
    image: './assets/images/new_athon_monastery_cave_1797511789634.jpg',
    shortText:
      'ზღვისპირა კვიპაროსებში ჩაფლული გუმბათოვანი მონასტერი, რომლის თავზეც ანაკოფიის ციხე და ივერიის მთის გიგანტური კარსტული მღვიმეა.',
    fullDetails:
      'ახალი ათონი აერთიანებს როგორც ბუნებრივ, ისე ისტორიულ ძეგლებს. ივერიის მთის წიაღში მდებარეობს მსოფლიოში ერთ-ერთი უდიდესი კარსტული მღვიმე მრავალსართულიანი დარბაზებითა და მიწისქვეშა ტბებით. მთის მწვერვალზე აღმართულია ანაკოფიის ძველი ციხესიმაგრე.',
    highlights: [
      'მღვიმე: 9 დარბაზი და მიწისქვეშა ტბები',
      'ანაკოფიის ციხე: VII–VIII საუკუნეები',
      'მონასტერი: XIX ს. ნეობიზანტიური სტილი',
    ],
  },
  {
    id: 'besleti',
    indexLabel: '03',
    title: 'ბესლეთის თაღოვანი ხიდი',
    location: 'სოხუმის შემოგარენი · მდ. ბესლეთი',
    eraOrAltitude: 'XI–XII საუკუნეები · 35 მ',
    category: 'შუა საუკუნეების არქიტექტურა',
    image: './assets/images/besleti_stone_bridge_1797511788695.jpg',
    shortText:
      'ერთმალიანი ქვის თაღოვანი ხიდი მდინარე ბესლეთზე, რომელიც საქართველოს ოქროს ხანის ოსტატობასა და ქართულ ასომთავრულ წარწერას ინახავს.',
    fullDetails:
      'სოხუმიდან 6 კილომეტრში, სუბტროპიკულ ხეობაში მდებარე ბესლეთის ხიდი XI–XII საუკუნეებში თლილი კირქვით აშენდა. ხიდის დასავლეთ გვერდზე ამოკვეთილია XII საუკუნის ქართული ასომთავრული წარწერა და ჯვარი.',
    highlights: [
      'თაღის სიგრძე: 13.3 მ · საერთო: 35 მ',
      'ეპიგრაფიკა: ქართული ასომთავრული წარწერა',
      'სტატუსი: ეროვნული მნიშვნელობის ძეგლი',
    ],
  },
  {
    id: 'pitsunda',
    indexLabel: '04',
    title: 'ბიჭვინთის კონცხი და ტაძარი',
    location: 'ბიჭვინთა · გაგრის მუნიციპალიტეტი',
    eraOrAltitude: 'X საუკუნე · რელიქტური ფიჭვნარი',
    category: 'ხუროთმოძღვრება და ნაკრძალი',
    image: './assets/images/pitsunda_pine_cathedral_1797511789717.jpg',
    shortText:
      'მონუმენტური X საუკუნის ჯვარგუმბათოვანი ტაძარი გამორჩეული აკუსტიკით, რომელიც შავი ზღვის ყურისა და რელიქტური ფიჭვნარის გულში დგას.',
    fullDetails:
      'ბიჭვინთის კონცხი უნიკალურია მესამეული პერიოდის რელიქტური ბიჭვინთის ფიჭვის ტყით. აქვე აღმართულია X საუკუნის ბიჭვინთის საკათედრო ტაძარი — ქართული ქრისტიანული ხუროთმოძღვრების გამორჩეული ძეგლი.',
    highlights: [
      'აგების პერიოდი: X საუკუნე',
      'ბუნებრივი გარემო: 200+ ჰა რელიქტური ფიჭვნარი',
      'წყობა: ქვისა და აგურის შერეული ტექნიკა',
    ],
  },
];

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'რომელი მდინარეა აფხაზეთის ჩრდილო-დასავლეთი საზღვარი?',
    options: ['კოდორი', 'ფსოუ', 'გუმისთა', 'ღალიძგა'],
    correctIndex: 1,
  },
  {
    id: 'q2',
    question: 'რა მოხდა მოსახლეობაში 1989 წლის შემდეგ?',
    options: [
      'გაიზარდა 700 ათასამდე',
      'დარჩა უცვლელი (~525 ათასი)',
      'მკვეთრად შემცირდა (კლებადობა) — ~244 ათასამდე',
      'გაორმაგდა',
    ],
    correctIndex: 2,
  },
  {
    id: 'q3',
    question: 'როგორი საზრდოობა აქვთ მთავარ მდინარეებს?',
    options: [
      'მხოლოდ მიწისქვეშა წყლებით',
      'შერეული: მყინვარული, თოვლის, წვიმისა და კარსტული',
      'მხოლოდ ზღვის წყლით',
      'მხოლოდ არხებით',
    ],
    correctIndex: 1,
  },
  {
    id: 'q4',
    question: 'რომელ ძეგლზეა შემორჩენილი ასომთავრული წარწერა?',
    options: ['რიწის ტბა', 'ბიჭვინთის კონცხი', 'ბესლეთის თაღოვანი ხიდი', 'ახალი ათონის მღვიმე'],
    correctIndex: 2,
  },
];

// =========================================================
// აპლიკაციის მდგომარეობა და DOM მართვა
// =========================================================
let currentPage = 0;
let activeMapPointId = 'sokhumi';
let activeEraId = '1989';
let activeRiverId = 'kodori';
let activeZoneId = 'coastal';
let modalLandmarkIdx = null;
const quizAnswers = {};

const pageViews = Array.from(document.querySelectorAll('.page-view'));
const pageStage = document.getElementById('page-stage');
const progressFill = document.getElementById('progress-fill');
const headerNavButtons = Array.from(document.querySelectorAll('.header-nav .nav-link'));
const ctaSummaryBtn = document.querySelector('.cta-btn');
const mobileToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const pageStepsEl = document.getElementById('page-steps');
const prevPageBtn = document.getElementById('prev-page-btn');
const nextPageBtn = document.getElementById('next-page-btn');
const nextPageLabel = document.getElementById('next-page-label');
const mobilePageCount = document.getElementById('mobile-page-count');
const mobilePageTitle = document.getElementById('mobile-page-title');

// --- გვერდებს შორის გადასვლა ---
function goToPage(targetIdx) {
  const clamped = Math.max(0, Math.min(PAGES.length - 1, Number(targetIdx)));
  const dir = clamped >= currentPage ? 'next' : 'prev';

  if (clamped !== currentPage) {
    pageViews.forEach((view, idx) => {
      view.classList.remove('is-active', 'enter-next', 'enter-prev');
      if (idx === clamped) {
        view.classList.add('is-active', dir === 'next' ? 'enter-next' : 'enter-prev');
      }
    });
    currentPage = clamped;
    if (pageStage) pageStage.scrollTop = 0;
  }

  closeMobileMenu();
  updateNavigationUI();
}

function updateNavigationUI() {
  if (progressFill) {
    progressFill.style.transform = `scaleX(${(currentPage + 1) / PAGES.length})`;
  }

  headerNavButtons.forEach((btn) => {
    const target = Number(btn.getAttribute('data-go-page'));
    btn.classList.toggle('is-active', target === currentPage);
  });

  if (ctaSummaryBtn) {
    ctaSummaryBtn.classList.toggle('is-active', currentPage === 7);
  }

  if (pageStepsEl) {
    Array.from(pageStepsEl.children).forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentPage);
    });
  }

  if (mobileDrawer) {
    Array.from(mobileDrawer.children).forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentPage);
    });
  }

  if (mobilePageCount) mobilePageCount.textContent = `${currentPage + 1} / ${PAGES.length}`;
  if (mobilePageTitle) mobilePageTitle.textContent = PAGES[currentPage].title;

  if (prevPageBtn) {
    prevPageBtn.disabled = currentPage === 0;
  }

  if (nextPageBtn && nextPageLabel) {
    if (currentPage === PAGES.length - 1) {
      nextPageLabel.textContent = 'თავიდან დაწყება';
      nextPageBtn.classList.add('is-restart');
    } else {
      nextPageLabel.textContent = 'შემდეგი გვერდი';
      nextPageBtn.classList.remove('is-restart');
    }
  }
}

function closeMobileMenu() {
  if (mobileDrawer && mobileToggle) {
    mobileDrawer.classList.add('hidden');
    mobileToggle.setAttribute('aria-expanded', 'false');
  }
}

function initNavigation() {
  PAGES.forEach((p, idx) => {
    if (pageStepsEl) {
      const stepBtn = document.createElement('button');
      stepBtn.type = 'button';
      stepBtn.className = 'step-btn';
      stepBtn.textContent = `${idx + 1}. ${p.shortLabel}`;
      stepBtn.addEventListener('click', () => goToPage(idx));
      pageStepsEl.appendChild(stepBtn);
    }

    if (mobileDrawer) {
      const mobBtn = document.createElement('button');
      mobBtn.type = 'button';
      mobBtn.className = 'mobile-drawer-btn';
      mobBtn.textContent = `0${idx + 1}. ${p.shortLabel}`;
      mobBtn.addEventListener('click', () => goToPage(idx));
      mobileDrawer.appendChild(mobBtn);
    }
  });

  document.querySelectorAll('[data-go-page]').forEach((el) => {
    el.addEventListener('click', () => {
      goToPage(Number(el.getAttribute('data-go-page')));
    });
  });

  if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => goToPage(currentPage - 1));
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => {
      if (currentPage === PAGES.length - 1) {
        goToPage(0);
      } else {
        goToPage(currentPage + 1);
      }
    });
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isHidden = mobileDrawer.classList.toggle('hidden');
      mobileToggle.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  window.addEventListener('keydown', (e) => {
    if (modalLandmarkIdx !== null) {
      if (e.key === 'Escape') closeLandmarkModal();
      if (e.key === 'ArrowRight') openLandmarkModal((modalLandmarkIdx + 1) % LANDMARKS.length);
      if (e.key === 'ArrowLeft')
        openLandmarkModal((modalLandmarkIdx - 1 + LANDMARKS.length) % LANDMARKS.length);
      return;
    }

    if (e.key === 'ArrowRight') goToPage(currentPage + 1);
    if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
  });

  updateNavigationUI();
}

// --- შესავლის წინა და უკანა ფოტოების გადამრთველი ---
function initIntroLayerSwitcher() {
  const bgImg = document.getElementById('intro-bg-img');
  const fgImg = document.getElementById('intro-fg-img');
  const captionEl = document.getElementById('intro-layer-caption');
  const buttons = Array.from(document.querySelectorAll('[data-layer-mode]'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-layer-mode');
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (!bgImg || !fgImg || !captionEl) return;

      if (mode === 'coast') {
        bgImg.setAttribute('src', './assets/images/hero_abkhazia_coast_1797511788842.jpg');
        fgImg.setAttribute('src', './assets/images/pitsunda_pine_cathedral_1797511789717.jpg');
        captionEl.textContent = 'წინა ფონი: ბიჭვინთის X ს. ტაძარი · უკანა ფონი: სანაპირო';
      } else {
        bgImg.setAttribute('src', './assets/images/lake_ritsa_vista_1797511788365.jpg');
        fgImg.setAttribute('src', './assets/images/besleti_stone_bridge_1797511788695.jpg');
        captionEl.textContent = 'წინა ფონი: ბესლეთის XII ს. ხიდი · უკანა ფონი: რიწის ტბა';
      }
    });
  });
}

// --- ინტერაქტიული SVG რუკა ---
function renderMap() {
  const pinsLayer = document.getElementById('map-pins-layer');
  const detailBox = document.getElementById('map-detail-box');
  if (!pinsLayer || !detailBox) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  pinsLayer.innerHTML = '';

  MAP_POINTS.forEach((pt) => {
    const isActive = pt.id === activeMapPointId;
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${pt.name} — ${pt.category}`);
    g.classList.add('map-pin-group');

    const halo = document.createElementNS(SVG_NS, 'circle');
    halo.setAttribute('r', isActive ? '15' : '10');
    halo.setAttribute('fill', '#0F5C58');
    halo.setAttribute('fill-opacity', isActive ? '0.18' : '0');

    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('r', isActive ? '6.5' : '4.5');
    dot.setAttribute('fill', isActive ? '#9A3412' : '#0F5C58');
    dot.setAttribute('stroke', '#FFFFFF');
    dot.setAttribute('stroke-width', '2');
    dot.classList.add('map-pin-dot');

    const label = document.createElementNS(SVG_NS, 'text');
    label.setAttribute('x', '0');
    label.setAttribute('y', pt.id === 'ritsa' || pt.id === 'psou' ? '-11' : '17');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', isActive ? '#9A3412' : '#1C1917');
    label.setAttribute('font-size', isActive ? '11.5' : '10');
    label.setAttribute('font-weight', isActive ? '700' : '500');
    label.setAttribute('font-family', 'Noto Sans Georgian, sans-serif');
    label.textContent = pt.name;

    g.appendChild(halo);
    g.appendChild(dot);
    g.appendChild(label);

    const selectPoint = () => {
      activeMapPointId = pt.id;
      renderMap();
    };
    g.addEventListener('click', selectPoint);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPoint();
      }
    });

    pinsLayer.appendChild(g);
  });

  const active = MAP_POINTS.find((p) => p.id === activeMapPointId) || MAP_POINTS[5];
  detailBox.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px;">
      <strong style="font-family:var(--font-serif);font-size:17px;color:#1C1917;">${active.name}</strong>
      <span style="font-family:var(--font-mono);font-size:12px;color:#57534E;" class="tnum">${active.coords} · სიმაღლე: ${active.elevation}</span>
    </div>
    <p style="font-size:12px;font-weight:600;color:#0F5C58;margin-bottom:6px;">${active.category}</p>
    <p style="font-size:14.5px;line-height:1.65;color:#44403C;">${active.summary}</p>
  `;
}

// --- მოსახლეობა და კლებადობის დიაგრამები ---
function renderPopulation() {
  const eraListEl = document.getElementById('pop-era-list');
  const tabsEl = document.getElementById('pop-tabs');
  const detailPanelEl = document.getElementById('pop-detail-panel');
  if (!eraListEl || !tabsEl || !detailPanelEl) return;

  const maxPop = 525061;
  eraListEl.innerHTML = '';
  tabsEl.innerHTML = '';

  POPULATION_ERAS.forEach((era) => {
    const isActive = era.id === activeEraId;
    const widthPct = Math.round((era.total / maxPop) * 100);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `era-btn ${isActive ? 'is-active' : ''}`;
    btn.innerHTML = `
      <div class="era-btn-top">
        <strong>${era.label}</strong>
        <span class="tnum">${era.totalFormatted} მცხ.</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${widthPct}%;background-color:${isActive ? '#0F5C58' : '#78716C'};"></div>
      </div>
      <p class="era-note">${era.changeNote}</p>
    `;
    btn.addEventListener('click', () => {
      activeEraId = era.id;
      renderPopulation();
    });
    eraListEl.appendChild(btn);

    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.className = `tab-btn ${isActive ? 'is-active' : ''}`;
    tabBtn.textContent = era.year;
    tabBtn.addEventListener('click', () => {
      activeEraId = era.id;
      renderPopulation();
    });
    tabsEl.appendChild(tabBtn);
  });

  const active = POPULATION_ERAS.find((e) => e.id === activeEraId) || POPULATION_ERAS[0];
  const breakdownHtml = active.breakdown
    .map(
      (row) => `
      <div>
        <div class="breakdown-row-top">
          <span style="font-weight:500;color:#292524;">${row.group}</span>
          <span style="font-family:var(--font-mono);font-size:12px;color:#57534E;" class="tnum">${row.share}% · ${row.count}</span>
        </div>
        <div class="bar-track" style="height:7px;">
          <div class="bar-fill" style="width:${row.share}%;background-color:${row.color};"></div>
        </div>
      </div>
    `
    )
    .join('');

  detailPanelEl.innerHTML = `
    <div class="pop-summary-head">
      <div>
        <span style="font-size:11px;color:#78716C;display:block;">შერჩეული პერიოდი</span>
        <strong style="font-family:var(--font-serif);font-size:19px;">${active.label}</strong>
      </div>
      <div style="text-align:right;">
        <span style="font-size:11px;color:#78716C;display:block;">საერთო რაოდენობა</span>
        <strong style="font-family:var(--font-mono);font-size:19px;color:#9A3412;" class="tnum">${active.totalFormatted}</strong>
      </div>
    </div>
    <p class="pop-desc">${active.description}</p>
    <div class="breakdown-list">
      <h4 style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#78716C;">სტრუქტურული განაწილება (%)</h4>
      ${breakdownHtml}
    </div>
  `;
}

// --- მდინარეების ინტერაქტიული პანელი ---
function renderRivers() {
  const tabsEl = document.getElementById('river-tabs');
  const detailEl = document.getElementById('river-detail-panel');
  if (!tabsEl || !detailEl) return;

  tabsEl.innerHTML = '';
  RIVERS_DATA.forEach((river) => {
    const isActive = river.id === activeRiverId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `river-tab-btn ${isActive ? 'is-active' : ''}`;
    btn.textContent = river.name;
    btn.addEventListener('click', () => {
      activeRiverId = river.id;
      renderRivers();
    });
    tabsEl.appendChild(btn);
  });

  const r = RIVERS_DATA.find((x) => x.id === activeRiverId) || RIVERS_DATA[0];
  detailEl.innerHTML = `
    <div class="river-head">
      <div>
        <h3 style="font-family:var(--font-serif);font-size:22px;font-weight:700;color:#ffffff;">${r.name}</h3>
        <p style="font-size:12px;color:#9CC5C0;margin-top:2px;">სათავე: ${r.source} · შესართავი: ${r.mouth}</p>
      </div>
      <div style="font-family:var(--font-mono);font-size:12px;color:#D7E2E0;" class="tnum">
        სიგრძე: ${r.lengthKm} კმ · აუზი: ${r.basinKm2} კმ²
      </div>
    </div>
    <div class="river-cols">
      <div>
        <h4 class="river-subhead">მახასიათებლები</h4>
        <p class="river-text">${r.character}</p>
      </div>
      <div>
        <h4 class="river-subhead">როგორ საზრდოობს</h4>
        <p class="river-text">${r.feedingSummary}</p>
      </div>
    </div>
    <div class="feeding-box">
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#B6C9C6;">
        <strong style="color:#ffffff;">საზრდოობის წყაროების თანაფარდობა</strong>
        <span style="font-family:var(--font-mono);" class="tnum">100%</span>
      </div>
      <div class="feeding-grid">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;">
            <span>თოვლი/მყინვარი</span>
            <strong class="tnum" style="font-family:var(--font-mono);">${r.feeding.snowGlacial}%</strong>
          </div>
          <div class="bar-track" style="height:7px;background:rgba(255,255,255,0.12);">
            <div class="bar-fill" style="width:${r.feeding.snowGlacial}%;background-color:#88D4CE;"></div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;">
            <span>წვიმის წყლები</span>
            <strong class="tnum" style="font-family:var(--font-mono);">${r.feeding.rain}%</strong>
          </div>
          <div class="bar-track" style="height:7px;background:rgba(255,255,255,0.12);">
            <div class="bar-fill" style="width:${r.feeding.rain}%;background-color:#60A5FA;"></div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;">
            <span>მიწისქვეშა/კარსტი</span>
            <strong class="tnum" style="font-family:var(--font-mono);">${r.feeding.undergroundKarst}%</strong>
          </div>
          <div class="bar-track" style="height:7px;background:rgba(255,255,255,0.12);">
            <div class="bar-fill" style="width:${r.feeding.undergroundKarst}%;background-color:#F59E0B;"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- რელიეფი და კლიმატი (სიმაღლებრივი სარტყლები) ---
function renderClimateZones() {
  const buttonsEl = document.getElementById('climate-zone-buttons');
  const detailEl = document.getElementById('climate-zone-detail');
  if (!buttonsEl || !detailEl) return;

  buttonsEl.innerHTML = '';
  ELEVATION_ZONES.forEach((zone) => {
    const isActive = zone.id === activeZoneId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `zone-btn ${isActive ? 'is-active' : ''}`;
    btn.innerHTML = `
      <span class="zone-range tnum">${zone.range}</span>
      <span class="zone-btn-title">${zone.title}</span>
    `;
    btn.addEventListener('click', () => {
      activeZoneId = zone.id;
      renderClimateZones();
    });
    buttonsEl.appendChild(btn);
  });

  const z = ELEVATION_ZONES.find((x) => x.id === activeZoneId) || ELEVATION_ZONES[0];
  detailEl.innerHTML = `
    <div class="zone-detail-grid">
      <div class="zone-metrics-box">
        <div>
          <span style="font-size:11px;color:#78716C;display:block;">იანვარი</span>
          <strong style="font-family:var(--font-mono);font-size:13px;" class="tnum">${z.janTemp}</strong>
        </div>
        <div>
          <span style="font-size:11px;color:#78716C;display:block;">ივლისი</span>
          <strong style="font-family:var(--font-mono);font-size:13px;color:#9A3412;" class="tnum">${z.julTemp}</strong>
        </div>
        <div>
          <span style="font-size:11px;color:#78716C;display:block;">ნალექები</span>
          <strong style="font-family:var(--font-mono);font-size:12px;color:#0F5C58;" class="tnum">${z.precipitation}</strong>
        </div>
        <div class="zone-metrics-full">
          <span style="font-size:11px;color:#78716C;display:block;">კლიმატური ტიპი</span>
          <strong style="font-size:13.5px;">${z.climateType}</strong>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;">
        <div>
          <h4 style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#0F5C58;margin-bottom:4px;">რელიეფური თავისებურება</h4>
          <p style="font-size:13.5px;line-height:1.68;color:#44403C;">${z.reliefText}</p>
        </div>
        <div>
          <h4 style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#0F5C58;margin-bottom:4px;">მცენარეული საფარი</h4>
          <p style="font-size:13.5px;line-height:1.68;color:#44403C;">${z.floraText}</p>
        </div>
      </div>
    </div>
  `;
}

// --- ოთხი ღირსშესანიშნაობა და ლაითბოქს მოდალი ---
function renderLandmarks() {
  const grid = document.getElementById('landmarks-grid');
  if (!grid) return;

  grid.innerHTML = '';
  LANDMARKS.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'landmark-card';
    card.innerHTML = `
      <button type="button" class="landmark-img-btn" aria-label="${item.title} — ფოტოს გადიდება">
        <img src="${item.image}" alt="${item.title}" referrerpolicy="no-referrer" />
        <div class="landmark-img-overlay">
          <span class="tnum">${item.indexLabel} · ${item.category.split(' ')[0]}</span>
          <span>გადიდება</span>
        </div>
      </button>
      <div class="landmark-body">
        <div>
          <p class="landmark-loc">${item.location}</p>
          <h3 class="landmark-title">${item.title}</h3>
          <p class="landmark-text">${item.shortText}</p>
        </div>
        <div class="landmark-foot">
          <span class="tnum" style="font-family:var(--font-mono);color:#78716C;">${item.eraOrAltitude.split('·')[0].trim()}</span>
          <button type="button" class="landmark-more-btn">ვრცლად →</button>
        </div>
      </div>
    `;

    card.querySelector('.landmark-img-btn').addEventListener('click', () => openLandmarkModal(idx));
    card.querySelector('.landmark-more-btn').addEventListener('click', () => openLandmarkModal(idx));
    grid.appendChild(card);
  });
}

function openLandmarkModal(idx) {
  const modal = document.getElementById('landmark-modal');
  const img = document.getElementById('modal-img');
  const meta = document.getElementById('modal-meta');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');
  const highlights = document.getElementById('modal-highlights');
  const counter = document.getElementById('modal-counter');
  if (!modal || !img || !meta || !title || !desc || !highlights || !counter) return;

  modalLandmarkIdx = idx;
  const item = LANDMARKS[idx];

  img.style.display = 'block';
  img.setAttribute('src', item.image);
  img.setAttribute('alt', item.title);
  meta.textContent = `${item.category} · ${item.location} · ${item.eraOrAltitude}`;
  title.textContent = item.title;
  desc.textContent = item.fullDetails;
  counter.textContent = `${idx + 1} / ${LANDMARKS.length}`;

  highlights.innerHTML = item.highlights
    .map((h) => `<div class="modal-highlight-item">${h}</div>`)
    .join('');

  modal.classList.remove('hidden');
}

function closeLandmarkModal() {
  const modal = document.getElementById('landmark-modal');
  if (modal) modal.classList.add('hidden');
  modalLandmarkIdx = null;
}

function initModalEvents() {
  const modal = document.getElementById('landmark-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');

  if (closeBtn) closeBtn.addEventListener('click', closeLandmarkModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLandmarkModal();
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (modalLandmarkIdx !== null) {
        openLandmarkModal((modalLandmarkIdx - 1 + LANDMARKS.length) % LANDMARKS.length);
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (modalLandmarkIdx !== null) {
        openLandmarkModal((modalLandmarkIdx + 1) % LANDMARKS.length);
      }
    });
  }
}

// --- შეჯამების ვიქტორინა ---
function renderQuiz() {
  const grid = document.getElementById('quiz-grid');
  const scoreEl = document.getElementById('quiz-score');
  const resetBtn = document.getElementById('quiz-reset-btn');
  if (!grid || !scoreEl || !resetBtn) return;

  const correctCount = QUIZ_QUESTIONS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const answeredCount = Object.keys(quizAnswers).length;

  scoreEl.textContent = `${correctCount}/${QUIZ_QUESTIONS.length} სწორი`;
  resetBtn.classList.toggle('hidden', answeredCount === 0);

  grid.innerHTML = '';
  QUIZ_QUESTIONS.forEach((q, qIdx) => {
    const chosen = quizAnswers[q.id];
    const isAnswered = chosen !== undefined;
    const box = document.createElement('div');
    box.className = 'quiz-q-box';

    const title = document.createElement('p');
    title.className = 'quiz-q-title';
    title.textContent = `${qIdx + 1}. ${q.question}`;
    box.appendChild(title);

    const optsDiv = document.createElement('div');
    optsDiv.className = 'quiz-options';

    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';

      if (isAnswered) {
        if (q.correctIndex === optIdx) btn.classList.add('is-correct');
        else if (chosen === optIdx) btn.classList.add('is-wrong');
      }

      const span = document.createElement('span');
      span.textContent = opt;
      btn.appendChild(span);

      if (isAnswered && q.correctIndex === optIdx) {
        const mark = document.createElement('span');
        mark.textContent = '✓';
        btn.appendChild(mark);
      } else if (isAnswered && chosen === optIdx && q.correctIndex !== optIdx) {
        const mark = document.createElement('span');
        mark.textContent = '✕';
        btn.appendChild(mark);
      }

      btn.addEventListener('click', () => {
        quizAnswers[q.id] = optIdx;
        renderQuiz();
      });

      optsDiv.appendChild(btn);
    });

    box.appendChild(optsDiv);
    grid.appendChild(box);
  });
}

function initQuizReset() {
  const resetBtn = document.getElementById('quiz-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      Object.keys(quizAnswers).forEach((k) => delete quizAnswers[k]);
      renderQuiz();
    });
  }
}

// --- ფოტოების საიმედო ჩატვირთვა (Fallback) ---
function initImageFallbacks() {
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (!img.getAttribute('src')) return;
      img.style.display = 'none';
      if (img.parentElement) {
        img.parentElement.style.background = 'linear-gradient(135deg, #133A3B, #0B1E1F)';
      }
    });
  });
}

// აპლიკაციის ინიციალიზაცია
initNavigation();
initIntroLayerSwitcher();
renderMap();
renderPopulation();
renderRivers();
renderClimateZones();
renderLandmarks();
initModalEvents();
renderQuiz();
initQuizReset();
initImageFallbacks();