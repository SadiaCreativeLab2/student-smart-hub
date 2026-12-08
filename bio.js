const chapter1Questions = [
    {
        qusion: 'What is Biology? / حیاتیات کیا ہے؟',
        a: 'Study of non-living things / غیر جاندار چیزوں کا مطالعہ',
        b: 'Study of life / زندگی کا مطالعہ',
        c: 'Study of matter / مادے کا مطالعہ',
        d: 'Study of the Earth / زمین کا مطالعہ',
        ans: 'b'
    },
    {
        qusion: 'The word Biology is derived from which two Greek words? / لفظ Biology کن دو یونانی الفاظ سے نکلا ہے؟',
        a: 'Bio and Logos / بائیو اور لوگوس',
        b: 'Geo and Logos / جیو اور لوگوس',
        c: 'Zoo and Bio / زو اور بائیو',
        d: 'Micro and Macro / مائیکرو اور میکرو',
        ans: 'a'
    },
    {
        qusion: 'Which branch of Biology deals with the study of animals? / حیاتیات کی کون سی شاخ جانوروں کا مطالعہ کرتی ہے؟',
        a: 'Botany / نباتیات',
        b: 'Zoology / حیوانیات',
        c: 'Microbiology / خرد حیاتیات',
        d: 'Ecology / ماحولیات',
        ans: 'b'
    },
    {
        qusion: 'Which branch of Biology deals with the study of plants? / حیاتیات کی کون سی شاخ پودوں کا مطالعہ کرتی ہے؟',
        a: 'Zoology / حیوانیات',
        b: 'Anatomy / تشریح الاعضا',
        c: 'Botany / نباتیات',
        d: 'Genetics / جینیات',
        ans: 'c'
    },
    {
        qusion: 'The study of microorganisms is called: / خرد جانداروں کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Microbiology / خرد حیاتیات',
        b: 'Zoology / حیوانیات',
        c: 'Morphology / شکلیات',
        d: 'Physiology / فعلیات',
        ans: 'a'
    },
    {
        qusion: 'Which branch studies the form and structure of organisms? / کون سی شاخ جانداروں کی شکل اور ساخت کا مطالعہ کرتی ہے؟',
        a: 'Physiology / فعلیات',
        b: 'Morphology / شکلیات',
        c: 'Genetics / جینیات',
        d: 'Ecology / ماحولیات',
        ans: 'b'
    },
    {
        qusion: 'Anatomy is the study of: / اناٹومی کس چیز کا مطالعہ ہے؟',
        a: 'Internal physical structure of organisms / جانداروں کی اندرونی جسمانی ساخت',
        b: 'Behaviour of animals / جانوروں کا رویہ',
        c: 'Fossils / رکازات',
        d: 'Environment / ماحول',
        ans: 'a'
    },
    {
        qusion: 'Which branch deals with the functioning of body parts? / کون سی شاخ جسمانی اعضا کے افعال کا مطالعہ کرتی ہے؟',
        a: 'Morphology / شکلیات',
        b: 'Physiology / فعلیات',
        c: 'Taxonomy / درجہ بندی',
        d: 'Histology / نسیجیات',
        ans: 'b'
    },
    {
        qusion: 'The microscopic study of tissues is called: / بافتوں کے خردبینی مطالعے کو کیا کہتے ہیں؟',
        a: 'Cytology / خلویات',
        b: 'Histology / نسیجیات',
        c: 'Anatomy / تشریح الاعضا',
        d: 'Embryology / جنینیات',
        ans: 'b'
    },
    {
        qusion: 'Which branch of Biology deals with the study of cells? / حیاتیات کی کون سی شاخ خلیات کا مطالعہ کرتی ہے؟',
        a: 'Cytology / خلویات',
        b: 'Ecology / ماحولیات',
        c: 'Palaeontology / قدیم حیاتیات',
        d: 'Pathology / امراضیات',
        ans: 'a'
    },
    {
        qusion: 'The study of the development of an organism from a fertilized egg is called: / بارآور انڈے سے جاندار کی نشوونما کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Genetics / جینیات',
        b: 'Embryology / جنینیات',
        c: 'Taxonomy / درجہ بندی',
        d: 'Physiology / فعلیات',
        ans: 'b'
    },
    {
        qusion: 'Which branch studies the transfer of characteristics from parents to offspring? / کون سی شاخ والدین سے اولاد میں خصوصیات کی منتقلی کا مطالعہ کرتی ہے؟',
        a: 'Genetics / جینیات',
        b: 'Ecology / ماحولیات',
        c: 'Anatomy / تشریح الاعضا',
        d: 'Histology / نسیجیات',
        ans: 'a'
    },
    {
        qusion: 'The study of fossils is called: / رکازات کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Taxonomy / درجہ بندی',
        b: 'Palaeontology / قدیم حیاتیات',
        c: 'Pathology / امراضیات',
        d: 'Pharmacology / ادویہ شناسی',
        ans: 'b'
    },
    {
        qusion: 'Which branch deals with the classification of organisms? / کون سی شاخ جانداروں کی درجہ بندی سے متعلق ہے؟',
        a: 'Taxonomy / درجہ بندی',
        b: 'Physiology / فعلیات',
        c: 'Morphology / شکلیات',
        d: 'Immunology / علم المناعت',
        ans: 'a'
    },
    {
        qusion: 'Ecology is the study of relationships between: / ماحولیات کن کے درمیان تعلقات کا مطالعہ ہے؟',
        a: 'Cells and tissues / خلیات اور بافتوں',
        b: 'Organisms and their environment / جانداروں اور ان کے ماحول',
        c: 'Organs and bones / اعضا اور ہڈیوں',
        d: 'Proteins and lipids / پروٹین اور چکنائی',
        ans: 'b'
    },
    {
        qusion: 'Which branch studies life in oceans? / کون سی شاخ سمندروں میں زندگی کا مطالعہ کرتی ہے؟',
        a: 'Marine Biology / بحری حیاتیات',
        b: 'Botany / نباتیات',
        c: 'Genetics / جینیات',
        d: 'Pathology / امراضیات',
        ans: 'a'
    },
    {
        qusion: 'The study of diseases, their causes and effects is called: / بیماریوں، ان کی وجوہات اور اثرات کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Pharmacology / ادویہ شناسی',
        b: 'Pathology / امراضیات',
        c: 'Cytology / خلویات',
        d: 'Biotechnology / حیاتی ٹیکنالوجی',
        ans: 'b'
    },
    {
        qusion: 'Which branch studies drugs and their effects on the body? / کون سی شاخ ادویات اور جسم پر ان کے اثرات کا مطالعہ کرتی ہے؟',
        a: 'Immunology / علم المناعت',
        b: 'Pharmacology / ادویہ شناسی',
        c: 'Embryology / جنینیات',
        d: 'Ecology / ماحولیات',
        ans: 'b'
    },
    {
        qusion: 'What is the first step of the scientific method? / سائنسی طریقہ کار کا پہلا مرحلہ کیا ہے؟',
        a: 'Observation / مشاہدہ',
        b: 'Experiments / تجربات',
        c: 'Recognition of a scientific problem / سائنسی مسئلے کی شناخت',
        d: 'Results / نتائج',
        ans: 'c'
    },
    {
        qusion: 'A tentative answer to a scientific problem is called: / سائنسی مسئلے کے عارضی جواب کو کیا کہتے ہیں؟',
        a: 'Theory / نظریہ',
        b: 'Hypothesis / مفروضہ',
        c: 'Law / قانون',
        d: 'Result / نتیجہ',
        ans: 'b'
    }
];

const chapter2Questions = [
    {
        qusion: 'What is biodiversity? / حیاتیاتی تنوع کیا ہے؟',
        a: 'Variety of organisms in an area / کسی علاقے میں جانداروں کی مختلف اقسام',
        b: 'Study of cells / خلیات کا مطالعہ',
        c: 'Study of rocks / چٹانوں کا مطالعہ',
        d: 'Variety of non-living things / غیر جاندار چیزوں کی اقسام',
        ans: 'a'
    },
    {
        qusion: 'Which factors affect biodiversity in an area? / کون سے عوامل کسی علاقے میں حیاتیاتی تنوع کو متاثر کرتے ہیں؟',
        a: 'Climate, altitude and soil type / آب و ہوا، بلندی اور مٹی کی قسم',
        b: 'Only buildings / صرف عمارتیں',
        c: 'Only roads / صرف سڑکیں',
        d: 'Only sunlight / صرف سورج کی روشنی',
        ans: 'a'
    },
    {
        qusion: 'Which regions generally have greater biodiversity? / عام طور پر کن علاقوں میں حیاتیاتی تنوع زیادہ ہوتا ہے؟',
        a: 'Polar regions / قطبی علاقے',
        b: 'Tropical regions / استوائی علاقے',
        c: 'Desert regions only / صرف صحرائی علاقے',
        d: 'Mountain tops / پہاڑوں کی چوٹیاں',
        ans: 'b'
    },
    {
        qusion: 'Which day is celebrated as International Biodiversity Day? / عالمی یومِ حیاتیاتی تنوع کب منایا جاتا ہے؟',
        a: '5 June / 5 جون',
        b: '22 May / 22 مئی',
        c: '22 April / 22 اپریل',
        d: '1 December / 1 دسمبر',
        ans: 'b'
    },
    {
        qusion: 'What is classification? / درجہ بندی کیا ہے؟',
        a: 'Dividing organisms into groups based on similarities and differences / جانداروں کو مماثلت اور اختلاف کی بنیاد پر گروہوں میں تقسیم کرنا',
        b: 'Naming chemicals / کیمیکلز کے نام رکھنا',
        c: 'Measuring temperature / درجہ حرارت ناپنا',
        d: 'Studying only plants / صرف پودوں کا مطالعہ',
        ans: 'a'
    },
    {
        qusion: 'Who developed the Linnaean system of taxonomic ranks? / درجہ بندی کا لینیائی نظام کس نے بنایا؟',
        a: 'Aristotle / ارسطو',
        b: 'Robert Whittaker / رابرٹ وٹیکر',
        c: 'Carl Linnaeus / کارل لینیئس',
        d: 'Ernst Haeckel / ارنسٹ ہیکل',
        ans: 'c'
    },
    {
        qusion: 'How many traditional taxonomic ranks were suggested by Linnaeus? / لینیئس نے روایتی درجہ بندی کے کتنے درجات تجویز کیے؟',
        a: 'Five / پانچ',
        b: 'Six / چھ',
        c: 'Seven / سات',
        d: 'Eight / آٹھ',
        ans: 'c'
    },
    {
        qusion: 'Which is the highest taxonomic rank? / درجہ بندی کا سب سے اعلیٰ درجہ کون سا ہے؟',
        a: 'Kingdom / مملکت',
        b: 'Species / نوع',
        c: 'Genus / جنس',
        d: 'Domain / ڈومین',
        ans: 'd'
    },
    {
        qusion: 'Which is the correct order of taxonomic ranks? / درجہ بندی کی درست ترتیب کون سی ہے؟',
        a: 'Kingdom, Domain, Class, Phylum, Species, Order, Family, Genus',
        b: 'Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species',
        c: 'Species, Genus, Family, Order, Class, Phylum, Kingdom, Domain',
        d: 'Domain, Phylum, Kingdom, Family, Class, Genus, Order, Species',
        ans: 'b'
    },
    {
        qusion: 'Which is the lowest taxonomic rank? / درجہ بندی کا سب سے نچلا درجہ کون سا ہے؟',
        a: 'Domain / ڈومین',
        b: 'Kingdom / مملکت',
        c: 'Species / نوع',
        d: 'Phylum / فائلم',
        ans: 'c'
    },
    {
        qusion: 'Who first classified organisms into plants and animals? / جانداروں کو پہلی بار پودوں اور جانوروں میں کس نے تقسیم کیا؟',
        a: 'Aristotle / ارسطو',
        b: 'Carl Woese / کارل ووز',
        c: 'Robert Hooke / رابرٹ ہک',
        d: 'Robert Whittaker / رابرٹ وٹیکر',
        ans: 'a'
    },
    {
        qusion: 'Who proposed the three-kingdom classification system in 1866? / 1866ء میں تین مملکتی درجہ بندی کس نے پیش کی؟',
        a: 'Carl Linnaeus / کارل لینیئس',
        b: 'Ernst Haeckel / ارنسٹ ہیکل',
        c: 'Aristotle / ارسطو',
        d: 'Carl Woese / کارل ووز',
        ans: 'b'
    },
    {
        qusion: 'Who introduced the five-kingdom classification system in 1969? / 1969ء میں پانچ مملکتی درجہ بندی کس نے متعارف کروائی؟',
        a: 'Robert Whittaker / رابرٹ وٹیکر',
        b: 'Ernst Haeckel / ارنسٹ ہیکل',
        c: 'Carl Linnaeus / کارل لینیئس',
        d: 'Abu Usman Umer Al-Jahiz / ابو عثمان عمر الجاحظ',
        ans: 'a'
    },
    {
        qusion: 'Who introduced the three-domain classification system? / تین ڈومینز پر مشتمل درجہ بندی کس نے متعارف کروائی؟',
        a: 'Robert Brown / رابرٹ براؤن',
        b: 'Carl Woese / کارل ووز',
        c: 'Robert Hooke / رابرٹ ہک',
        d: 'Camillo Golgi / کیمیلو گولجی',
        ans: 'b'
    },
    {
        qusion: 'Which are the three domains of living organisms? / جانداروں کے تین ڈومینز کون سے ہیں؟',
        a: 'Plantae, Fungi, Animalia',
        b: 'Archaea, Bacteria, Eukarya',
        c: 'Protista, Monera, Fungi',
        d: 'Plants, Animals, Viruses',
        ans: 'b'
    },
    {
        qusion: 'The cell wall of bacteria is mainly made of: / بیکٹیریا کی خلوی دیوار بنیادی طور پر کس چیز سے بنی ہوتی ہے؟',
        a: 'Cellulose / سیلولوز',
        b: 'Chitin / کائٹن',
        c: 'Peptidoglycan / پیپٹائڈوگلیکین',
        d: 'Lignin / لگنن',
        ans: 'c'
    },
    {
        qusion: 'Which organisms belong to domain Archaea? / ڈومین آرکیا میں کون سے جاندار شامل ہیں؟',
        a: 'Methanogens, halophiles and thermophiles / میتھین پیدا کرنے والے، نمک پسند اور حرارت پسند جاندار',
        b: 'Only flowering plants / صرف پھولدار پودے',
        c: 'Only mammals / صرف ممالیہ',
        d: 'Only fungi / صرف فنجائی',
        ans: 'a'
    },
    {
        qusion: 'Which domain includes bacteria and cyanobacteria? / کون سے ڈومین میں بیکٹیریا اور سائنو بیکٹیریا شامل ہیں؟',
        a: 'Eukarya / یوکیریا',
        b: 'Archaea / آرکیا',
        c: 'Bacteria / بیکٹیریا',
        d: 'Plantae / پلانٹی',
        ans: 'c'
    },
    {
        qusion: 'Which domain contains organisms with a true nucleus? / کس ڈومین کے جانداروں میں حقیقی مرکزہ موجود ہوتا ہے؟',
        a: 'Bacteria / بیکٹیریا',
        b: 'Archaea / آرکیا',
        c: 'Eukarya / یوکیریا',
        d: 'None / کوئی نہیں',
        ans: 'c'
    },
    {
        qusion: 'Which kingdom includes unicellular or simple multicellular eukaryotes? / کس مملکت میں یک خلوی یا سادہ کثیر خلوی یوکیریوٹس شامل ہیں؟',
        a: 'Fungi / فنجائی',
        b: 'Protista / پروٹسٹا',
        c: 'Plantae / پلانٹی',
        d: 'Animalia / اینیمیلیا',
        ans: 'b'
    },
    {
        qusion: 'The cell wall of fungi is made of: / فنجائی کی خلوی دیوار کس چیز سے بنی ہوتی ہے؟',
        a: 'Cellulose / سیلولوز',
        b: 'Peptidoglycan / پیپٹائڈوگلیکین',
        c: 'Chitin / کائٹن',
        d: 'Lignin / لگنن',
        ans: 'c'
    },
    {
        qusion: 'Which kingdom contains multicellular autotrophic organisms? / کس مملکت میں کثیر خلوی خودغذائی جاندار شامل ہیں؟',
        a: 'Animalia / اینیمیلیا',
        b: 'Plantae / پلانٹی',
        c: 'Fungi / فنجائی',
        d: 'Protista / پروٹسٹا',
        ans: 'b'
    },
    {
        qusion: 'Why are viruses not included in the traditional classification system? / وائرس کو روایتی درجہ بندی میں کیوں شامل نہیں کیا جاتا؟',
        a: 'They are multicellular / وہ کثیر خلوی ہیں',
        b: 'They lack cellular structure and organelles / ان میں خلوی ساخت اور عضیات موجود نہیں ہوتے',
        c: 'They have chloroplasts / ان میں کلوروپلاسٹ ہوتے ہیں',
        d: 'They make their own food / وہ اپنی غذا خود بناتے ہیں',
        ans: 'b'
    },
    {
        qusion: 'What is the scientific name of a human being? / انسان کا سائنسی نام کیا ہے؟',
        a: 'Homo Sapiens',
        b: 'homo sapiens',
        c: 'Homo sapiens',
        d: 'HOMO SAPIENS',
        ans: 'c'
    },
    {
        qusion: 'In binomial nomenclature, the first part of the scientific name represents: / دو نامی نظام میں سائنسی نام کا پہلا حصہ کیا ظاہر کرتا ہے؟',
        a: 'Species / نوع',
        b: 'Family / خاندان',
        c: 'Genus / جنس',
        d: 'Kingdom / مملکت',
        ans: 'c'
    }
];
const chapter3Questions = [
    {
        qusion: 'What is the basic unit of life? / زندگی کی بنیادی اکائی کیا ہے؟',
        a: 'Tissue / بافت',
        b: 'Organ / عضو',
        c: 'Cell / خلیہ',
        d: 'Organ system / اعضائی نظام',
        ans: 'c'
    },
    {
        qusion: 'Who discovered cells in 1665? / 1665ء میں خلیات کس نے دریافت کیے؟',
        a: 'Robert Brown / رابرٹ براؤن',
        b: 'Robert Hooke / رابرٹ ہک',
        c: 'Camillo Golgi / کیمیلو گولجی',
        d: 'Christian de Duve / کرسچن ڈی ڈو',
        ans: 'b'
    },
    {
        qusion: 'Which scientist discovered the nucleus in 1831? / 1831ء میں مرکزہ کس سائنس دان نے دریافت کیا؟',
        a: 'Robert Brown / رابرٹ براؤن',
        b: 'Robert Hooke / رابرٹ ہک',
        c: 'Carl Linnaeus / کارل لینیئس',
        d: 'Rudolf Virchow / روڈولف ورچو',
        ans: 'a'
    },
    {
        qusion: 'What are the two basic types of cells? / خلیات کی دو بنیادی اقسام کون سی ہیں؟',
        a: 'Plant and animal cells / نباتاتی اور حیوانی خلیات',
        b: 'Prokaryotic and eukaryotic cells / پروکیریوٹک اور یوکیریوٹک خلیات',
        c: 'Blood and nerve cells / خون اور اعصابی خلیات',
        d: 'Muscle and bone cells / عضلاتی اور ہڈیوں کے خلیات',
        ans: 'b'
    },
    {
        qusion: 'Which type of cell lacks membrane-bound organelles? / کس قسم کے خلیے میں جھلی سے گھرے عضیات موجود نہیں ہوتے؟',
        a: 'Eukaryotic cell / یوکیریوٹک خلیہ',
        b: 'Prokaryotic cell / پروکیریوٹک خلیہ',
        c: 'Plant cell / نباتاتی خلیہ',
        d: 'Animal cell / حیوانی خلیہ',
        ans: 'b'
    },
    {
        qusion: 'What is the main function of the cell wall? / خلوی دیوار کا بنیادی کام کیا ہے؟',
        a: 'Protein synthesis / پروٹین بنانا',
        b: 'Providing shape, strength and protection / شکل، مضبوطی اور حفاظت فراہم کرنا',
        c: 'Producing energy / توانائی پیدا کرنا',
        d: 'Controlling cell activities / خلوی سرگرمیوں کو کنٹرول کرنا',
        ans: 'b'
    },
    {
        qusion: 'The plant cell wall is mainly made of: / نباتاتی خلوی دیوار بنیادی طور پر کس چیز سے بنی ہوتی ہے؟',
        a: 'Chitin / کائٹن',
        b: 'Peptidoglycan / پیپٹائڈوگلیکین',
        c: 'Cellulose / سیلولوز',
        d: 'Protein / پروٹین',
        ans: 'c'
    },
    {
        qusion: 'The cell wall of fungi is made of: / فنجائی کی خلوی دیوار کس چیز سے بنی ہوتی ہے؟',
        a: 'Cellulose / سیلولوز',
        b: 'Chitin / کائٹن',
        c: 'Peptidoglycan / پیپٹائڈوگلیکین',
        d: 'Lignin / لگنن',
        ans: 'b'
    },
    {
        qusion: 'Which structure connects adjacent plant cells? / کون سی ساخت ساتھ والے نباتاتی خلیات کو آپس میں ملاتی ہے؟',
        a: 'Ribosomes / رائبوسومز',
        b: 'Plasmodesmata / پلازموڈیسمیٹا',
        c: 'Centrioles / سینٹریولز',
        d: 'Lysosomes / لائسو سومز',
        ans: 'b'
    },
    {
        qusion: 'The cell membrane is described by which model? / خلوی جھلی کی ساخت کو کس ماڈل سے بیان کیا جاتا ہے؟',
        a: 'Lock and key model / لاک اینڈ کی ماڈل',
        b: 'Fluid mosaic model / فلوئڈ موزیک ماڈل',
        c: 'Cell theory model / سیل تھیوری ماڈل',
        d: 'Double helix model / ڈبل ہیلکس ماڈل',
        ans: 'b'
    },
    {
        qusion: 'The cell membrane is mainly composed of: / خلوی جھلی بنیادی طور پر کن اجزا سے بنی ہوتی ہے؟',
        a: 'Proteins and lipids / پروٹین اور لپڈز',
        b: 'Cellulose and starch / سیلولوز اور نشاستہ',
        c: 'DNA and RNA / ڈی این اے اور آر این اے',
        d: 'Chitin and glucose / کائٹن اور گلوکوز',
        ans: 'a'
    },
    {
        qusion: 'What is the function of the cytoplasm? / سائٹوپلازم کا کام کیا ہے؟',
        a: 'It stores genetic information only / یہ صرف جینیاتی معلومات محفوظ کرتا ہے',
        b: 'It provides a medium for organelles and metabolic reactions / یہ عضیات اور میٹابولک عمل کے لیے جگہ فراہم کرتا ہے',
        c: 'It makes the cell wall / یہ خلوی دیوار بناتا ہے',
        d: 'It absorbs sunlight only / یہ صرف سورج کی روشنی جذب کرتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which organelle controls the activities of a eukaryotic cell? / یوکیریوٹک خلیے کی سرگرمیوں کو کون سا عضیہ کنٹرول کرتا ہے؟',
        a: 'Ribosome / رائبوسوم',
        b: 'Nucleus / مرکزہ',
        c: 'Vacuole / ویکیول',
        d: 'Lysosome / لائسو سوم',
        ans: 'b'
    },
    {
        qusion: 'What is the fluid-like material inside the nucleus called? / مرکزے کے اندر موجود جیلی نما مادے کو کیا کہتے ہیں؟',
        a: 'Cytoplasm / سائٹوپلازم',
        b: 'Nucleoplasm / نیوکلیوپلازم',
        c: 'Cell sap / خلوی رس',
        d: 'Stroma / اسٹروما',
        ans: 'b'
    },
    {
        qusion: 'Which part of the nucleus is responsible for ribosome assembly? / مرکزے کا کون سا حصہ رائبوسومز کی تیاری میں مدد دیتا ہے؟',
        a: 'Chromatin / کرومیٹن',
        b: 'Nucleolus / نیوکلیولس',
        c: 'Nuclear pore / نیوکلیئر پور',
        d: 'Nuclear envelope / نیوکلیئر لفافہ',
        ans: 'b'
    },
    {
        qusion: 'Chromatin is mainly composed of: / کرومیٹن بنیادی طور پر کن چیزوں سے بنا ہوتا ہے؟',
        a: 'DNA and proteins / ڈی این اے اور پروٹین',
        b: 'Lipids and carbohydrates / لپڈز اور کاربوہائیڈریٹس',
        c: 'RNA and fats / آر این اے اور چکنائی',
        d: 'Cellulose and proteins / سیلولوز اور پروٹین',
        ans: 'a'
    },
    {
        qusion: 'What are the three components of the cytoskeleton? / سائٹواسکیلیٹن کے تین اجزا کون سے ہیں؟',
        a: 'Ribosomes, lysosomes and vacuoles',
        b: 'Microtubules, microfilaments and intermediate filaments',
        c: 'Nucleus, nucleolus and chromatin',
        d: 'Cilia, flagella and centrioles',
        ans: 'b'
    },
    {
        qusion: 'What is the main function of ribosomes? / رائبوسومز کا بنیادی کام کیا ہے؟',
        a: 'Energy production / توانائی پیدا کرنا',
        b: 'Protein synthesis / پروٹین بنانا',
        c: 'Waste removal / فضلہ خارج کرنا',
        d: 'Photosynthesis / ضیائی تالیف',
        ans: 'b'
    },
    {
        qusion: 'Ribosomes are composed of: / رائبوسومز کن چیزوں سے مل کر بنتے ہیں؟',
        a: 'DNA and protein / ڈی این اے اور پروٹین',
        b: 'RNA and protein / آر این اے اور پروٹین',
        c: 'Lipids and carbohydrates / لپڈز اور کاربوہائیڈریٹس',
        d: 'Cellulose and RNA / سیلولوز اور آر این اے',
        ans: 'b'
    },
    {
        qusion: 'Which type of endoplasmic reticulum has ribosomes attached? / اینڈوپلازمک ریٹیکیولم کی کون سی قسم پر رائبوسومز موجود ہوتے ہیں؟',
        a: 'Smooth ER / ہموار ای آر',
        b: 'Rough ER / کھردرا ای آر',
        c: 'Both have no ribosomes / دونوں پر رائبوسومز نہیں ہوتے',
        d: 'Neither / کوئی نہیں',
        ans: 'b'
    },
    {
        qusion: 'Smooth endoplasmic reticulum is mainly involved in: / ہموار اینڈوپلازمک ریٹیکیولم بنیادی طور پر کس عمل میں شامل ہے؟',
        a: 'Protein synthesis / پروٹین کی تیاری',
        b: 'Lipid metabolism / لپڈز کا میٹابولزم',
        c: 'Photosynthesis / ضیائی تالیف',
        d: 'Chromosome formation / کروموسوم کی تشکیل',
        ans: 'b'
    },
    {
        qusion: 'Who discovered the Golgi apparatus? / گولجی اپریٹس کس نے دریافت کیا؟',
        a: 'Camillo Golgi / کیمیلو گولجی',
        b: 'Robert Hooke / رابرٹ ہک',
        c: 'Robert Brown / رابرٹ براؤن',
        d: 'Christian de Duve / کرسچن ڈی ڈو',
        ans: 'a'
    },
    {
        qusion: 'What is the main function of the Golgi apparatus? / گولجی اپریٹس کا بنیادی کام کیا ہے؟',
        a: 'Modifying and packaging proteins / پروٹینز میں تبدیلی اور ان کی پیکنگ',
        b: 'Producing ATP / اے ٹی پی بنانا',
        c: 'Making chromosomes / کروموسوم بنانا',
        d: 'Absorbing water / پانی جذب کرنا',
        ans: 'a'
    },
    {
        qusion: 'Which organelle contains digestive enzymes and breaks down waste materials? / کون سے عضیے میں ہاضم خامرے ہوتے ہیں جو فضلہ توڑتے ہیں؟',
        a: 'Mitochondrion / مائٹوکانڈریا',
        b: 'Lysosome / لائسو سوم',
        c: 'Ribosome / رائبوسوم',
        d: 'Chloroplast / کلوروپلاسٹ',
        ans: 'b'
    },
    {
        qusion: 'Which organelle is called the powerhouse of the cell? / خلیے کا پاور ہاؤس کسے کہا جاتا ہے؟',
        a: 'Nucleus / مرکزہ',
        b: 'Golgi apparatus / گولجی اپریٹس',
        c: 'Mitochondrion / مائٹوکانڈریا',
        d: 'Vacuole / ویکیول',
        ans: 'c'
    },
    {
        qusion: 'The folds of the inner mitochondrial membrane are called: / مائٹوکانڈریا کی اندرونی جھلی کے تہہ دار حصوں کو کیا کہتے ہیں؟',
        a: 'Grana / گرینا',
        b: 'Cristae / کرسٹی',
        c: 'Thylakoids / تھائیلاکوئڈز',
        d: 'Cisternae / سسٹرنی',
        ans: 'b'
    },
    {
        qusion: 'Which plastid contains chlorophyll? / کس پلاسٹڈ میں کلوروفل موجود ہوتا ہے؟',
        a: 'Chromoplast / کروموپلاسٹ',
        b: 'Leucoplast / لیوکوپلاسٹ',
        c: 'Chloroplast / کلوروپلاسٹ',
        d: 'Amyloplast / امائیلوپلاسٹ',
        ans: 'c'
    },
    {
        qusion: 'What is the function of the large central vacuole in plant cells? / نباتاتی خلیے میں بڑے مرکزی ویکیول کا کیا کام ہے؟',
        a: 'Protein synthesis / پروٹین بنانا',
        b: 'Maintaining turgor pressure and storing substances / ٹرگر دباؤ برقرار رکھنا اور مادوں کو محفوظ کرنا',
        c: 'Producing chromosomes / کروموسوم بنانا',
        d: 'Controlling heredity / وراثت کو کنٹرول کرنا',
        ans: 'b'
    },
    {
        qusion: 'Which specialized cells transmit nerve impulses? / کون سے مخصوص خلیات اعصابی پیغامات منتقل کرتے ہیں؟',
        a: 'Muscle cells / عضلاتی خلیات',
        b: 'Neurons / نیورونز',
        c: 'Red blood cells / سرخ خون کے خلیات',
        d: 'Liver cells / جگر کے خلیات',
        ans: 'b'
    },
    {
        qusion: 'What are stem cells? / اسٹیم سیلز کیا ہیں؟',
        a: 'Specialized cells that cannot divide / مخصوص خلیات جو تقسیم نہیں ہو سکتے',
        b: 'Unspecialized cells that can differentiate into specialized cells / غیر مخصوص خلیات جو مخصوص خلیات میں تبدیل ہو سکتے ہیں',
        c: 'Cells found only in plants / صرف پودوں میں پائے جانے والے خلیات',
        d: 'Cells without cytoplasm / سائٹوپلازم کے بغیر خلیات',
        ans: 'b'
    }
];
const chapter4Questions = [
    {
        qusion: 'What is the cell cycle? / خلوی چکر کیا ہے؟',
        a: 'Series of events from cell formation to its division / خلیے کی تشکیل سے تقسیم تک واقعات کا سلسلہ',
        b: 'Process of digestion / ہاضمے کا عمل',
        c: 'Movement of substances / مادوں کی حرکت',
        d: 'Formation of tissues only / صرف بافتوں کی تشکیل',
        ans: 'a'
    },
    {
        qusion: 'The cell cycle has two main phases: / خلوی چکر کے دو بنیادی مراحل کون سے ہیں؟',
        a: 'Prophase and metaphase / پروفیز اور میٹافیز',
        b: 'Interphase and M phase / انٹرفیز اور ایم فیز',
        c: 'Meiosis I and II / میوسس اول اور دوم',
        d: 'G1 and G2 only / صرف جی ون اور جی ٹو',
        ans: 'b'
    },
    {
        qusion: 'Which phase occupies about 90% of the total cell cycle? / خلوی چکر کا تقریباً 90 فیصد وقت کون سا مرحلہ لیتا ہے؟',
        a: 'M phase / ایم فیز',
        b: 'Interphase / انٹرفیز',
        c: 'Anaphase / اینافیز',
        d: 'Telophase / ٹیلوفیز',
        ans: 'b'
    },
    {
        qusion: 'During which phase does the cell grow and produce proteins? / کس مرحلے میں خلیہ بڑھتا اور پروٹین بناتا ہے؟',
        a: 'G1 phase / جی ون فیز',
        b: 'S phase / ایس فیز',
        c: 'M phase / ایم فیز',
        d: 'G0 phase / جی زیرو فیز',
        ans: 'a'
    },
    {
        qusion: 'DNA replication occurs during which phase? / ڈی این اے کی نقل کس مرحلے میں بنتی ہے؟',
        a: 'G1 phase / جی ون فیز',
        b: 'S phase / ایس فیز',
        c: 'G2 phase / جی ٹو فیز',
        d: 'M phase / ایم فیز',
        ans: 'b'
    },
    {
        qusion: 'During which phase does the cell prepare for division and check DNA damage? / کس مرحلے میں خلیہ تقسیم کی تیاری اور ڈی این اے کی خرابی کی جانچ کرتا ہے؟',
        a: 'G1 phase / جی ون فیز',
        b: 'S phase / ایس فیز',
        c: 'G2 phase / جی ٹو فیز',
        d: 'G0 phase / جی زیرو فیز',
        ans: 'c'
    },
    {
        qusion: 'What happens during G0 phase? / جی زیرو مرحلے میں کیا ہوتا ہے؟',
        a: 'The cell stops dividing and performs specific functions / خلیہ تقسیم ہونا روک کر مخصوص افعال انجام دیتا ہے',
        b: 'DNA replicates / ڈی این اے کی نقل بنتی ہے',
        c: 'Chromosomes separate / کروموسوم الگ ہوتے ہیں',
        d: 'The cell divides into four cells / خلیہ چار خلیات میں تقسیم ہوتا ہے',
        ans: 'a'
    },
    {
        qusion: 'What is mitosis? / مائٹوسس کیا ہے؟',
        a: 'Division producing four haploid cells / چار ہیپلوئڈ خلیات بنانے والی تقسیم',
        b: 'Division producing two daughter cells with the same chromosome number / دو ایسے دختر خلیات بنانے والی تقسیم جن میں کروموسومز کی تعداد برابر ہو',
        c: 'Fusion of gametes / گیمیٹس کا ملاپ',
        d: 'Replication of DNA only / صرف ڈی این اے کی نقل بننا',
        ans: 'b'
    },
    {
        qusion: 'Mitosis mainly occurs in which cells? / مائٹوسس بنیادی طور پر کن خلیات میں ہوتا ہے؟',
        a: 'Somatic cells / جسمانی خلیات',
        b: 'Gametes only / صرف گیمیٹس',
        c: 'Sperm cells only / صرف سپرم خلیات',
        d: 'Egg cells only / صرف انڈے کے خلیات',
        ans: 'a'
    },
    {
        qusion: 'Who discovered the events of mitosis in the 1880s? / 1880ء کی دہائی میں مائٹوسس کے مراحل کس نے دریافت کیے؟',
        a: 'Oscar Hertwig / آسکر ہرٹ وگ',
        b: 'Walther Flemming / والٹر فلیمنگ',
        c: 'Robert Hooke / رابرٹ ہک',
        d: 'Robert Brown / رابرٹ براؤن',
        ans: 'b'
    },
    {
        qusion: 'During which stage of mitosis do chromosomes become visible? / مائٹوسس کے کس مرحلے میں کروموسومز واضح نظر آنے لگتے ہیں؟',
        a: 'Prophase / پروفیز',
        b: 'Metaphase / میٹافیز',
        c: 'Anaphase / اینافیز',
        d: 'Telophase / ٹیلوفیز',
        ans: 'a'
    },
    {
        qusion: 'During which stage do chromosomes line up at the equator of the cell? / کس مرحلے میں کروموسومز خلیے کے وسط میں قطار بناتے ہیں؟',
        a: 'Prophase / پروفیز',
        b: 'Metaphase / میٹافیز',
        c: 'Anaphase / اینافیز',
        d: 'Telophase / ٹیلوفیز',
        ans: 'b'
    },
    {
        qusion: 'During which stage do sister chromatids separate? / کس مرحلے میں سسٹر کرومیٹڈز الگ ہوتے ہیں؟',
        a: 'Prophase / پروفیز',
        b: 'Metaphase / میٹافیز',
        c: 'Anaphase / اینافیز',
        d: 'Telophase / ٹیلوفیز',
        ans: 'c'
    },
    {
        qusion: 'During which stage does a new nuclear envelope form? / کس مرحلے میں نیا نیوکلیئر لفافہ بنتا ہے؟',
        a: 'Prophase / پروفیز',
        b: 'Metaphase / میٹافیز',
        c: 'Anaphase / اینافیز',
        d: 'Telophase / ٹیلوفیز',
        ans: 'd'
    },
    {
        qusion: 'What is cytokinesis? / سائٹوکائنیسس کیا ہے؟',
        a: 'Division of the nucleus / مرکزے کی تقسیم',
        b: 'Division of the cytoplasm / سائٹوپلازم کی تقسیم',
        c: 'Replication of DNA / ڈی این اے کی نقل',
        d: 'Pairing of chromosomes / کروموسومز کا جوڑا بنانا',
        ans: 'b'
    },
    {
        qusion: 'In animal cells, cytokinesis occurs by the formation of: / حیوانی خلیات میں سائٹوکائنیسس کس چیز کی تشکیل سے ہوتی ہے؟',
        a: 'Cell plate / سیل پلیٹ',
        b: 'Cleavage furrow / کلیویج فرو',
        c: 'Cell wall / خلوی دیوار',
        d: 'Tetrad / ٹیٹراڈ',
        ans: 'b'
    },
    {
        qusion: 'In plant cells, which structure forms during cytokinesis? / نباتاتی خلیات میں سائٹوکائنیسس کے دوران کون سی ساخت بنتی ہے؟',
        a: 'Cleavage furrow / کلیویج فرو',
        b: 'Cell plate / سیل پلیٹ',
        c: 'Centromere / سینٹرومیئر',
        d: 'Chiasma / کیازما',
        ans: 'b'
    },
    {
        qusion: 'Which is a significance of mitosis? / مائٹوسس کی اہمیت کیا ہے؟',
        a: 'Growth and cell replacement / نشوونما اور خلیات کی تبدیلی',
        b: 'Production of four haploid cells / چار ہیپلوئڈ خلیات کی تیاری',
        c: 'Reduction of chromosome number / کروموسومز کی تعداد کم کرنا',
        d: 'Crossing over / کراسنگ اوور',
        ans: 'a'
    },
    {
        qusion: 'What is regeneration? / ری جنریشن کیا ہے؟',
        a: 'Formation of gametes / گیمیٹس کی تشکیل',
        b: 'Regrowth of lost or damaged body parts / جسم کے ضائع یا خراب حصوں کا دوبارہ بننا',
        c: 'Breakdown of food / غذا کا ٹوٹنا',
        d: 'Fusion of cells / خلیات کا ملاپ',
        ans: 'b'
    },
    {
        qusion: 'A mass of cells formed due to uncontrolled cell division is called: / خلیات کی بے قابو تقسیم سے بننے والے مجموعے کو کیا کہتے ہیں؟',
        a: 'Tissue / بافت',
        b: 'Tumor / رسولی',
        c: 'Gamete / گیمیٹ',
        d: 'Zygote / زائیگوٹ',
        ans: 'b'
    },
    {
        qusion: 'What is meiosis? / میوسس کیا ہے؟',
        a: 'Cell division producing two identical cells / دو یکساں خلیات بنانے والی تقسیم',
        b: 'Cell division producing four haploid daughter cells / چار ہیپلوئڈ دختر خلیات بنانے والی تقسیم',
        c: 'Division of cytoplasm only / صرف سائٹوپلازم کی تقسیم',
        d: 'Growth of a cell / خلیے کی نشوونما',
        ans: 'b'
    },
    {
        qusion: 'How many divisions occur during meiosis? / میوسس کے دوران کتنی تقسیمیں ہوتی ہیں؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'b'
    },
    {
        qusion: 'What is synapsis? / سناپسس کیا ہے؟',
        a: 'Separation of sister chromatids / سسٹر کرومیٹڈز کی علیحدگی',
        b: 'Pairing of homologous chromosomes / ہومولوگس کروموسومز کا جوڑا بننا',
        c: 'Division of cytoplasm / سائٹوپلازم کی تقسیم',
        d: 'Formation of a cell plate / سیل پلیٹ کی تشکیل',
        ans: 'b'
    },
    {
        qusion: 'Crossing over occurs during which stage? / کراسنگ اوور کس مرحلے میں ہوتا ہے؟',
        a: 'Prophase-I / پروفیز ون',
        b: 'Metaphase-I / میٹافیز ون',
        c: 'Anaphase-II / اینافیز ٹو',
        d: 'Telophase-II / ٹیلوفیز ٹو',
        ans: 'a'
    },
    {
        qusion: 'What is the result of non-disjunction during meiosis? / میوسس کے دوران نان ڈس جنکشن کا نتیجہ کیا ہوتا ہے؟',
        a: 'Normal chromosome number in all gametes / تمام گیمیٹس میں کروموسومز کی معمول کی تعداد',
        b: 'Gametes with more or fewer chromosomes than normal / معمول سے زیادہ یا کم کروموسومز والے گیمیٹس',
        c: 'Formation of a cell wall / خلوی دیوار کی تشکیل',
        d: 'No genetic variation / جینیاتی تبدیلی کا نہ ہونا',
        ans: 'b'
    }
];
const chapter5Questions = [
    {
        qusion: 'What is a tissue? / بافت کیا ہے؟',
        a: 'A group of similar cells working together / ملتے جلتے خلیات کا گروہ جو مل کر کام کرتا ہے',
        b: 'A group of organs / اعضا کا گروہ',
        c: 'A single molecule / ایک سالمہ',
        d: 'A group of organ systems / اعضائی نظاموں کا گروہ',
        ans: 'a'
    },
    {
        qusion: 'What is an organ? / عضو کیا ہے؟',
        a: 'A single cell / ایک خلیہ',
        b: 'A structure made of different tissues working together / مختلف بافتوں سے بنی ساخت جو مل کر کام کرتی ہے',
        c: 'A group of molecules / سالمات کا گروہ',
        d: 'A group of similar atoms / ملتے جلتے ایٹموں کا گروہ',
        ans: 'b'
    },
    {
        qusion: 'An organ system consists of: / اعضائی نظام کن چیزوں پر مشتمل ہوتا ہے؟',
        a: 'Different organs working together / مختلف اعضا جو مل کر کام کرتے ہیں',
        b: 'Only one cell / صرف ایک خلیہ',
        c: 'Only tissues / صرف بافتیں',
        d: 'Only molecules / صرف سالمات',
        ans: 'a'
    },
    {
        qusion: 'Which is the correct order of biological organization from simplest to most complex? / حیاتیاتی تنظیم کی سادہ سے پیچیدہ تک درست ترتیب کون سی ہے؟',
        a: 'Cell → Tissue → Organ → Organ system → Organism',
        b: 'Organ → Cell → Tissue → Organism → Organ system',
        c: 'Tissue → Cell → Organism → Organ → Organ system',
        d: 'Organism → Organ system → Organ → Tissue → Cell',
        ans: 'a'
    },
    {
        qusion: 'Which level of organization is made up of organelles? / تنظیم کی کون سی سطح عضیات سے مل کر بنتی ہے؟',
        a: 'Tissue / بافت',
        b: 'Cell / خلیہ',
        c: 'Organ / عضو',
        d: 'Organism / جاندار',
        ans: 'b'
    },
    {
        qusion: 'What are emergent properties? / ایمرجنٹ خصوصیات کیا ہیں؟',
        a: 'New functions that appear due to interactions of components / اجزا کے باہمی عمل سے پیدا ہونے والے نئے افعال',
        b: 'Properties of atoms only / صرف ایٹموں کی خصوصیات',
        c: 'Functions of a single molecule / ایک سالمے کے افعال',
        d: 'Features of non-living things only / صرف غیر جاندار چیزوں کی خصوصیات',
        ans: 'a'
    },
    {
        qusion: 'Which plant tissue protects the underlying parts of a leaf? / پودے کی کون سی بافت پتے کے اندرونی حصوں کی حفاظت کرتی ہے؟',
        a: 'Vascular tissue / واسکیولر بافت',
        b: 'Epidermal tissue / ایپی ڈرمل بافت',
        c: 'Muscle tissue / عضلاتی بافت',
        d: 'Connective tissue / کنیکٹیو بافت',
        ans: 'b'
    },
    {
        qusion: 'Which tissue enables movement in animals? / جانوروں میں حرکت کے لیے کون سی بافت کام کرتی ہے؟',
        a: 'Epithelial tissue / ایپی تھیلیل بافت',
        b: 'Muscle tissue / عضلاتی بافت',
        c: 'Epidermal tissue / ایپی ڈرمل بافت',
        d: 'Vascular tissue / واسکیولر بافت',
        ans: 'b'
    },
    {
        qusion: 'Which plant tissue transports water and nutrients? / پودوں میں پانی اور غذائی اجزا کون سی بافت منتقل کرتی ہے؟',
        a: 'Epidermal tissue / ایپی ڈرمل بافت',
        b: 'Vascular tissue / واسکیولر بافت',
        c: 'Muscle tissue / عضلاتی بافت',
        d: 'Epithelial tissue / ایپی تھیلیل بافت',
        ans: 'b'
    },
    {
        qusion: 'What are the two main organ systems in plants? / پودوں کے دو بنیادی اعضائی نظام کون سے ہیں؟',
        a: 'Digestive and respiratory systems / نظامِ ہاضمہ اور نظامِ تنفس',
        b: 'Root system and shoot system / جڑ کا نظام اور شاخی نظام',
        c: 'Nervous and muscular systems / اعصابی اور عضلاتی نظام',
        d: 'Skeletal and circulatory systems / ہڈیوں اور دورانِ خون کا نظام',
        ans: 'b'
    },
    {
        qusion: 'What is the main function of roots? / جڑوں کا بنیادی کام کیا ہے؟',
        a: 'Absorbing water and minerals from soil / مٹی سے پانی اور معدنیات جذب کرنا',
        b: 'Producing flowers only / صرف پھول پیدا کرنا',
        c: 'Exchanging gases only / صرف گیسوں کا تبادلہ',
        d: 'Making seeds only / صرف بیج بنانا',
        ans: 'a'
    },
    {
        qusion: 'Which plant organ is the primary site of photosynthesis? / پودے کا کون سا عضو ضیائی تالیف کا بنیادی مقام ہے؟',
        a: 'Root / جڑ',
        b: 'Stem / تنا',
        c: 'Leaf / پتا',
        d: 'Flower / پھول',
        ans: 'c'
    },
    {
        qusion: 'Which plant organ is responsible for sexual reproduction? / پودے کا کون سا عضو جنسی تولید کا ذمہ دار ہے؟',
        a: 'Root / جڑ',
        b: 'Flower / پھول',
        c: 'Stem / تنا',
        d: 'Leaf / پتا',
        ans: 'b'
    },
    {
        qusion: 'Which tissue is present between the upper and lower epidermis of a leaf? / پتے کی اوپری اور نچلی ایپی ڈرمس کے درمیان کون سی بافت ہوتی ہے؟',
        a: 'Mesophyll tissue / میسوفل بافت',
        b: 'Muscle tissue / عضلاتی بافت',
        c: 'Connective tissue / کنیکٹیو بافت',
        d: 'Nervous tissue / اعصابی بافت',
        ans: 'a'
    },
    {
        qusion: 'Which mesophyll cells are tightly packed and located below the upper epidermis? / کون سے میسوفل خلیات اوپری ایپی ڈرمس کے نیچے قریب قریب موجود ہوتے ہیں؟',
        a: 'Spongy mesophyll / اسپنجی میسوفل',
        b: 'Palisade mesophyll / پیلیسیڈ میسوفل',
        c: 'Guard cells / گارڈ سیلز',
        d: 'Root cells / جڑ کے خلیات',
        ans: 'b'
    },
    {
        qusion: 'Which mesophyll tissue contains air spaces between loosely arranged cells? / کس میسوفل بافت کے ڈھیلے ترتیب والے خلیات کے درمیان ہوا کی جگہیں ہوتی ہیں؟',
        a: 'Palisade mesophyll / پیلیسیڈ میسوفل',
        b: 'Spongy mesophyll / اسپنجی میسوفل',
        c: 'Epidermal tissue / ایپی ڈرمل بافت',
        d: 'Xylem / زائلم',
        ans: 'b'
    },
    {
        qusion: 'Which tissue transports water and minerals in plants? / پودوں میں پانی اور معدنیات کون سی بافت منتقل کرتی ہے؟',
        a: 'Phloem / فلوئم',
        b: 'Xylem / زائلم',
        c: 'Mesophyll / میسوفل',
        d: 'Epidermis / ایپی ڈرمس',
        ans: 'b'
    },
    {
        qusion: 'Which tissue transports the products of photosynthesis? / ضیائی تالیف سے بننے والی غذا کون سی بافت منتقل کرتی ہے؟',
        a: 'Xylem / زائلم',
        b: 'Phloem / فلوئم',
        c: 'Epidermis / ایپی ڈرمس',
        d: 'Palisade mesophyll / پیلیسیڈ میسوفل',
        ans: 'b'
    },
    {
        qusion: 'Which organ pumps blood throughout the human body? / انسانی جسم میں خون کو پورے جسم میں کون سا عضو پمپ کرتا ہے؟',
        a: 'Lungs / پھیپھڑے',
        b: 'Heart / دل',
        c: 'Liver / جگر',
        d: 'Kidneys / گردے',
        ans: 'b'
    },
    {
        qusion: 'Which organs are responsible for filtering waste products from blood and producing urine? / خون سے فاضل مادے چھاننے اور پیشاب بنانے کے ذمہ دار کون سے اعضا ہیں؟',
        a: 'Lungs / پھیپھڑے',
        b: 'Kidneys / گردے',
        c: 'Stomach / معدہ',
        d: 'Intestines / آنتیں',
        ans: 'b'
    },
    {
        qusion: 'Which tissue in the stomach secretes mucus and gastric juice? / معدے کی کون سی بافت بلغم اور معدے کا رس خارج کرتی ہے؟',
        a: 'Epithelial tissue / ایپی تھیلیل بافت',
        b: 'Muscle tissue / عضلاتی بافت',
        c: 'Nervous tissue / اعصابی بافت',
        d: 'Bone tissue / ہڈیوں کی بافت',
        ans: 'a'
    },
    {
        qusion: 'Which organ system is responsible for the exchange of oxygen and carbon dioxide? / آکسیجن اور کاربن ڈائی آکسائیڈ کے تبادلے کا ذمہ دار کون سا اعضائی نظام ہے؟',
        a: 'Digestive system / نظامِ ہاضمہ',
        b: 'Respiratory system / نظامِ تنفس',
        c: 'Skeletal system / نظامِ ہڈی',
        d: 'Muscular system / عضلاتی نظام',
        ans: 'b'
    },
    {
        qusion: 'What is homeostasis? / ہومیو سٹیسس کیا ہے؟',
        a: 'Maintaining a stable internal environment / جسم کے اندرونی ماحول کو مستحکم رکھنا',
        b: 'Increasing body size / جسم کا سائز بڑھانا',
        c: 'Producing new cells only / صرف نئے خلیات بنانا',
        d: 'Breaking down food / غذا کو توڑنا',
        ans: 'a'
    },
    {
        qusion: 'What happens when body temperature rises above normal? / جب جسم کا درجہ حرارت معمول سے بڑھ جائے تو کیا ہوتا ہے؟',
        a: 'Muscles begin shivering / عضلات کانپنا شروع کرتے ہیں',
        b: 'Sweat glands secrete sweat / پسینے کے غدود پسینہ خارج کرتے ہیں',
        c: 'Kidneys stop working / گردے کام کرنا بند کر دیتے ہیں',
        d: 'Blood stops flowing / خون بہنا بند ہو جاتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which hormone lowers blood glucose level? / خون میں گلوکوز کی مقدار کم کرنے والا ہارمون کون سا ہے؟',
        a: 'Glucagon / گلوکاگون',
        b: 'Insulin / انسولین',
        c: 'Adrenaline / ایڈرینالین',
        d: 'Thyroxine / تھائروکسین',
        ans: 'b'
    }
];
const chapter6Questions = [
    {
        qusion: 'What are biomolecules? / حیاتی سالمات کیا ہیں؟',
        a: 'Molecules produced by organisms / جانداروں کے بنائے ہوئے سالمات',
        b: 'Only water molecules / صرف پانی کے سالمات',
        c: 'Only minerals / صرف معدنیات',
        d: 'Non-living objects / غیر جاندار اشیا',
        ans: 'a'
    },
    {
        qusion: 'Which are the four major types of biomolecules? / حیاتی سالمات کی چار بڑی اقسام کون سی ہیں؟',
        a: 'Water, salts, vitamins, minerals / پانی، نمکیات، وٹامنز، معدنیات',
        b: 'Carbohydrates, proteins, lipids, nucleic acids / کاربوہائیڈریٹس، پروٹینز، لپڈز، نیوکلیک ایسڈز',
        c: 'Oxygen, hydrogen, nitrogen, carbon / آکسیجن، ہائیڈروجن، نائٹروجن، کاربن',
        d: 'Glucose, starch, water, salts / گلوکوز، نشاستہ، پانی، نمکیات',
        ans: 'b'
    },
    {
        qusion: 'Which biomolecule acts as the primary source of energy? / کون سا حیاتی سالمہ توانائی کا بنیادی ذریعہ ہے؟',
        a: 'Proteins / پروٹینز',
        b: 'Lipids / لپڈز',
        c: 'Carbohydrates / کاربوہائیڈریٹس',
        d: 'Nucleic acids / نیوکلیک ایسڈز',
        ans: 'c'
    },
    {
        qusion: 'What is the ratio of hydrogen to oxygen in carbohydrates? / کاربوہائیڈریٹس میں ہائیڈروجن اور آکسیجن کا تناسب کیا ہے؟',
        a: '1:1',
        b: '2:1',
        c: '1:2',
        d: '3:1',
        ans: 'b'
    },
    {
        qusion: 'How many sugar molecules make up a monosaccharide? / ایک مونو سیکرائیڈ کتنے شوگر مالیکیولز پر مشتمل ہوتا ہے؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Many / بہت سے',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a pentose sugar? / درج ذیل میں سے پینٹوز شوگر کون سی ہے؟',
        a: 'Glucose / گلوکوز',
        b: 'Fructose / فرکٹوز',
        c: 'Ribose / رائبوز',
        d: 'Galactose / گیلیکٹوز',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a hexose sugar? / درج ذیل میں سے ہیکسوز شوگر کون سی ہے؟',
        a: 'Ribose / رائبوز',
        b: 'Deoxyribose / ڈی آکسی رائبوز',
        c: 'Glucose / گلوکوز',
        d: 'None of these / ان میں سے کوئی نہیں',
        ans: 'c'
    },
    {
        qusion: 'How many monosaccharide units form a disaccharide? / ایک ڈائی سیکرائیڈ کتنی مونو سیکرائیڈ اکائیوں سے بنتا ہے؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Hundreds / سینکڑوں',
        ans: 'b'
    },
    {
        qusion: 'Sucrose is made up of which two sugars? / سکروز کن دو شکروں سے بنتا ہے؟',
        a: 'Glucose and fructose / گلوکوز اور فرکٹوز',
        b: 'Two glucose molecules / گلوکوز کے دو مالیکیولز',
        c: 'Glucose and galactose / گلوکوز اور گیلیکٹوز',
        d: 'Ribose and glucose / رائبوز اور گلوکوز',
        ans: 'a'
    },
    {
        qusion: 'Maltose is made up of which sugars? / مالٹوز کن شکروں سے بنتا ہے؟',
        a: 'Glucose and fructose / گلوکوز اور فرکٹوز',
        b: 'Two glucose molecules / گلوکوز کے دو مالیکیولز',
        c: 'Glucose and galactose / گلوکوز اور گیلیکٹوز',
        d: 'Ribose and deoxyribose / رائبوز اور ڈی آکسی رائبوز',
        ans: 'b'
    },
    {
        qusion: 'Which carbohydrate is stored in plants? / پودوں میں کون سا کاربوہائیڈریٹ ذخیرہ ہوتا ہے؟',
        a: 'Glycogen / گلائیکوجن',
        b: 'Chitin / کائٹن',
        c: 'Starch / نشاستہ',
        d: 'Cellulose / سیلولوز',
        ans: 'c'
    },
    {
        qusion: 'Where is glycogen mainly stored in animals? / جانوروں میں گلائیکوجن زیادہ تر کہاں ذخیرہ ہوتا ہے؟',
        a: 'Skin and bones / جلد اور ہڈیاں',
        b: 'Liver and muscles / جگر اور پٹھے',
        c: 'Lungs and heart / پھیپھڑے اور دل',
        d: 'Brain and kidneys / دماغ اور گردے',
        ans: 'b'
    },
    {
        qusion: 'Cellulose is found in which part of plants? / پودوں کے کس حصے میں سیلولوز پایا جاتا ہے؟',
        a: 'Cell wall / خلیاتی دیوار',
        b: 'Nucleus / مرکزہ',
        c: 'Cytoplasm / سائٹوپلازم',
        d: 'Mitochondria / مائٹوکانڈریا',
        ans: 'a'
    },
    {
        qusion: 'Chitin is found in the cell wall of which organisms? / کائٹن کن جانداروں کی خلیاتی دیوار میں پایا جاتا ہے؟',
        a: 'Plants / پودے',
        b: 'Fungi / فنجائی',
        c: 'Humans / انسان',
        d: 'Birds / پرندے',
        ans: 'b'
    },
    {
        qusion: 'What are proteins made up of? / پروٹینز کن چیزوں سے بنتے ہیں؟',
        a: 'Fatty acids / فیٹی ایسڈز',
        b: 'Nucleotides / نیوکلیوٹائڈز',
        c: 'Amino acids / امینو ایسڈز',
        d: 'Simple sugars / سادہ شکر',
        ans: 'c'
    },
    {
        qusion: 'How many types of amino acids participate in making most proteins? / زیادہ تر پروٹینز بنانے میں کتنی اقسام کے امینو ایسڈز حصہ لیتے ہیں؟',
        a: '10',
        b: '15',
        c: '20',
        d: '30',
        ans: 'c'
    },
    {
        qusion: 'Which part of an amino acid determines its unique properties? / امینو ایسڈ کا کون سا حصہ اس کی منفرد خصوصیات متعین کرتا ہے؟',
        a: 'Amino group / امینو گروپ',
        b: 'Carboxyl group / کاربوکسل گروپ',
        c: 'R group / آر گروپ',
        d: 'Hydrogen group / ہائیڈروجن گروپ',
        ans: 'c'
    },
    {
        qusion: 'Which protein transports oxygen in blood? / خون میں آکسیجن کون سا پروٹین منتقل کرتا ہے؟',
        a: 'Insulin / انسولین',
        b: 'Haemoglobin / ہیموگلوبن',
        c: 'Keratin / کیراٹین',
        d: 'Collagen / کولیجن',
        ans: 'b'
    },
    {
        qusion: 'Which protein helps in blood clotting? / خون جمانے میں کون سا پروٹین مدد کرتا ہے؟',
        a: 'Fibrin / فائبرن',
        b: 'Actin / ایکٹن',
        c: 'Myosin / مائیوسن',
        d: 'Insulin / انسولین',
        ans: 'a'
    },
    {
        qusion: 'Lipids are insoluble in which substance? / لپڈز کس مادے میں حل نہیں ہوتے؟',
        a: 'Alcohol / الکحل',
        b: 'Ether / ایتھر',
        c: 'Benzene / بینزین',
        d: 'Water / پانی',
        ans: 'd'
    },
    {
        qusion: 'Lipids are mainly composed of which components? / لپڈز بنیادی طور پر کن اجزا سے بنتے ہیں؟',
        a: 'Amino acids and glucose / امینو ایسڈز اور گلوکوز',
        b: 'Glycerol and fatty acids / گلیسرول اور فیٹی ایسڈز',
        c: 'Sugar and phosphate / شکر اور فاسفیٹ',
        d: 'Nitrogen and oxygen / نائٹروجن اور آکسیجن',
        ans: 'b'
    },
    {
        qusion: 'Which fatty acids contain one or more double bonds? / کن فیٹی ایسڈز میں ایک یا زیادہ ڈبل بانڈز ہوتے ہیں؟',
        a: 'Saturated fatty acids / سیر شدہ فیٹی ایسڈز',
        b: 'Unsaturated fatty acids / غیر سیر شدہ فیٹی ایسڈز',
        c: 'Essential amino acids / ضروری امینو ایسڈز',
        d: 'Nucleic acids / نیوکلیک ایسڈز',
        ans: 'b'
    },
    {
        qusion: 'What are the three components of a nucleotide? / نیوکلیوٹائڈ کے تین اجزا کون سے ہیں؟',
        a: 'Sugar, phosphate group, nitrogenous base / شکر، فاسفیٹ گروپ، نائٹروجنیس بیس',
        b: 'Amino acid, sugar, protein / امینو ایسڈ، شکر، پروٹین',
        c: 'Fatty acid, glycerol, sugar / فیٹی ایسڈ، گلیسرول، شکر',
        d: 'Glucose, oxygen, hydrogen / گلوکوز، آکسیجن، ہائیڈروجن',
        ans: 'a'
    },
    {
        qusion: 'Which nitrogenous base is found in RNA but not in DNA? / کون سا نائٹروجنیس بیس RNA میں ہوتا ہے لیکن DNA میں نہیں؟',
        a: 'Adenine / ایڈینین',
        b: 'Thymine / تھائمین',
        c: 'Uracil / یوراسل',
        d: 'Guanine / گوانین',
        ans: 'c'
    },
    {
        qusion: 'What is the copying of DNA information into mRNA called? / DNA کی معلومات کو mRNA میں نقل کرنے کا عمل کیا کہلاتا ہے؟',
        a: 'Translation / ٹرانسلیشن',
        b: 'Transcription / ٹرانسکرپشن',
        c: 'Replication / ریپلیکیشن',
        d: 'Respiration / تنفس',
        ans: 'b'
    }
];
const chapter7Questions = [
    {
        qusion: 'What is metabolism? / میٹابولزم کیا ہے؟',
        a: 'All chemical reactions in an organism / جاندار میں ہونے والے تمام کیمیائی تعاملات',
        b: 'Only digestion / صرف ہاضمہ',
        c: 'Only respiration / صرف تنفس',
        d: 'Only movement / صرف حرکت',
        ans: 'a'
    },
    {
        qusion: 'How many main types of metabolism are there? / میٹابولزم کی کتنی بنیادی اقسام ہیں؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'b'
    },
    {
        qusion: 'What is catabolism? / کیٹابولزم کیا ہے؟',
        a: 'Building complex molecules / پیچیدہ سالمات بنانا',
        b: 'Breaking complex molecules into simpler ones / پیچیدہ سالمات کو سادہ سالمات میں توڑنا',
        c: 'Producing sunlight / سورج کی روشنی پیدا کرنا',
        d: 'Making water / پانی بنانا',
        ans: 'b'
    },
    {
        qusion: 'Which process is an example of catabolism? / کون سا عمل کیٹابولزم کی مثال ہے؟',
        a: 'Photosynthesis / ضیائی تالیف',
        b: 'Protein synthesis / پروٹین کی تیاری',
        c: 'Cellular respiration / خلوی تنفس',
        d: 'Growth / نشوونما',
        ans: 'c'
    },
    {
        qusion: 'What is anabolism? / اینابولزم کیا ہے؟',
        a: 'Breaking large molecules / بڑے سالمات کو توڑنا',
        b: 'Building complex molecules from simpler ones / سادہ سالمات سے پیچیدہ سالمات بنانا',
        c: 'Releasing energy only / صرف توانائی خارج کرنا',
        d: 'Destroying cells / خلیات کو ختم کرنا',
        ans: 'b'
    },
    {
        qusion: 'Which process is an example of anabolism? / کون سا عمل اینابولزم کی مثال ہے؟',
        a: 'Lipolysis / چربی کا ٹوٹنا',
        b: 'Cellular respiration / خلوی تنفس',
        c: 'Photosynthesis / ضیائی تالیف',
        d: 'Digestion / ہاضمہ',
        ans: 'c'
    },
    {
        qusion: 'What are enzymes? / خامرے کیا ہیں؟',
        a: 'Biological catalysts / حیاتیاتی عمل انگیز',
        b: 'Stored fats / ذخیرہ شدہ چکنائیاں',
        c: 'Genetic materials / جینیاتی مادے',
        d: 'Simple sugars / سادہ شکر',
        ans: 'a'
    },
    {
        qusion: 'What is the main chemical nature of enzymes? / خامروں کی بنیادی کیمیائی نوعیت کیا ہے؟',
        a: 'Carbohydrates / کاربوہائیڈریٹس',
        b: 'Proteins / پروٹینز',
        c: 'Lipids / لپڈز',
        d: 'Minerals / معدنیات',
        ans: 'b'
    },
    {
        qusion: 'Are enzymes consumed during the reactions they catalyse? / کیا خامرے ان تعاملات کے دوران استعمال ہو کر ختم ہو جاتے ہیں؟',
        a: 'Yes, completely / ہاں، مکمل طور پر',
        b: 'No / نہیں',
        c: 'Only sometimes / صرف کبھی کبھار',
        d: 'They become sugars / وہ شکر بن جاتے ہیں',
        ans: 'b'
    },
    {
        qusion: 'What is the specific region of an enzyme where substrate binds called? / خامرے کا وہ مخصوص حصہ جہاں سبسٹریٹ جڑتا ہے کیا کہلاتا ہے؟',
        a: 'Nucleus / مرکزہ',
        b: 'Active site / ایکٹو سائٹ',
        c: 'Cell wall / خلیاتی دیوار',
        d: 'R group / آر گروپ',
        ans: 'b'
    },
    {
        qusion: 'Which model was proposed by Emil Fischer in 1894? / ایمل فشر نے 1894 میں کون سا ماڈل پیش کیا؟',
        a: 'Induced fit model / انڈیوسڈ فٹ ماڈل',
        b: 'Lock and key model / لاک اینڈ کی ماڈل',
        c: 'Fluid mosaic model / فلوئڈ موزیک ماڈل',
        d: 'Double helix model / ڈبل ہیلکس ماڈل',
        ans: 'b'
    },
    {
        qusion: 'Who proposed the induced fit model? / انڈیوسڈ فٹ ماڈل کس نے پیش کیا؟',
        a: 'Emil Fischer / ایمل فشر',
        b: 'Daniel Koshland / ڈینیئل کوشلینڈ',
        c: 'James Watson / جیمز واٹسن',
        d: 'Francis Crick / فرانسس کرک',
        ans: 'b'
    },
    {
        qusion: 'In which year was the induced fit model proposed? / انڈیوسڈ فٹ ماڈل کس سال پیش کیا گیا؟',
        a: '1894',
        b: '1900',
        c: '1953',
        d: '1958',
        ans: 'd'
    },
    {
        qusion: 'What happens when a substrate binds to an enzyme in the induced fit model? / انڈیوسڈ فٹ ماڈل میں سبسٹریٹ کے جڑنے سے کیا ہوتا ہے؟',
        a: 'The active site changes shape / ایکٹو سائٹ کی شکل تبدیل ہوتی ہے',
        b: 'The enzyme disappears / خامرہ غائب ہو جاتا ہے',
        c: 'The substrate becomes DNA / سبسٹریٹ DNA بن جاتا ہے',
        d: 'The enzyme is destroyed / خامرہ تباہ ہو جاتا ہے',
        ans: 'a'
    },
    {
        qusion: 'Which enzyme breaks down starch into simple sugars? / کون سا خامرہ نشاستے کو سادہ شکروں میں توڑتا ہے؟',
        a: 'Amylase / امائلیز',
        b: 'Protease / پروٹیز',
        c: 'Lipase / لائپیز',
        d: 'Pepsin / پیپسن',
        ans: 'a'
    },
    {
        qusion: 'What are intracellular enzymes? / انٹرا سیلولر خامرے کیا ہیں؟',
        a: 'Enzymes that work outside cells / خلیات سے باہر کام کرنے والے خامرے',
        b: 'Enzymes that work inside cells / خلیات کے اندر کام کرنے والے خامرے',
        c: 'Enzymes found only in plants / صرف پودوں میں پائے جانے والے خامرے',
        d: 'Enzymes found only in animals / صرف جانوروں میں پائے جانے والے خامرے',
        ans: 'b'
    },
    {
        qusion: 'What are extracellular enzymes? / ایکسٹرا سیلولر خامرے کیا ہیں؟',
        a: 'Enzymes that work inside cells / خلیات کے اندر کام کرنے والے خامرے',
        b: 'Enzymes secreted outside cells / خلیات سے باہر خارج ہونے والے خامرے',
        c: 'Enzymes found in the nucleus / مرکزے میں پائے جانے والے خامرے',
        d: 'Enzymes that store energy / توانائی ذخیرہ کرنے والے خامرے',
        ans: 'b'
    },
    {
        qusion: 'What are cofactors? / کوفیکٹرز کیا ہوتے ہیں؟',
        a: 'Additional non-protein molecules required by some enzymes / کچھ خامروں کے لیے ضروری اضافی غیر پروٹینی سالمات',
        b: 'Types of carbohydrates / کاربوہائیڈریٹس کی اقسام',
        c: 'Products of digestion / ہاضمے کی پیداوار',
        d: 'Parts of DNA / DNA کے حصے',
        ans: 'a'
    },
    {
        qusion: 'Which cofactors bind tightly to enzymes? / کون سے کوفیکٹرز خامروں کے ساتھ مضبوطی سے جڑتے ہیں؟',
        a: 'Coenzymes / کواینزائمز',
        b: 'Prosthetic groups / پراس تھیٹک گروپس',
        c: 'Substrates / سبسٹریٹس',
        d: 'Products / مصنوعات',
        ans: 'b'
    },
    {
        qusion: 'Which cofactors bind loosely to enzymes? / کون سے کوفیکٹرز خامروں کے ساتھ ڈھیلے طور پر جڑتے ہیں؟',
        a: 'Prosthetic groups / پراس تھیٹک گروپس',
        b: 'Coenzymes / کواینزائمز',
        c: 'Inhibitors / انہیبیٹرز',
        d: 'Substrates / سبسٹریٹس',
        ans: 'b'
    },
    {
        qusion: 'What is the optimum temperature for most human enzymes? / زیادہ تر انسانی خامروں کے لیے بہترین درجہ حرارت کیا ہے؟',
        a: '20°C',
        b: '25°C',
        c: '37°C',
        d: '50°C',
        ans: 'c'
    },
    {
        qusion: 'What is denaturation of an enzyme? / خامرے کی ڈی نیچریشن کیا ہے؟',
        a: 'Increase in its size / اس کے سائز میں اضافہ',
        b: 'Loss of its globular structure / اس کی گلوبیولر ساخت کا ختم ہونا',
        c: 'Formation of glucose / گلوکوز بننا',
        d: 'Increase in substrate / سبسٹریٹ میں اضافہ',
        ans: 'b'
    },
    {
        qusion: 'What is the optimum pH of pepsin? / پیپسن کا بہترین pH کیا ہے؟',
        a: '1.5 to 2.0',
        b: '5 to 6',
        c: '7 to 8',
        d: '9 to 10',
        ans: 'a'
    },
    {
        qusion: 'What happens when all active sites of enzymes are occupied? / جب خامروں کی تمام ایکٹو سائٹس مصروف ہو جائیں تو کیا ہوتا ہے؟',
        a: 'Reaction rate keeps increasing / تعامل کی رفتار بڑھتی رہتی ہے',
        b: 'Saturation occurs / سیچوریشن ہو جاتی ہے',
        c: 'Enzymes turn into substrates / خامرے سبسٹریٹ بن جاتے ہیں',
        d: 'The pH becomes zero / pH صفر ہو جاتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What happens in competitive inhibition? / کمپیٹیٹو انہیبیشن میں کیا ہوتا ہے؟',
        a: 'Inhibitor competes with substrate for the active site / انہیبیٹر ایکٹو سائٹ کے لیے سبسٹریٹ سے مقابلہ کرتا ہے',
        b: 'Inhibitor changes the temperature / انہیبیٹر درجہ حرارت بدلتا ہے',
        c: 'Substrate changes into enzyme / سبسٹریٹ خامرہ بن جاتا ہے',
        d: 'Enzyme produces more active sites / خامرہ مزید ایکٹو سائٹس بناتا ہے',
        ans: 'a'
    }
];
const chapter8Questions = [
    {
        qusion: 'What is Bioenergetics? / بائیو انرجیٹکس کیا ہے؟',
        a: 'Study of energy transformations in living organisms / جانداروں میں توانائی کی تبدیلیوں کا مطالعہ',
        b: 'Study of cells / خلیات کا مطالعہ',
        c: 'Study of tissues / بافتوں کا مطالعہ',
        d: 'Study of diseases / بیماریوں کا مطالعہ',
        ans: 'a'
    },
    {
        qusion: 'What happens during oxidation? / آکسیڈیشن کے دوران کیا ہوتا ہے؟',
        a: 'A molecule gains electrons / سالمہ الیکٹران حاصل کرتا ہے',
        b: 'A molecule loses electrons / سالمہ الیکٹران کھو دیتا ہے',
        c: 'A molecule gains water / سالمہ پانی حاصل کرتا ہے',
        d: 'A molecule loses protons only / سالمہ صرف پروٹون کھوتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What happens during reduction? / ریڈکشن کے دوران کیا ہوتا ہے؟',
        a: 'A molecule loses electrons / سالمہ الیکٹران کھو دیتا ہے',
        b: 'A molecule gains electrons / سالمہ الیکٹران حاصل کرتا ہے',
        c: 'A molecule loses water / سالمہ پانی کھو دیتا ہے',
        d: 'A molecule releases oxygen / سالمہ آکسیجن خارج کرتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What is the chief energy currency of cells? / خلیات کی بنیادی توانائی کرنسی کیا ہے؟',
        a: 'DNA',
        b: 'RNA',
        c: 'ATP',
        d: 'NADPH',
        ans: 'c'
    },
    {
        qusion: 'What does ATP stand for? / ATP کا مکمل نام کیا ہے؟',
        a: 'Adenosine Triphosphate / ایڈینوسین ٹرائی فاسفیٹ',
        b: 'Adenine Transport Protein / ایڈینین ٹرانسپورٹ پروٹین',
        c: 'Active Transfer Phosphate / ایکٹو ٹرانسفر فاسفیٹ',
        d: 'Adenosine Diphosphate / ایڈینوسین ڈائی فاسفیٹ',
        ans: 'a'
    },
    {
        qusion: 'How many phosphate groups are present in ATP? / ATP میں کتنے فاسفیٹ گروپس ہوتے ہیں؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'c'
    },
    {
        qusion: 'Which components are present in ATP? / ATP کے اجزا کون سے ہیں؟',
        a: 'Adenine, ribose and three phosphate groups / ایڈینین، رائبوز اور تین فاسفیٹ گروپس',
        b: 'Glucose and two phosphates / گلوکوز اور دو فاسفیٹس',
        c: 'Amino acids and phosphate / امینو ایسڈز اور فاسفیٹ',
        d: 'Fatty acids and glycerol / فیٹی ایسڈز اور گلیسرول',
        ans: 'a'
    },
    {
        qusion: 'How much energy is released by breaking one phosphate bond of ATP? / ATP کا ایک فاسفیٹ بانڈ ٹوٹنے سے کتنی توانائی خارج ہوتی ہے؟',
        a: '2.5 kcal/mole',
        b: '7.3 kcal/mole',
        c: '10 kcal/mole',
        d: '36 kcal/mole',
        ans: 'b'
    },
    {
        qusion: 'What is the full form of ADP? / ADP کا مکمل نام کیا ہے؟',
        a: 'Adenosine Diphosphate / ایڈینوسین ڈائی فاسفیٹ',
        b: 'Adenosine Triphosphate / ایڈینوسین ٹرائی فاسفیٹ',
        c: 'Adenine Diphosphate / ایڈینین ڈائی فاسفیٹ',
        d: 'Active Diphosphate / ایکٹو ڈائی فاسفیٹ',
        ans: 'a'
    },
    {
        qusion: 'What is photosynthesis? / ضیائی تالیف کیا ہے؟',
        a: 'Breaking glucose into energy / گلوکوز کو توانائی میں توڑنا',
        b: 'Formation of glucose from carbon dioxide and water using light / روشنی کی مدد سے کاربن ڈائی آکسائیڈ اور پانی سے گلوکوز بنانا',
        c: 'Absorption of minerals / معدنیات کا جذب ہونا',
        d: 'Loss of water from plants / پودوں سے پانی کا ضیاع',
        ans: 'b'
    },
    {
        qusion: 'Which substances are raw materials for photosynthesis? / ضیائی تالیف کے خام مواد کون سے ہیں؟',
        a: 'Oxygen and glucose / آکسیجن اور گلوکوز',
        b: 'Carbon dioxide and water / کاربن ڈائی آکسائیڈ اور پانی',
        c: 'Nitrogen and oxygen / نائٹروجن اور آکسیجن',
        d: 'Protein and minerals / پروٹین اور معدنیات',
        ans: 'b'
    },
    {
        qusion: 'Where do light reactions of photosynthesis occur? / ضیائی تالیف کے روشنی والے تعاملات کہاں ہوتے ہیں؟',
        a: 'Stroma / اسٹروما',
        b: 'Cytoplasm / سائٹوپلازم',
        c: 'Thylakoid membranes / تھائلاکوئڈ جھلیاں',
        d: 'Nucleus / مرکزہ',
        ans: 'c'
    },
    {
        qusion: 'Where do dark reactions occur? / ضیائی تالیف کے تاریک تعاملات کہاں ہوتے ہیں؟',
        a: 'Thylakoids / تھائلاکوئڈز',
        b: 'Stroma of chloroplasts / کلوروپلاسٹ کا اسٹروما',
        c: 'Cytoplasm / سائٹوپلازم',
        d: 'Mitochondria / مائٹوکانڈریا',
        ans: 'b'
    },
    {
        qusion: 'Which pigment is the main pigment for photosynthesis? / ضیائی تالیف کا بنیادی رنگ دار مادہ کون سا ہے؟',
        a: 'Chlorophyll-a / کلوروفل اے',
        b: 'Chlorophyll-b / کلوروفل بی',
        c: 'Carotenoids / کیروٹینائڈز',
        d: 'Xanthophyll / زینتھوفل',
        ans: 'a'
    },
    {
        qusion: 'Which colours of light are absorbed by chlorophyll-a? / کلوروفل اے روشنی کے کون سے رنگ جذب کرتا ہے؟',
        a: 'Green and yellow / سبز اور پیلا',
        b: 'Blue and red / نیلا اور سرخ',
        c: 'Green and red / سبز اور سرخ',
        d: 'Yellow and orange / پیلا اور نارنجی',
        ans: 'b'
    },
    {
        qusion: 'Which gas is released during photosynthesis? / ضیائی تالیف کے دوران کون سی گیس خارج ہوتی ہے؟',
        a: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        b: 'Nitrogen / نائٹروجن',
        c: 'Oxygen / آکسیجن',
        d: 'Hydrogen / ہائیڈروجن',
        ans: 'c'
    },
    {
        qusion: 'Who discovered the details of dark reactions? / تاریک تعاملات کی تفصیلات کس نے دریافت کیں؟',
        a: 'Fritz Lipmann / فرٹز لپمین',
        b: 'Melvin Calvin / میلون کیلون',
        c: 'Hans Krebs / ہانس کریبس',
        d: 'Emil Fischer / ایمل فشر',
        ans: 'b'
    },
    {
        qusion: 'What is cellular respiration? / خلوی تنفس کیا ہے؟',
        a: 'Formation of glucose / گلوکوز کی تیاری',
        b: 'Oxidation of food inside cells / خلیات کے اندر خوراک کی آکسیڈیشن',
        c: 'Absorption of sunlight / سورج کی روشنی کا جذب ہونا',
        d: 'Transport of water / پانی کی ترسیل',
        ans: 'b'
    },
    {
        qusion: 'What is aerobic respiration? / ایروبک تنفس کیا ہے؟',
        a: 'Respiration without oxygen / آکسیجن کے بغیر تنفس',
        b: 'Respiration in the presence of oxygen / آکسیجن کی موجودگی میں تنفس',
        c: 'Respiration in plants only / صرف پودوں میں تنفس',
        d: 'Respiration without glucose / گلوکوز کے بغیر تنفس',
        ans: 'b'
    },
    {
        qusion: 'What is anaerobic respiration? / این ایروبک تنفس کیا ہے؟',
        a: 'Respiration in the presence of oxygen / آکسیجن کی موجودگی میں تنفس',
        b: 'Respiration in the absence of oxygen / آکسیجن کی عدم موجودگی میں تنفس',
        c: 'Complete oxidation of glucose / گلوکوز کی مکمل آکسیڈیشن',
        d: 'Photosynthesis / ضیائی تالیف',
        ans: 'b'
    },
    {
        qusion: 'What are the products of alcoholic fermentation? / الکحلک فرمنٹیشن کی پیداوار کیا ہیں؟',
        a: 'Lactic acid and water / لیکٹک ایسڈ اور پانی',
        b: 'Alcohol and carbon dioxide / الکحل اور کاربن ڈائی آکسائیڈ',
        c: 'Oxygen and glucose / آکسیجن اور گلوکوز',
        d: 'Water and oxygen / پانی اور آکسیجن',
        ans: 'b'
    },
    {
        qusion: 'Which substance is produced during lactic acid fermentation in muscles? / پٹھوں میں لیکٹک ایسڈ فرمنٹیشن کے دوران کون سا مادہ بنتا ہے؟',
        a: 'Ethyl alcohol / ایتھائل الکحل',
        b: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        c: 'Lactic acid / لیکٹک ایسڈ',
        d: 'Oxygen / آکسیجن',
        ans: 'c'
    },
    {
        qusion: 'Where does glycolysis occur? / گلائیکولائسز کہاں ہوتا ہے؟',
        a: 'Nucleus / مرکزہ',
        b: 'Cytoplasm / سائٹوپلازم',
        c: 'Mitochondrial matrix / مائٹوکانڈریا میٹرکس',
        d: 'Chloroplast / کلوروپلاسٹ',
        ans: 'b'
    },
    {
        qusion: 'What are the products of glycolysis from one glucose molecule? / ایک گلوکوز مالیکیول سے گلائیکولائسز کے نتیجے میں کیا بنتا ہے؟',
        a: 'Two pyruvic acid, two ATP and two NADH / دو پائرووک ایسڈ، دو ATP اور دو NADH',
        b: 'One pyruvic acid and one ATP / ایک پائرووک ایسڈ اور ایک ATP',
        c: 'Two glucose molecules / گلوکوز کے دو مالیکیول',
        d: 'Carbon dioxide and water only / صرف کاربن ڈائی آکسائیڈ اور پانی',
        ans: 'a'
    },
    {
        qusion: 'Which process produces the most ATP during aerobic respiration? / ایروبک تنفس کے دوران سب سے زیادہ ATP کس عمل سے بنتا ہے؟',
        a: 'Glycolysis / گلائیکولائسز',
        b: 'Krebs cycle / کریبس سائیکل',
        c: 'Electron transport chain / الیکٹران ٹرانسپورٹ چین',
        d: 'Fermentation / فرمنٹیشن',
        ans: 'c'
    },
    {
        qusion: 'How many net ATP molecules are produced during anaerobic respiration from one glucose molecule? / ایک گلوکوز مالیکیول سے این ایروبک تنفس میں خالص کتنے ATP بنتے ہیں؟',
        a: '2',
        b: '4',
        c: '12',
        d: '36',
        ans: 'a'
    }
];
const chapter9Questions = [
    {
        qusion: 'What is nutrition? / غذائیت کیا ہے؟',
        a: 'Process of obtaining or preparing food for growth and energy / نشوونما اور توانائی کے لیے خوراک حاصل یا تیار کرنے کا عمل',
        b: 'Process of reproduction / افزائش نسل کا عمل',
        c: 'Process of movement / حرکت کا عمل',
        d: 'Process of excretion only / صرف اخراج کا عمل',
        ans: 'a'
    },
    {
        qusion: 'What are nutrients? / غذائی اجزا کیا ہیں؟',
        a: 'Substances required for energy, growth and repair / توانائی، نشوونما اور مرمت کے لیے درکار مادے',
        b: 'Only waste materials / صرف فاضل مادے',
        c: 'Only gases / صرف گیسیں',
        d: 'Only hormones / صرف ہارمونز',
        ans: 'a'
    },
    {
        qusion: 'What are macronutrients? / میکرونیوٹرینٹس کیا ہیں؟',
        a: 'Minerals required in large quantities / زیادہ مقدار میں درکار معدنیات',
        b: 'Minerals required in very small quantities / بہت کم مقدار میں درکار معدنیات',
        c: 'Only vitamins / صرف وٹامنز',
        d: 'Only water / صرف پانی',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a macronutrient? / درج ذیل میں سے میکرونیوٹرینٹ کون سا ہے؟',
        a: 'Iron / آئرن',
        b: 'Zinc / زنک',
        c: 'Potassium / پوٹاشیم',
        d: 'Boron / بوران',
        ans: 'c'
    },
    {
        qusion: 'Which element is required for the formation of chlorophyll? / کلوروفل کی تشکیل کے لیے کون سا عنصر ضروری ہے؟',
        a: 'Phosphorus / فاسفورس',
        b: 'Calcium / کیلشیم',
        c: 'Magnesium / میگنیشیم',
        d: 'Sulphur / سلفر',
        ans: 'c'
    },
    {
        qusion: 'Nitrogen is an important component of which substances? / نائٹروجن کن مادوں کا اہم جزو ہے؟',
        a: 'Proteins, enzymes and nucleic acids / پروٹینز، خامرے اور نیوکلیک ایسڈز',
        b: 'Only fats / صرف چکنائیاں',
        c: 'Only water / صرف پانی',
        d: 'Cellulose only / صرف سیلولوز',
        ans: 'a'
    },
    {
        qusion: 'What is the main function of root hairs? / جڑ کے بالوں کا بنیادی کام کیا ہے؟',
        a: 'Storage of food / خوراک ذخیرہ کرنا',
        b: 'Increasing surface area for absorption / جذب کے لیے سطح کا رقبہ بڑھانا',
        c: 'Photosynthesis / ضیائی تالیف',
        d: 'Production of flowers / پھول پیدا کرنا',
        ans: 'b'
    },
    {
        qusion: 'How do root hairs absorb mineral salts? / جڑ کے بال معدنی نمکیات کیسے جذب کرتے ہیں؟',
        a: 'Osmosis / اوسموسس',
        b: 'Active transport / ایکٹو ٹرانسپورٹ',
        c: 'Transpiration / ٹرانسپائریشن',
        d: 'Filtration / فلٹریشن',
        ans: 'b'
    },
    {
        qusion: 'How does water move from soil into root hairs? / پانی مٹی سے جڑ کے بالوں میں کیسے داخل ہوتا ہے؟',
        a: 'Active transport / ایکٹو ٹرانسپورٹ',
        b: 'Osmosis / اوسموسس',
        c: 'Photosynthesis / ضیائی تالیف',
        d: 'Translocation / ٹرانس لوکیشن',
        ans: 'b'
    },
    {
        qusion: 'Which tissue transports water and mineral salts in plants? / پودوں میں پانی اور معدنی نمکیات کون سا ٹشو منتقل کرتا ہے؟',
        a: 'Phloem / فلوئم',
        b: 'Xylem / زائلم',
        c: 'Epidermis / ایپی ڈرمس',
        d: 'Cortex / کارٹیکس',
        ans: 'b'
    },
    {
        qusion: 'Which tissue transports food in plants? / پودوں میں خوراک کون سا ٹشو منتقل کرتا ہے؟',
        a: 'Xylem / زائلم',
        b: 'Phloem / فلوئم',
        c: 'Epidermis / ایپی ڈرمس',
        d: 'Endodermis / اینڈوڈرمس',
        ans: 'b'
    },
    {
        qusion: 'What is transpiration? / ٹرانسپائریشن کیا ہے؟',
        a: 'Loss of water vapours from plant surfaces / پودوں کی سطح سے آبی بخارات کا اخراج',
        b: 'Absorption of minerals / معدنیات کا جذب ہونا',
        c: 'Transport of food / خوراک کی ترسیل',
        d: 'Production of glucose / گلوکوز کی تیاری',
        ans: 'a'
    },
    {
        qusion: 'Through which structures does most transpiration occur? / زیادہ تر ٹرانسپائریشن کن ساختوں کے ذریعے ہوتی ہے؟',
        a: 'Root hairs / جڑ کے بال',
        b: 'Stomata / اسٹوماٹا',
        c: 'Xylem / زائلم',
        d: 'Phloem / فلوئم',
        ans: 'b'
    },
    {
        qusion: 'Which cells control the opening and closing of stomata? / اسٹوماٹا کے کھلنے اور بند ہونے کو کون سے خلیات کنٹرول کرتے ہیں؟',
        a: 'Epidermal cells / ایپی ڈرمل خلیات',
        b: 'Guard cells / گارڈ سیلز',
        c: 'Root hair cells / روٹ ہیئر خلیات',
        d: 'Mesophyll cells / میسوفل خلیات',
        ans: 'b'
    },
    {
        qusion: 'Which ion plays an important role in opening stomata? / اسٹوماٹا کھولنے میں کون سا آئن اہم کردار ادا کرتا ہے؟',
        a: 'Sodium (Na⁺) / سوڈیم',
        b: 'Potassium (K⁺) / پوٹاشیم',
        c: 'Calcium (Ca²⁺) / کیلشیم',
        d: 'Magnesium (Mg²⁺) / میگنیشیم',
        ans: 'b'
    },
    {
        qusion: 'Which condition increases the rate of transpiration? / کون سی حالت ٹرانسپائریشن کی رفتار بڑھاتی ہے؟',
        a: 'High humidity / زیادہ نمی',
        b: 'Low temperature / کم درجہ حرارت',
        c: 'Wind / ہوا',
        d: 'Closed stomata / بند اسٹوماٹا',
        ans: 'c'
    },
    {
        qusion: 'What is transpiration pull? / ٹرانسپائریشن پل کیا ہے؟',
        a: 'Pulling force created by water loss from leaves / پتوں سے پانی کے ضیاع سے پیدا ہونے والی کھینچنے کی قوت',
        b: 'Pushing force of roots only / صرف جڑوں کی دھکیلنے والی قوت',
        c: 'Movement of food in phloem / فلوئم میں خوراک کی حرکت',
        d: 'Absorption of sunlight / سورج کی روشنی کا جذب ہونا',
        ans: 'a'
    },
    {
        qusion: 'What is translocation in plants? / پودوں میں ٹرانس لوکیشن کیا ہے؟',
        a: 'Movement of water through xylem / زائلم کے ذریعے پانی کی حرکت',
        b: 'Transport of food from one part to another / پودے کے ایک حصے سے دوسرے حصے تک خوراک کی ترسیل',
        c: 'Loss of water from leaves / پتوں سے پانی کا ضیاع',
        d: 'Absorption of minerals / معدنیات کا جذب ہونا',
        ans: 'b'
    },
    {
        qusion: 'In which form is food mostly transported in plants? / پودوں میں خوراک زیادہ تر کس شکل میں منتقل ہوتی ہے؟',
        a: 'Glucose / گلوکوز',
        b: 'Sucrose / سکروز',
        c: 'Starch / نشاستہ',
        d: 'Maltose / مالٹوز',
        ans: 'b'
    },
    {
        qusion: 'What is the pressure flow mechanism? / پریشر فلو میکینزم کیا ہے؟',
        a: 'Movement of food from source to sink through phloem due to pressure difference / دباؤ کے فرق کی وجہ سے فلوئم میں خوراک کا سورس سے سنک کی طرف جانا',
        b: 'Movement of water through roots only / صرف جڑوں میں پانی کی حرکت',
        c: 'Movement of gases through stomata / اسٹوماٹا کے ذریعے گیسوں کی حرکت',
        d: 'Loss of water through leaves / پتوں سے پانی کا ضیاع',
        ans: 'a'
    },
    {
        qusion: 'What are lenticels? / لینٹی سیلز کیا ہیں؟',
        a: 'Special pores in bark for gaseous exchange / چھال میں گیسوں کے تبادلے کے لیے خاص سوراخ',
        b: 'Root hair extensions / جڑ کے بالوں کی توسیع',
        c: 'Food storage cells / خوراک ذخیرہ کرنے والے خلیات',
        d: 'Water conducting tissues / پانی منتقل کرنے والے ٹشوز',
        ans: 'a'
    },
    {
        qusion: 'What is guttation? / گٹیشن کیا ہے؟',
        a: 'Loss of water vapours through stomata / اسٹوماٹا سے آبی بخارات کا اخراج',
        b: 'Release of water droplets through pores at leaf tips or edges / پتوں کے کناروں یا سروں پر موجود سوراخوں سے پانی کے قطروں کا اخراج',
        c: 'Transport of food / خوراک کی ترسیل',
        d: 'Absorption of minerals / معدنیات کا جذب ہونا',
        ans: 'b'
    },
    {
        qusion: 'Which plants are adapted to extremely dry environments? / کون سے پودے انتہائی خشک ماحول میں رہنے کے لیے موافق ہوتے ہیں؟',
        a: 'Hydrophytes / ہائیڈروفائٹس',
        b: 'Mesophytes / میسوفائٹس',
        c: 'Xerophytes / زیروفائٹس',
        d: 'Halophytes / ہیلوفائٹس',
        ans: 'c'
    },
    {
        qusion: 'Which plants live in freshwater or wet soil? / کون سے پودے میٹھے پانی یا گیلی مٹی میں رہتے ہیں؟',
        a: 'Xerophytes / زیروفائٹس',
        b: 'Hydrophytes / ہائیڈروفائٹس',
        c: 'Halophytes / ہیلوفائٹس',
        d: 'Mesophytes / میسوفائٹس',
        ans: 'b'
    },
    {
        qusion: 'Which plants grow in habitats with salty water? / کون سے پودے نمکین پانی والے ماحول میں اگتے ہیں؟',
        a: 'Mesophytes / میسوفائٹس',
        b: 'Hydrophytes / ہائیڈروفائٹس',
        c: 'Xerophytes / زیروفائٹس',
        d: 'Halophytes / ہیلوفائٹس',
        ans: 'd'
    },
    {
        qusion: 'Succulent organs are commonly present in which plants? / پانی ذخیرہ کرنے والے رسیلے اعضا عام طور پر کن پودوں میں ہوتے ہیں؟',
        a: 'Xerophytes / زیروفائٹس',
        b: 'Hydrophytes / ہائیڈروفائٹس',
        c: 'Mesophytes / میسوفائٹس',
        d: 'Halophytes / ہیلوفائٹس',
        ans: 'a'
    }
];

// ====================================================================
//  QUIZ LOGIC
// ====================================================================

// ---------- 1. Read chapter from URL (?chapter=1 ... 13 or all) ----------
const params = new URLSearchParams(location.search);
const chapter = params.get('chapter') || '1';

// ---------- 2. Choose questions ----------
const chapters = {
    '1': chapter1Questions,   '2': chapter2Questions,   '3': chapter3Questions,
    '4': chapter4Questions,   '5': chapter5Questions,   '6': chapter6Questions,
    '7': chapter7Questions,   '8': chapter8Questions,   '9': chapter9Questions,
    '10': chapter10Questions, '11': chapter11Questions, '12': chapter12Questions,
    '13': chapter13Questions
};

// Fisher-Yates shuffle (fair, and does not change the original array)
function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Options like "None of these" must stay last, so those questions keep their order
const KEEP_ORDER = /(none|all) of (these|the above)/i;

// Shuffle the A-D options and fix the answer letter to match
function shuffleOptions(q) {
    const letters = ['a', 'b', 'c', 'd'];
    const opts = letters.map((l) => ({ text: q[l], correct: l === q.ans }));
    const ordered = opts.some((o) => KEEP_ORDER.test(o.text)) ? opts : shuffle(opts);
    const result = { qusion: q.qusion };
    ordered.forEach((o, i) => {
        result[letters[i]] = o.text;
        if (o.correct) result.ans = letters[i];
    });
    return result;
}

function buildQuestions() {
    if (chapter === 'all') {
        const every = Object.values(chapters).flat();
        return shuffle(every).map(shuffleOptions);
    }
    const list = chapters[chapter];
    return list ? list.map(shuffleOptions) : null;
}

let questions = buildQuestions();

// ---------- 3. Page elements ----------
const quiz = document.getElementById('quiz');
const answers = document.querySelectorAll('.answer');
const question = document.getElementById('question');
const submit = document.getElementById('submit');
const feedback = document.getElementById('feedback');

const optionLabels = {
    a: document.getElementById('a_text'),
    b: document.getElementById('b_text'),
    c: document.getElementById('c_text'),
    d: document.getElementById('d_text')
};

const questionCount = document.getElementById('question-count');
const liveScore = document.getElementById('live-score');
const timerText = document.getElementById('timer');
const timeBar = document.getElementById('time-bar');

const resultOverlay = document.getElementById('result');
const retryBtn = document.getElementById('retry');

// ---------- 4. Sounds (put the mp3 files in a "sounds" folder) ----------
const tickSound = new Audio('sounds/tick.mp3');
const timeUpSound = new Audio('sounds/time-up.mp3');
const correctSound = new Audio('sounds/correct-answer-quiz.mp3');
const wrongSound = new Audio('sounds/wrong-answer-soft.mp3');

tickSound.volume = 0.4;
timeUpSound.volume = 0.6;
correctSound.volume = 0.5;
wrongSound.volume = 0.5;

let soundEnabled = true;
const soundToggle = document.getElementById('sound-toggle');

soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.innerHTML = soundEnabled
        ? '<span class="material-symbols-outlined">volume_up</span>'
        : '<span class="material-symbols-outlined">volume_off</span>';
    soundToggle.setAttribute('aria-pressed', String(!soundEnabled));
});

function play(sound) {
    if (!soundEnabled) return;
    sound.currentTime = 0;
    sound.play().catch(() => { });
}

function stopTick() {
    tickSound.pause();
    tickSound.currentTime = 0;
}

// ---------- 5. Quiz variables ----------
const TIME_LIMIT = 15;          // seconds per question
const AUTO_NEXT_DELAY = 2000;   // ms to show the answer after time is up

let currentQuiz = 0;
let score = 0;
let answerSubmitted = false;
let timer = null;
let autoNextTimeout = null;
let timeLeft = TIME_LIMIT;

// ---------- 6. Show English and Urdu on separate lines ----------
// Data is written as "English / اردو". Split at the " / " that comes
// before the Urdu part so Urdu reads right-to-left on its own line.
const URDU = /[\u0600-\u06FF]/;

function splitBilingual(text) {
    let from = 0;
    while (true) {
        const at = text.indexOf(' / ', from);
        if (at === -1) return [text];
        const left = text.slice(0, at);
        const right = text.slice(at + 3);
        if (!URDU.test(left) && URDU.test(right)) return [left, right];
        from = at + 3;
    }
}

function setBilingual(el, text) {
    el.textContent = '';
    const [english, urdu] = splitBilingual(text);
    const en = document.createElement('span');
    en.className = 'en';
    en.textContent = english;
    el.appendChild(en);
    if (urdu) {
        const ur = document.createElement('span');
        ur.className = 'ur';
        ur.lang = 'ur';
        ur.dir = 'rtl';
        ur.textContent = urdu;
        el.appendChild(ur);
    }
}

// ---------- 7. Timer ----------
function setBar(percent, animateSeconds) {
    timeBar.style.transition = animateSeconds ? `width ${animateSeconds}s linear` : 'none';
    timeBar.style.width = percent + '%';
}

function freezeBar() {
    const current = getComputedStyle(timeBar).width;
    timeBar.style.transition = 'none';
    timeBar.style.width = current;
}

function startTimer() {
    clearInterval(timer);
    stopTick();

    const endTime = Date.now() + TIME_LIMIT * 1000;
    timeLeft = TIME_LIMIT;
    timerText.textContent = timeLeft + 's';
    timeBar.classList.remove('low');

    // refill the bar instantly, then drain it over 15 seconds
    setBar(100, 0);
    void timeBar.offsetWidth;
    setBar(0, TIME_LIMIT);

    timer = setInterval(() => {
        const now = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        if (now === timeLeft) return;
        timeLeft = now;
        timerText.textContent = timeLeft + 's';

        if (timeLeft <= 5) timeBar.classList.add('low');
        if (timeLeft <= 5 && timeLeft > 0) play(tickSound);
        if (timeLeft <= 0) timeUp();
    }, 200);
}

function stopTimer() {
    clearInterval(timer);
    stopTick();
    freezeBar();
}

function timeUp() {
    stopTimer();
    play(timeUpSound);

    answers.forEach((ans) => { ans.disabled = true; });
    optionLabels[questions[currentQuiz].ans].classList.add('correct');

    feedback.className = 'feedback wrong';
    feedback.innerText = "Time is up! The correct answer is highlighted in green.";

    answerSubmitted = true;
    submit.innerText = isLastQuestion() ? 'See Result' : 'Next Question →';

    // move on automatically, or sooner if the student presses the button
    autoNextTimeout = setTimeout(nextQuestion, AUTO_NEXT_DELAY);
}

// ---------- 8. Load question ----------
function isLastQuestion() {
    return currentQuiz === questions.length - 1;
}

function loadQuiz() {
    clearTimeout(autoNextTimeout);
    const data = questions[currentQuiz];

    setBilingual(question, data.qusion);
    ['a', 'b', 'c', 'd'].forEach((l) => setBilingual(optionLabels[l], data[l]));

    answers.forEach((ans) => {
        ans.checked = false;
        ans.disabled = false;
    });
    Object.values(optionLabels).forEach((label) => label.classList.remove('correct', 'wrong'));

    feedback.className = 'feedback';
    feedback.innerText = '';

    submit.innerText = 'Submit';
    answerSubmitted = false;

    questionCount.textContent = `Question ${currentQuiz + 1} of ${questions.length}`;
    liveScore.textContent = `Score: ${score}`;

    startTimer();
}

// ---------- 9. Check answer ----------
function getSelected() {
    const selected = document.querySelector('input[name="answer"]:checked');
    return selected ? selected.id : null;
}

function checkAnswer() {
    const selectedAnswer = getSelected();

    if (!selectedAnswer) {
        feedback.className = 'feedback wrong';
        feedback.innerText = 'Please select an answer first.';
        return;
    }

    const correctAnswer = questions[currentQuiz].ans;
    stopTimer();

    answers.forEach((ans) => { ans.disabled = true; });
    optionLabels[correctAnswer].classList.add('correct');

    if (selectedAnswer === correctAnswer) {
        score++;
        play(correctSound);
        feedback.className = 'feedback correct';
        feedback.innerText = 'Correct! Well done.';
    } else {
        optionLabels[selectedAnswer].classList.add('wrong');
        play(wrongSound);
        feedback.className = 'feedback wrong';
        feedback.innerText = 'Incorrect! The correct answer is highlighted in green.';
    }

    liveScore.textContent = `Score: ${score}`;
    answerSubmitted = true;
    submit.innerText = isLastQuestion() ? 'See Result' : 'Next Question →';
}

// ---------- 10. Next question / result ----------
function nextQuestion() {
    clearTimeout(autoNextTimeout);
    currentQuiz++;

    if (currentQuiz < questions.length) {
        loadQuiz();
    } else {
        showResult();
    }
}

function showResult() {
    stopTimer();
    const total = questions.length;
    const percent = Math.round((score / total) * 100);

    document.getElementById('result-ring').style.setProperty('--percent', percent);
    document.getElementById('result-percent').textContent = percent + '%';
    document.getElementById('r-correct').textContent = score;
    document.getElementById('r-wrong').textContent = total - score;
    document.getElementById('r-total').textContent = total;

    let message = 'Keep practising. Review this chapter and try again.';
    if (percent >= 80) message = 'Excellent work! You know this chapter well.';
    else if (percent >= 50) message = 'Good effort! A little more practice and you will get there.';
    document.getElementById('result-message').textContent = message;

    resultOverlay.hidden = false;
    retryBtn.focus();
}

// ---------- 11. Retry ----------
function restartQuiz() {
    resultOverlay.hidden = true;
    questions = buildQuestions();   // re-shuffle questions and options
    currentQuiz = 0;
    score = 0;
    loadQuiz();
}

// ---------- 12. Buttons ----------
submit.addEventListener('click', () => {
    if (!answerSubmitted) checkAnswer();
    else nextQuestion();
});

retryBtn.addEventListener('click', restartQuiz);

// ---------- 13. Start quiz ----------
if (!questions) {
    quiz.innerHTML = `
        <div class="quiz-error">
            <h2>Chapter not found</h2>
            <p>Please pick a chapter from the list.</p>
            <a class="btn" href="math chapters.html">Choose a chapter</a>
        </div>`;
} else {
    loadQuiz();
}