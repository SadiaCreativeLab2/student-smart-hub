import { auth, db } from "./firebase/firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Wait until Firebase confirms the logged-in student.
const authReady = new Promise((resolve) => {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.replace("login.html");
            resolve(null);
        } else {
            resolve(user);
        }
    });
});

const chapter1Questions = [
    {
        qusion: 'Which of the following is a state of matter? / درج ذیل میں سے کون سی مادے کی حالت ہے؟',
        a: 'Solid / ٹھوس',
        b: 'Energy / توانائی',
        c: 'Force / قوت',
        d: 'Motion / حرکت',
        ans: 'a'
    },
    {
        qusion: 'How many commonly known states of matter are discussed in basic science? / بنیادی سائنس میں مادے کی کتنی عام حالتیں بیان کی جاتی ہیں؟',
        a: 'Two / دو',
        b: 'Three / تین',
        c: 'Four / چار',
        d: 'Five / پانچ',
        ans: 'c'
    },
    {
        qusion: 'Which state of matter has a definite shape and volume? / مادے کی کون سی حالت کی شکل اور حجم مقرر ہوتے ہیں؟',
        a: 'Gas / گیس',
        b: 'Liquid / مائع',
        c: 'Plasma / پلازما',
        d: 'Solid / ٹھوس',
        ans: 'd'
    },
    {
        qusion: 'Which state of matter has a definite volume but no definite shape? / مادے کی کس حالت کا حجم مقرر لیکن شکل غیر مقرر ہوتی ہے؟',
        a: 'Solid / ٹھوس',
        b: 'Liquid / مائع',
        c: 'Gas / گیس',
        d: 'Plasma / پلازما',
        ans: 'b'
    },
    {
        qusion: 'In which state of matter are particles far apart? / مادے کی کس حالت میں ذرات ایک دوسرے سے بہت دور ہوتے ہیں؟',
        a: 'Solid / ٹھوس',
        b: 'Liquid / مائع',
        c: 'Gas / گیس',
        d: 'Crystal / قلمی ٹھوس',
        ans: 'c'
    },
    {
        qusion: 'What is the ability of a substance to flow called? / کسی مادے کی بہنے کی صلاحیت کو کیا کہتے ہیں؟',
        a: 'Density / کثافت',
        b: 'Fluidity / سیالیت',
        c: 'Pressure / دباؤ',
        d: 'Hardness / سختی',
        ans: 'b'
    },
    {
        qusion: 'Which state of matter has particles arranged in a regular pattern? / مادے کی کس حالت میں ذرات باقاعدہ ترتیب میں ہوتے ہیں؟',
        a: 'Gas / گیس',
        b: 'Liquid / مائع',
        c: 'Crystalline solid / قلمی ٹھوس',
        d: 'Plasma / پلازما',
        ans: 'c'
    },
    {
        qusion: 'Which state of matter consists of charged particles? / مادے کی کس حالت میں بار دار ذرات موجود ہوتے ہیں؟',
        a: 'Solid / ٹھوس',
        b: 'Liquid / مائع',
        c: 'Gas / گیس',
        d: 'Plasma / پلازما',
        ans: 'd'
    },
    {
        qusion: 'Which of the following is an example of plasma? / درج ذیل میں سے پلازما کی مثال کون سی ہے؟',
        a: 'Ice / برف',
        b: 'Sun / سورج',
        c: 'Water / پانی',
        d: 'Wood / لکڑی',
        ans: 'b'
    },
    {
        qusion: 'What is a supercritical fluid? / فوق بحرانی سیال کیا ہوتا ہے؟',
        a: 'A type of solid / ٹھوس کی ایک قسم',
        b: 'A special state of fluid / سیال کی ایک خاص حالت',
        c: 'A type of metal / دھات کی ایک قسم',
        d: 'A type of crystal / قلمی مادے کی ایک قسم',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a pure substance? / درج ذیل میں سے کون سا خالص مادہ ہے؟',
        a: 'Air / ہوا',
        b: 'Soil / مٹی',
        c: 'Element / عنصر',
        d: 'Milk / دودھ',
        ans: 'c'
    },
    {
        qusion: 'A substance made up of two or more elements chemically combined is called: / دو یا دو سے زیادہ عناصر کے کیمیائی ملاپ سے بننے والے مادے کو کیا کہتے ہیں؟',
        a: 'Mixture / آمیزہ',
        b: 'Compound / مرکب',
        c: 'Solution / محلول',
        d: 'Metal / دھات',
        ans: 'b'
    },
    {
        qusion: 'A mixture having uniform composition throughout is called: / ایسا آمیزہ جس کی ترکیب ہر جگہ یکساں ہو، کیا کہلاتا ہے؟',
        a: 'Heterogeneous mixture / غیر متجانس آمیزہ',
        b: 'Homogeneous mixture / متجانس آمیزہ',
        c: 'Element / عنصر',
        d: 'Compound / مرکب',
        ans: 'b'
    },
    {
        qusion: 'The concentration of a solution tells us about: / محلول کا ارتکاز ہمیں کس چیز کے بارے میں بتاتا ہے؟',
        a: 'Amount of solute / حل پذیر مادے کی مقدار',
        b: 'Colour of solution / محلول کا رنگ',
        c: 'Shape of container / برتن کی شکل',
        d: 'Weight of container / برتن کا وزن',
        ans: 'a'
    },
    {
        qusion: 'The phenomenon in which an element exists in two or more different structural forms is called: / وہ مظہر جس میں ایک عنصر دو یا دو سے زیادہ مختلف ساختی شکلوں میں پایا جائے، کیا کہلاتا ہے؟',
        a: 'Diffusion / انتشار',
        b: 'Allotropy / تعددِ شکلی',
        c: 'Evaporation / تبخیر',
        d: 'Condensation / تکثیف',
        ans: 'b'
    }
];

const chapter2Questions = [
    {
        qusion: 'Who first proposed the idea that matter is made up of tiny indivisible particles? / سب سے پہلے کس نے یہ خیال پیش کیا کہ مادہ انتہائی چھوٹے ناقابلِ تقسیم ذرات سے بنا ہے؟',
        a: 'John Dalton / جان ڈالٹن',
        b: 'Democritus / ڈیموکریٹس',
        c: 'J.J. Thomson / جے جے تھامسن',
        d: 'Niels Bohr / نیلز بوہر',
        ans: 'b'
    },
    {
        qusion: 'Who presented the first scientific atomic theory? / سب سے پہلے سائنسی نظریہ ایٹم کس نے پیش کیا؟',
        a: 'John Dalton / جان ڈالٹن',
        b: 'Rutherford / ردرفورڈ',
        c: 'Goldstein / گولڈسٹین',
        d: 'Chadwick / چیڈوک',
        ans: 'a'
    },
    {
        qusion: 'Who discovered the electron? / الیکٹران کس نے دریافت کیا؟',
        a: 'E. Goldstein / ای گولڈسٹین',
        b: 'James Chadwick / جیمز چیڈوک',
        c: 'J.J. Thomson / جے جے تھامسن',
        d: 'Niels Bohr / نیلز بوہر',
        ans: 'c'
    },
    {
        qusion: 'Cathode rays consist of: / کیتھوڈ شعاعیں کس چیز پر مشتمل ہوتی ہیں؟',
        a: 'Protons / پروٹان',
        b: 'Neutrons / نیوٹران',
        c: 'Electrons / الیکٹران',
        d: 'Atoms / ایٹم',
        ans: 'c'
    },
    {
        qusion: 'Who discovered the proton? / پروٹان کس نے دریافت کیا؟',
        a: 'Goldstein / گولڈسٹین',
        b: 'Thomson / تھامسن',
        c: 'Bohr / بوہر',
        d: 'Dalton / ڈالٹن',
        ans: 'a'
    },
    {
        qusion: 'Canal rays are also known as: / کینال شعاعوں کو کس دوسرے نام سے بھی جانا جاتا ہے؟',
        a: 'Cathode rays / کیتھوڈ شعاعیں',
        b: 'Anode rays / اینوڈ شعاعیں',
        c: 'X-rays / ایکس شعاعیں',
        d: 'Gamma rays / گاما شعاعیں',
        ans: 'b'
    },
    {
        qusion: 'Who discovered the neutron? / نیوٹران کس نے دریافت کیا؟',
        a: 'Rutherford / ردرفورڈ',
        b: 'Thomson / تھامسن',
        c: 'James Chadwick / جیمز چیڈوک',
        d: 'Goldstein / گولڈسٹین',
        ans: 'c'
    },
    {
        qusion: 'Who discovered the nucleus of an atom? / ایٹم کا مرکزہ کس نے دریافت کیا؟',
        a: 'John Dalton / جان ڈالٹن',
        b: 'Lord Rutherford / لارڈ ردرفورڈ',
        c: 'Niels Bohr / نیلز بوہر',
        d: 'J.J. Thomson / جے جے تھامسن',
        ans: 'b'
    },
    {
        qusion: 'Who presented the Bohr atomic model? / بوہر کا ایٹمی ماڈل کس نے پیش کیا؟',
        a: 'Niels Bohr / نیلز بوہر',
        b: 'Rutherford / ردرفورڈ',
        c: 'Dalton / ڈالٹن',
        d: 'Chadwick / چیڈوک',
        ans: 'a'
    },
    {
        qusion: 'Which subatomic particle has a negative charge? / کون سا ذیلی ایٹمی ذرہ منفی چارج رکھتا ہے؟',
        a: 'Proton / پروٹان',
        b: 'Neutron / نیوٹران',
        c: 'Electron / الیکٹران',
        d: 'Nucleus / مرکزہ',
        ans: 'c'
    },
    {
        qusion: 'Which subatomic particle has a positive charge? / کون سا ذیلی ایٹمی ذرہ مثبت چارج رکھتا ہے؟',
        a: 'Electron / الیکٹران',
        b: 'Proton / پروٹان',
        c: 'Neutron / نیوٹران',
        d: 'Photon / فوٹان',
        ans: 'b'
    },
    {
        qusion: 'Which subatomic particle has no charge? / کون سا ذیلی ایٹمی ذرہ کوئی چارج نہیں رکھتا؟',
        a: 'Electron / الیکٹران',
        b: 'Proton / پروٹان',
        c: 'Neutron / نیوٹران',
        d: 'Ion / آئن',
        ans: 'c'
    },
    {
        qusion: 'The nucleus of an atom contains: / ایٹم کا مرکزہ کن ذرات پر مشتمل ہوتا ہے؟',
        a: 'Electrons only / صرف الیکٹران',
        b: 'Protons and neutrons / پروٹان اور نیوٹران',
        c: 'Electrons and protons / الیکٹران اور پروٹان',
        d: 'Neutrons only / صرف نیوٹران',
        ans: 'b'
    },
    {
        qusion: 'The atomic number of an element is equal to the number of: / کسی عنصر کا ایٹمی نمبر کس کی تعداد کے برابر ہوتا ہے؟',
        a: 'Neutrons / نیوٹران',
        b: 'Protons / پروٹان',
        c: 'Protons and neutrons / پروٹان اور نیوٹران',
        d: 'Shells / شیلز',
        ans: 'b'
    },
    {
        qusion: 'The mass number of an atom is the sum of: / کسی ایٹم کا کمیتی عدد کس کا مجموعہ ہوتا ہے؟',
        a: 'Protons and electrons / پروٹان اور الیکٹران',
        b: 'Electrons and neutrons / الیکٹران اور نیوٹران',
        c: 'Protons and neutrons / پروٹان اور نیوٹران',
        d: 'Electrons only / صرف الیکٹران',
        ans: 'c'
    },
    {
        qusion: 'The number of neutrons in an atom is calculated by: / کسی ایٹم میں نیوٹران کی تعداد معلوم کرنے کا فارمولا ہے:',
        a: 'N = A + Z',
        b: 'N = A − Z',
        c: 'N = Z − A',
        d: 'N = A × Z',
        ans: 'b'
    },
    {
        qusion: 'Atoms of the same element having the same atomic number but different mass numbers are called: / ایک ہی عنصر کے ایسے ایٹم جن کے ایٹمی نمبر برابر لیکن کمیتی اعداد مختلف ہوں، کیا کہلاتے ہیں؟',
        a: 'Isobars / آئسوبارز',
        b: 'Isotopes / آئسوٹوپس',
        c: 'Ions / آئنز',
        d: 'Molecules / سالمات',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is an isotope of hydrogen? / درج ذیل میں سے کون ہائیڈروجن کا آئسوٹوپ ہے؟',
        a: 'Deuterium / ڈیوٹیریم',
        b: 'Helium / ہیلیم',
        c: 'Oxygen / آکسیجن',
        d: 'Nitrogen / نائٹروجن',
        ans: 'a'
    },
    {
        qusion: 'Radioactive isotopes have: / ریڈیو ایکٹو آئسوٹوپس کی کیا خصوصیت ہوتی ہے؟',
        a: 'Stable nuclei / مستحکم مرکزے',
        b: 'Unstable nuclei / غیر مستحکم مرکزے',
        c: 'No protons / کوئی پروٹان نہیں',
        d: 'No electrons / کوئی الیکٹران نہیں',
        ans: 'b'
    },
    {
        qusion: 'Which isotope is commonly used in radiocarbon dating? / ریڈیو کاربن ڈیٹنگ میں عام طور پر کون سا آئسوٹوپ استعمال ہوتا ہے؟',
        a: 'Carbon-12 / کاربن 12',
        b: 'Carbon-13 / کاربن 13',
        c: 'Carbon-14 / کاربن 14',
        d: 'Oxygen-16 / آکسیجن 16',
        ans: 'c'
    }
];
const chapter3Questions = [
    {
        qusion: 'Why do atoms form chemical bonds? / ایٹم کیمیائی بانڈ کیوں بناتے ہیں؟',
        a: 'To become less stable / کم مستحکم ہونے کے لیے',
        b: 'To achieve stability / استحکام حاصل کرنے کے لیے',
        c: 'To increase their size / اپنا سائز بڑھانے کے لیے',
        d: 'To lose their nucleus / اپنا نیوکلیئس ختم کرنے کے لیے',
        ans: 'b'
    },
    {
        qusion: 'Which rule explains the stable electronic arrangement of noble gases? / نوبل گیسوں کی مستحکم الیکٹرانی ترتیب کو کون سا اصول بیان کرتا ہے؟',
        a: 'Octet Rule / آکٹٹ رول',
        b: 'Law of Motion / قانون حرکت',
        c: 'Mass Rule / کمیت کا اصول',
        d: 'Boyle’s Law / بوائل کا قانون',
        ans: 'a'
    },
    {
        qusion: 'How many electrons are present in the outermost shell of a stable octet? / مستحکم آکٹٹ میں بیرونی خول میں کتنے الیکٹران ہوتے ہیں؟',
        a: '2',
        b: '4',
        c: '6',
        d: '8',
        ans: 'd'
    },
    {
        qusion: 'Which rule describes stability with two electrons in the outermost shell? / بیرونی خول میں دو الیکٹرانوں کے ذریعے استحکام کو کون سا اصول بیان کرتا ہے؟',
        a: 'Octet Rule / آکٹٹ رول',
        b: 'Duplet Rule / ڈوپلٹ رول',
        c: 'Metallic Rule / میٹیلک رول',
        d: 'Ionic Rule / آئنک رول',
        ans: 'b'
    },
    {
        qusion: 'Which type of bond is formed by the transfer of electrons? / الیکٹرانوں کی منتقلی سے کون سا بانڈ بنتا ہے؟',
        a: 'Covalent Bond / کوویلنٹ بانڈ',
        b: 'Metallic Bond / میٹیلک بانڈ',
        c: 'Ionic Bond / آئنک بانڈ',
        d: 'Hydrogen Bond / ہائیڈروجن بانڈ',
        ans: 'c'
    },
    {
        qusion: 'Which particles attract each other in an ionic bond? / آئنک بانڈ میں کون سے ذرات ایک دوسرے کو اپنی طرف کھینچتے ہیں؟',
        a: 'Oppositely charged ions / مخالف چارج والے آئن',
        b: 'Two neutral atoms / دو غیر چارج شدہ ایٹم',
        c: 'Two neutrons / دو نیوٹرون',
        d: 'Two nuclei only / صرف دو نیوکلیائی',
        ans: 'a'
    },
    {
        qusion: 'What happens to a sodium atom when it forms a sodium ion? / سوڈیم ایٹم سوڈیم آئن بناتے وقت کیا کرتا ہے؟',
        a: 'Gains one electron / ایک الیکٹران حاصل کرتا ہے',
        b: 'Loses one electron / ایک الیکٹران کھو دیتا ہے',
        c: 'Gains two electrons / دو الیکٹران حاصل کرتا ہے',
        d: 'Loses two electrons / دو الیکٹران کھو دیتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What is the charge on a sodium ion (Na⁺)? / سوڈیم آئن (Na⁺) پر کتنا چارج ہوتا ہے؟',
        a: '−1',
        b: '+2',
        c: '+1',
        d: '−2',
        ans: 'c'
    },
    {
        qusion: 'Which compound is formed when sodium reacts with chlorine? / سوڈیم اور کلورین کے تعامل سے کون سا مرکب بنتا ہے؟',
        a: 'NaCl',
        b: 'H₂O',
        c: 'CO₂',
        d: 'NH₃',
        ans: 'a'
    },
    {
        qusion: 'How many electrons does a calcium atom lose to form Ca²⁺? / کیلشیم ایٹم Ca²⁺ بنانے کے لیے کتنے الیکٹران کھوتا ہے؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'b'
    },
    {
        qusion: 'What is formed when atoms share electrons? / جب ایٹم الیکٹران آپس میں شیئر کرتے ہیں تو کیا بنتا ہے؟',
        a: 'Ionic bond / آئنک بانڈ',
        b: 'Metallic bond / میٹیلک بانڈ',
        c: 'Covalent bond / کوویلنٹ بانڈ',
        d: 'Nuclear bond / نیوکلیئر بانڈ',
        ans: 'c'
    },
    {
        qusion: 'Which type of atoms generally form covalent bonds? / عام طور پر کس قسم کے ایٹم کوویلنٹ بانڈ بناتے ہیں؟',
        a: 'Non-metal atoms / غیر دھاتی ایٹم',
        b: 'Metal atoms only / صرف دھاتی ایٹم',
        c: 'Noble gas atoms only / صرف نوبل گیسوں کے ایٹم',
        d: 'Metal ions only / صرف دھاتی آئن',
        ans: 'a'
    },
    {
        qusion: 'How many pairs of electrons are shared in a double covalent bond? / ڈبل کوویلنٹ بانڈ میں الیکٹرانوں کے کتنے جوڑے شیئر ہوتے ہیں؟',
        a: 'One pair / ایک جوڑا',
        b: 'Two pairs / دو جوڑے',
        c: 'Three pairs / تین جوڑے',
        d: 'Four pairs / چار جوڑے',
        ans: 'b'
    },
    {
        qusion: 'Which molecule contains a triple covalent bond? / کس مالیکیول میں ٹرپل کوویلنٹ بانڈ پایا جاتا ہے؟',
        a: 'H₂',
        b: 'O₂',
        c: 'N₂',
        d: 'H₂O',
        ans: 'c'
    },
    {
        qusion: 'Which molecule is an example of a polar covalent molecule? / کون سا مالیکیول پولر کوویلنٹ مالیکیول کی مثال ہے؟',
        a: 'HCl',
        b: 'N₂',
        c: 'O₂',
        d: 'H₂',
        ans: 'a'
    },
    {
        qusion: 'What mainly causes polarity in a covalent bond? / کوویلنٹ بانڈ میں پولیریٹی کی بنیادی وجہ کیا ہے؟',
        a: 'Equal sharing of electrons / الیکٹرانوں کی برابر شراکت',
        b: 'Unequal sharing of electrons / الیکٹرانوں کی غیر مساوی شراکت',
        c: 'Transfer of protons / پروٹونوں کی منتقلی',
        d: 'Loss of neutrons / نیوٹرون کا ضائع ہونا',
        ans: 'b'
    },
    {
        qusion: 'In a coordinate covalent bond, who provides the shared pair of electrons? / کوآرڈینیٹ کوویلنٹ بانڈ میں مشترکہ الیکٹرانوں کا جوڑا کون فراہم کرتا ہے؟',
        a: 'Both atoms provide one electron each / دونوں ایٹم ایک ایک الیکٹران دیتے ہیں',
        b: 'The acceptor provides both electrons / ایکسیپٹر دونوں الیکٹران دیتا ہے',
        c: 'The donor provides both electrons / ڈونر دونوں الیکٹران فراہم کرتا ہے',
        d: 'No atom provides electrons / کوئی ایٹم الیکٹران فراہم نہیں کرتا',
        ans: 'c'
    },
    {
        qusion: 'What is the role of an acceptor in a coordinate covalent bond? / کوآرڈینیٹ کوویلنٹ بانڈ میں ایکسیپٹر کا کیا کردار ہوتا ہے؟',
        a: 'It accepts an electron pair / یہ الیکٹرانوں کا جوڑا قبول کرتا ہے',
        b: 'It donates two protons / یہ دو پروٹون دیتا ہے',
        c: 'It loses its nucleus / یہ اپنا نیوکلیئس کھو دیتا ہے',
        d: 'It accepts neutrons / یہ نیوٹرون قبول کرتا ہے',
        ans: 'a'
    },
    {
        qusion: 'Which ion is formed when water combines with a hydrogen ion (H⁺)? / پانی کے ہائیڈروجن آئن (H⁺) کے ساتھ ملنے سے کون سا آئن بنتا ہے؟',
        a: 'Hydroxide ion (OH⁻) / ہائیڈرو آکسائیڈ آئن',
        b: 'Hydronium ion (H₃O⁺) / ہائیڈرونیم آئن',
        c: 'Chloride ion (Cl⁻) / کلورائیڈ آئن',
        d: 'Sodium ion (Na⁺) / سوڈیم آئن',
        ans: 'b'
    },
    {
        qusion: 'What holds metal atoms together in a metallic bond? / میٹیلک بانڈ میں دھاتی ایٹموں کو آپس میں کون سی قوت جوڑے رکھتی ہے؟',
        a: 'Attraction between positive metal ions and delocalized electrons / مثبت دھاتی آئنوں اور آزادانہ حرکت کرنے والے الیکٹرانوں کے درمیان کشش',
        b: 'Attraction between neutrons / نیوٹرونوں کے درمیان کشش',
        c: 'Sharing of protons / پروٹونوں کی شراکت',
        d: 'Hydrogen bonding / ہائیڈروجن بانڈنگ',
        ans: 'a'
    },
    {
        qusion: 'Why can metals conduct electricity? / دھاتیں بجلی کیوں گزار سکتی ہیں؟',
        a: 'Because their protons move freely / کیونکہ ان کے پروٹون آزادانہ حرکت کرتے ہیں',
        b: 'Because their neutrons move freely / کیونکہ ان کے نیوٹرون آزادانہ حرکت کرتے ہیں',
        c: 'Because delocalized electrons can move / کیونکہ آزادانہ حرکت کرنے والے الیکٹران حرکت کر سکتے ہیں',
        d: 'Because their nuclei move freely / کیونکہ ان کے نیوکلیائی آزادانہ حرکت کرتے ہیں',
        ans: 'c'
    },
    {
        qusion: 'Which property is generally associated with metals? / عام طور پر دھاتوں کی کون سی خاصیت ہوتی ہے؟',
        a: 'They are brittle gases / یہ بھربھری گیسیں ہوتی ہیں',
        b: 'They can be drawn into wires / ان سے تاریں بنائی جا سکتی ہیں',
        c: 'They cannot conduct electricity / یہ بجلی نہیں گزار سکتیں',
        d: 'They have no metallic bonding / ان میں میٹیلک بانڈنگ نہیں ہوتی',
        ans: 'b'
    },
    {
        qusion: 'Which type of compound generally has a high melting point? / عام طور پر کس قسم کے مرکبات کا نقطۂ پگھلاؤ زیادہ ہوتا ہے؟',
        a: 'Ionic compounds / آئنک مرکبات',
        b: 'All gases / تمام گیسیں',
        c: 'All liquids / تمام مائعات',
        d: 'Non-polar molecules only / صرف نان پولر مالیکیول',
        ans: 'a'
    },
    {
        qusion: 'What are intermolecular forces of attraction? / مالیکیولوں کے درمیان پائی جانے والی قوتِ کشش کو کیا کہتے ہیں؟',
        a: 'Forces between protons / پروٹونوں کے درمیان قوتیں',
        b: 'Forces between nuclei / نیوکلیائی کے درمیان قوتیں',
        c: 'Forces of attraction between molecules / مالیکیولوں کے درمیان قوتِ کشش',
        d: 'Forces inside the nucleus / نیوکلیئس کے اندر قوتیں',
        ans: 'c'
    },
    {
        qusion: 'Which type of intermolecular force is present between polar molecules such as HCl? / HCl جیسے پولر مالیکیولوں کے درمیان کون سی بین المالیکیولی قوت پائی جاتی ہے؟',
        a: 'Dipole-dipole attraction / ڈائی پول-ڈائی پول کشش',
        b: 'Metallic bonding / میٹیلک بانڈنگ',
        c: 'Ionic bonding / آئنک بانڈنگ',
        d: 'Nuclear attraction / نیوکلیئر کشش',
        ans: 'a'
    },
    {
        qusion: 'Hydrogen bonding is especially associated with hydrogen bonded to which elements? / ہائیڈروجن بانڈنگ خاص طور پر ہائیڈروجن کے کن عناصر کے ساتھ جڑنے سے متعلق ہے؟',
        a: 'Sodium, calcium and magnesium / سوڈیم، کیلشیم اور میگنیشیم',
        b: 'Carbon, sulfur and chlorine / کاربن، سلفر اور کلورین',
        c: 'Nitrogen, oxygen and fluorine / نائٹروجن، آکسیجن اور فلورین',
        d: 'Iron, copper and zinc / آئرن، کاپر اور زنک',
        ans: 'c'
    }
];
const chapter4Questions = [
    {
        qusion: 'What does a chemical formula represent? / کیمیائی فارمولا کیا ظاہر کرتا ہے؟',
        a: 'The elements and their atoms in a compound / مرکب میں عناصر اور ان کے ایٹموں کی تعداد',
        b: 'Only the colour of a compound / صرف مرکب کا رنگ',
        c: 'The temperature of a compound / مرکب کا درجہ حرارت',
        d: 'The physical size of atoms / ایٹموں کا جسمانی سائز',
        ans: 'a'
    },
    {
        qusion: 'Which symbols are used to represent elements in chemical formulas? / کیمیائی فارمولوں میں عناصر کو ظاہر کرنے کے لیے کون سی علامات استعمال ہوتی ہیں؟',
        a: 'Mathematical symbols / ریاضی کی علامات',
        b: 'Chemical symbols / کیمیائی علامات',
        c: 'Only numbers / صرف اعداد',
        d: 'Unit symbols / اکائیوں کی علامات',
        ans: 'b'
    },
    {
        qusion: 'What is the chemical formula of water? / پانی کا کیمیائی فارمولا کیا ہے؟',
        a: 'CO₂',
        b: 'O₂',
        c: 'H₂O',
        d: 'H₂O₂',
        ans: 'c'
    },
    {
        qusion: 'What is the empirical formula of a compound? / کسی مرکب کا ایمپیریکل فارمولا کیا ہوتا ہے؟',
        a: 'The actual number of all atoms / تمام ایٹموں کی اصل تعداد',
        b: 'The simplest whole-number ratio of atoms / ایٹموں کا سادہ ترین صحیح عددی تناسب',
        c: 'The molecular mass only / صرف مالیکیولی کمیت',
        d: 'The total number of molecules / مالیکیولوں کی کل تعداد',
        ans: 'b'
    },
    {
        qusion: 'What is the empirical formula of hydrogen peroxide (H₂O₂)? / ہائیڈروجن پرآکسائیڈ (H₂O₂) کا ایمپیریکل فارمولا کیا ہے؟',
        a: 'H₂O₂',
        b: 'HO',
        c: 'H₂O',
        d: 'HO₂',
        ans: 'b'
    },
    {
        qusion: 'What is the empirical formula of benzene (C₆H₆)? / بینزین (C₆H₆) کا ایمپیریکل فارمولا کیا ہے؟',
        a: 'C₆H₆',
        b: 'CH₂',
        c: 'CH',
        d: 'C₂H₂',
        ans: 'c'
    },
    {
        qusion: 'Which formula represents the simplest ratio of atoms in a compound? / کون سا فارمولا کسی مرکب میں ایٹموں کا سادہ ترین تناسب ظاہر کرتا ہے؟',
        a: 'Molecular formula / مالیکیولی فارمولا',
        b: 'Structural formula / ساختی فارمولا',
        c: 'Empirical formula / ایمپیریکل فارمولا',
        d: 'Electronic formula / الیکٹرانک فارمولا',
        ans: 'c'
    },
    {
        qusion: 'What is the chemical formula of lithium oxide? / لیتھیم آکسائیڈ کا کیمیائی فارمولا کیا ہے؟',
        a: 'LiO',
        b: 'Li₂O',
        c: 'LiO₂',
        d: 'Li₂O₂',
        ans: 'b'
    },
    {
        qusion: 'What is the correct formula of aluminium oxide? / ایلومینیم آکسائیڈ کا درست فارمولا کیا ہے؟',
        a: 'AlO',
        b: 'AlO₂',
        c: 'Al₂O₃',
        d: 'Al₃O₂',
        ans: 'c'
    },
    {
        qusion: 'What is the formula of magnesium nitride? / میگنیشیم نائٹرائیڈ کا فارمولا کیا ہے؟',
        a: 'MgN',
        b: 'Mg₂N₃',
        c: 'Mg₃N₂',
        d: 'MgN₂',
        ans: 'c'
    },
    {
        qusion: 'Which method is used to write formulas of binary ionic compounds by exchanging ion charges? / بائنری آئنک مرکبات کے فارمولے لکھنے کے لیے آئنوں کے چارجز کو تبدیل کرنے کا کون سا طریقہ استعمال ہوتا ہے؟',
        a: 'Crisscross method / کراس کراس طریقہ',
        b: 'Filtration method / فلٹریشن کا طریقہ',
        c: 'Distillation method / کشید کا طریقہ',
        d: 'Evaporation method / تبخیر کا طریقہ',
        ans: 'a'
    },
    {
        qusion: 'What is the molecular formula? / مالیکیولی فارمولا کیا ظاہر کرتا ہے؟',
        a: 'The simplest ratio only / صرف سادہ ترین تناسب',
        b: 'The actual number of atoms of each element in a molecule / ایک مالیکیول میں ہر عنصر کے ایٹموں کی اصل تعداد',
        c: 'The colour of a molecule / مالیکیول کا رنگ',
        d: 'The number of compounds in a mixture / آمیزے میں مرکبات کی تعداد',
        ans: 'b'
    },
    {
        qusion: 'What is the relationship between molecular formula and empirical formula? / مالیکیولی فارمولا اور ایمپیریکل فارمولے کے درمیان کیا تعلق ہے؟',
        a: 'Molecular formula = Empirical formula × n / مالیکیولی فارمولا = ایمپیریکل فارمولا × n',
        b: 'Molecular formula = Empirical formula ÷ n / مالیکیولی فارمولا = ایمپیریکل فارمولا ÷ n',
        c: 'Both are always different / دونوں ہمیشہ مختلف ہوتے ہیں',
        d: 'Both represent atomic number / دونوں ایٹمی نمبر ظاہر کرتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'How is the value of n calculated? / n کی قیمت کیسے معلوم کی جاتی ہے؟',
        a: 'Empirical formula mass ÷ Molecular mass / ایمپیریکل فارمولا ماس ÷ مالیکیولی کمیت',
        b: 'Molecular mass ÷ Empirical formula mass / مالیکیولی کمیت ÷ ایمپیریکل فارمولا ماس',
        c: 'Atomic number × Mass number / ایٹمی نمبر × کمیتی نمبر',
        d: 'Molecular mass + Empirical formula mass / مالیکیولی کمیت + ایمپیریکل فارمولا ماس',
        ans: 'b'
    },
    {
        qusion: 'What is the value of Avogadro’s number? / ایووگاڈرو نمبر کی قیمت کیا ہے؟',
        a: '6.022 × 10²⁰',
        b: '6.022 × 10²¹',
        c: '6.022 × 10²²',
        d: '6.022 × 10²³',
        ans: 'd'
    },
    {
        qusion: 'How many particles are present in one mole of a substance? / کسی مادے کے ایک مول میں کتنے ذرات ہوتے ہیں؟',
        a: '6.022 × 10²³',
        b: '3.011 × 10²³',
        c: '1.0 × 10²³',
        d: '12.04 × 10²³',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit used for the amount of substance? / مادے کی مقدار کے لیے کون سی ایس آئی اکائی استعمال ہوتی ہے؟',
        a: 'Gram / گرام',
        b: 'Kilogram / کلوگرام',
        c: 'Mole / مول',
        d: 'Litre / لیٹر',
        ans: 'c'
    },
    {
        qusion: 'What is molar mass? / مولر ماس کیا ہوتا ہے؟',
        a: 'Mass of one mole of a substance / کسی مادے کے ایک مول کی کمیت',
        b: 'Mass of one atom only / صرف ایک ایٹم کی کمیت',
        c: 'Volume of one molecule / ایک مالیکیول کا حجم',
        d: 'Number of electrons in an atom / ایٹم میں الیکٹرانوں کی تعداد',
        ans: 'a'
    },
    {
        qusion: 'What is the molar mass of water (H₂O)? / پانی (H₂O) کا مولر ماس کتنا ہے؟',
        a: '16 g mol⁻¹',
        b: '18 g mol⁻¹',
        c: '20 g mol⁻¹',
        d: '32 g mol⁻¹',
        ans: 'b'
    },
    {
        qusion: 'What does a balanced chemical equation show? / متوازن کیمیائی مساوات کیا ظاہر کرتی ہے؟',
        a: 'Different numbers of atoms on both sides / دونوں اطراف ایٹموں کی مختلف تعداد',
        b: 'Equal numbers of each type of atom on both sides / دونوں اطراف ہر قسم کے ایٹموں کی برابر تعداد',
        c: 'Only the products / صرف حاصل شدہ مادے',
        d: 'Only the reactants / صرف تعامل کرنے والے مادے',
        ans: 'b'
    },
    {
        qusion: 'Which law is followed when balancing a chemical equation? / کیمیائی مساوات کو متوازن کرتے وقت کس قانون کی پابندی کی جاتی ہے؟',
        a: 'Law of Conservation of Mass / قانون بقائے کمیت',
        b: 'Law of Gravitation / قانون کشش ثقل',
        c: 'Boyle’s Law / بوائل کا قانون',
        d: 'Charles’s Law / چارلس کا قانون',
        ans: 'a'
    },
    {
        qusion: 'What are the numbers placed before chemical formulas in an equation called? / کیمیائی مساوات میں فارمولوں سے پہلے لکھے گئے اعداد کو کیا کہتے ہیں؟',
        a: 'Subscripts / سب اسکرپٹس',
        b: 'Coefficients / کوایفیشنٹس',
        c: 'Atomic numbers / ایٹمی نمبر',
        d: 'Mass numbers / کمیتی نمبر',
        ans: 'b'
    },
    {
        qusion: 'What does the symbol (aq) represent in a chemical equation? / کیمیائی مساوات میں (aq) کی علامت کیا ظاہر کرتی ہے؟',
        a: 'Solid state / ٹھوس حالت',
        b: 'Liquid state / مائع حالت',
        c: 'Aqueous solution / آبی محلول',
        d: 'Gaseous state / گیس کی حالت',
        ans: 'c'
    },
    {
        qusion: 'What does the symbol (g) represent in a chemical equation? / کیمیائی مساوات میں (g) کی علامت کیا ظاہر کرتی ہے؟',
        a: 'Gas / گیس',
        b: 'Liquid / مائع',
        c: 'Solid / ٹھوس',
        d: 'Aqueous solution / آبی محلول',
        ans: 'a'
    },
    {
        qusion: 'What is a reversible reaction? / ریورسبل ری ایکشن کیا ہوتا ہے؟',
        a: 'A reaction that proceeds only forward / ایسا تعامل جو صرف آگے کی طرف ہو',
        b: 'A reaction that can proceed in both forward and reverse directions / ایسا تعامل جو آگے اور پیچھے دونوں سمتوں میں ہو سکتا ہے',
        c: 'A reaction that never occurs / ایسا تعامل جو کبھی نہ ہو',
        d: 'A reaction without products / ایسا تعامل جس میں حاصل شدہ مادے نہ ہوں',
        ans: 'b'
    },
    {
        qusion: 'What is a precipitate? / پریسیپیٹیٹ کیا ہوتا ہے؟',
        a: 'A gas produced in a reaction / تعامل میں پیدا ہونے والی گیس',
        b: 'A solid formed from a solution / محلول سے بننے والا ٹھوس مادہ',
        c: 'A liquid solvent / مائع محلل',
        d: 'A dissolved gas / حل شدہ گیس',
        ans: 'b'
    },
    {
        qusion: 'Which substance is formed as a precipitate when silver nitrate reacts with sodium chloride? / سلور نائٹریٹ اور سوڈیم کلورائیڈ کے تعامل سے کون سا مادہ پریسیپیٹیٹ بنتا ہے؟',
        a: 'NaNO₃',
        b: 'AgCl',
        c: 'H₂O',
        d: 'NaOH',
        ans: 'b'
    },
    {
        qusion: 'What is stoichiometry mainly concerned with? / اسٹوائیکیومیٹری بنیادی طور پر کس چیز سے متعلق ہے؟',
        a: 'The quantitative relationships in chemical reactions / کیمیائی تعاملات میں مقداری تعلقات',
        b: 'The colour of substances / مادوں کے رنگ',
        c: 'The shape of atoms only / صرف ایٹموں کی شکل',
        d: 'The classification of plants / پودوں کی درجہ بندی',
        ans: 'a'
    },
    {
        qusion: 'In the equation 2H₂ + O₂ → 2H₂O, how many moles of hydrogen are required to produce 2 moles of water? / مساوات 2H₂ + O₂ → 2H₂O میں 2 مول پانی بنانے کے لیے کتنے مول ہائیڈروجن درکار ہیں؟',
        a: '1 mole / ایک مول',
        b: '2 moles / دو مول',
        c: '3 moles / تین مول',
        d: '4 moles / چار مول',
        ans: 'b'
    },
    {
        qusion: 'How many moles of oxygen are required to react completely with 2 moles of hydrogen in 2H₂ + O₂ → 2H₂O? / مساوات 2H₂ + O₂ → 2H₂O میں 2 مول ہائیڈروجن کے مکمل تعامل کے لیے کتنے مول آکسیجن درکار ہیں؟',
        a: '1 mole / ایک مول',
        b: '2 moles / دو مول',
        c: '3 moles / تین مول',
        d: '4 moles / چار مول',
        ans: 'a'
    },
    {
        qusion: 'What is the mass of one mole of oxygen gas (O₂)? / آکسیجن گیس (O₂) کے ایک مول کی کمیت کتنی ہے؟',
        a: '16 g',
        b: '18 g',
        c: '32 g',
        d: '44 g',
        ans: 'c'
    }
];
const chapter5Questions = [
    {
        qusion: 'What is energy? / توانائی کیا ہے؟',
        a: 'Ability to do work / کام کرنے کی صلاحیت',
        b: 'Ability to change colour / رنگ تبدیل کرنے کی صلاحیت',
        c: 'Amount of matter / مادے کی مقدار',
        d: 'Space occupied by matter / مادے کی جگہ',
        ans: 'a'
    },
    {
        qusion: 'What is heat energy? / حرارتی توانائی کیا ہے؟',
        a: 'Energy transferred due to temperature difference / درجہ حرارت کے فرق کی وجہ سے منتقل ہونے والی توانائی',
        b: 'Energy stored only in the nucleus / صرف نیوکلیئس میں موجود توانائی',
        c: 'Energy of sound / آواز کی توانائی',
        d: 'Energy of light only / صرف روشنی کی توانائی',
        ans: 'a'
    },
    {
        qusion: 'What is the study of energy changes in chemical reactions called? / کیمیائی تعاملات میں توانائی کی تبدیلیوں کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Biology / حیاتیات',
        b: 'Energetics / انرجیٹکس',
        c: 'Ecology / ماحولیات',
        d: 'Genetics / جینیات',
        ans: 'b'
    },
    {
        qusion: 'What is a system in thermochemistry? / تھرموکیمسٹری میں سسٹم کسے کہتے ہیں؟',
        a: 'The part of the universe being studied / کائنات کا وہ حصہ جس کا مطالعہ کیا جا رہا ہو',
        b: 'Everything outside the laboratory / تجربہ گاہ سے باہر ہر چیز',
        c: 'Only the thermometer / صرف تھرمامیٹر',
        d: 'The container only / صرف برتن',
        ans: 'a'
    },
    {
        qusion: 'What are surroundings? / سراؤنڈنگز کسے کہتے ہیں؟',
        a: 'Only the reactants / صرف تعامل کرنے والے مادے',
        b: 'Everything outside the system / سسٹم کے باہر موجود تمام چیزیں',
        c: 'Only the products / صرف حاصل شدہ مادے',
        d: 'The chemical equation / کیمیائی مساوات',
        ans: 'b'
    },
    {
        qusion: 'What happens during an exothermic reaction? / ایکزوتھرمک تعامل کے دوران کیا ہوتا ہے؟',
        a: 'Heat is absorbed from surroundings / ماحول سے حرارت جذب ہوتی ہے',
        b: 'Heat is released to surroundings / ماحول میں حرارت خارج ہوتی ہے',
        c: 'No energy change occurs / توانائی میں کوئی تبدیلی نہیں ہوتی',
        d: 'Matter disappears / مادہ ختم ہو جاتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What happens during an endothermic reaction? / اینڈوتھرمک تعامل کے دوران کیا ہوتا ہے؟',
        a: 'Heat is released / حرارت خارج ہوتی ہے',
        b: 'Heat is absorbed from surroundings / ماحول سے حرارت جذب ہوتی ہے',
        c: 'Temperature always becomes zero / درجہ حرارت ہمیشہ صفر ہو جاتا ہے',
        d: 'No energy is involved / توانائی شامل نہیں ہوتی',
        ans: 'b'
    },
    {
        qusion: 'What is the sign of enthalpy change (ΔH) in an exothermic reaction? / ایکزوتھرمک تعامل میں اینتھالپی کی تبدیلی (ΔH) کی علامت کیا ہوتی ہے؟',
        a: 'Positive (+) / مثبت',
        b: 'Negative (−) / منفی',
        c: 'Always zero / ہمیشہ صفر',
        d: 'Cannot be determined / معلوم نہیں کی جا سکتی',
        ans: 'b'
    },
    {
        qusion: 'What is the sign of enthalpy change (ΔH) in an endothermic reaction? / اینڈوتھرمک تعامل میں اینتھالپی کی تبدیلی (ΔH) کی علامت کیا ہوتی ہے؟',
        a: 'Negative (−) / منفی',
        b: 'Positive (+) / مثبت',
        c: 'Always zero / ہمیشہ صفر',
        d: 'No sign / کوئی علامت نہیں',
        ans: 'b'
    },
    {
        qusion: 'What is enthalpy? / اینتھالپی کیا ہے؟',
        a: 'Heat content of a system / سسٹم میں موجود حرارت کا مواد',
        b: 'Number of atoms in a molecule / مالیکیول میں ایٹموں کی تعداد',
        c: 'Volume of a gas / گیس کا حجم',
        d: 'Mass of a substance / مادے کی کمیت',
        ans: 'a'
    },
    {
        qusion: 'What symbol is used for enthalpy? / اینتھالپی کے لیے کون سی علامت استعمال ہوتی ہے؟',
        a: 'P',
        b: 'V',
        c: 'H',
        d: 'T',
        ans: 'c'
    },
    {
        qusion: 'What symbol represents enthalpy change? / اینتھالپی کی تبدیلی کو کس علامت سے ظاہر کیا جاتا ہے؟',
        a: 'ΔH',
        b: 'ΔV',
        c: 'ΔP',
        d: 'ΔT',
        ans: 'a'
    },
    {
        qusion: 'What is the commonly used unit of molar enthalpy change? / مولر اینتھالپی کی تبدیلی کی عام اکائی کیا ہے؟',
        a: 'g mol⁻¹',
        b: 'kJ mol⁻¹',
        c: 'L mol⁻¹',
        d: 'mol L⁻¹',
        ans: 'b'
    },
    {
        qusion: 'What is standard enthalpy change? / معیاری اینتھالپی تبدیلی کیا ہوتی ہے؟',
        a: 'Enthalpy change measured under standard conditions / معیاری حالات میں ناپی گئی اینتھالپی کی تبدیلی',
        b: 'Change in colour of a substance / مادے کے رنگ میں تبدیلی',
        c: 'Change in atomic number / ایٹمی نمبر میں تبدیلی',
        d: 'Change in volume only / صرف حجم میں تبدیلی',
        ans: 'a'
    },
    {
        qusion: 'Which reaction releases heat to the surroundings? / کون سا تعامل ماحول میں حرارت خارج کرتا ہے؟',
        a: 'Endothermic reaction / اینڈوتھرمک تعامل',
        b: 'Exothermic reaction / ایکزوتھرمک تعامل',
        c: 'Neutral reaction / نیوٹرل تعامل',
        d: 'Reversible reaction only / صرف ریورسبل تعامل',
        ans: 'b'
    },
    {
        qusion: 'Which reaction absorbs heat from the surroundings? / کون سا تعامل ماحول سے حرارت جذب کرتا ہے؟',
        a: 'Exothermic reaction / ایکزوتھرمک تعامل',
        b: 'Combustion reaction only / صرف احتراقی تعامل',
        c: 'Endothermic reaction / اینڈوتھرمک تعامل',
        d: 'Precipitation reaction / پریسیپیٹیشن تعامل',
        ans: 'c'
    },
    {
        qusion: 'What is combustion? / کمبسشن یا احتراق کیا ہے؟',
        a: 'A chemical reaction in which a substance burns in oxygen and releases energy / ایسا کیمیائی تعامل جس میں مادہ آکسیجن میں جل کر توانائی خارج کرتا ہے',
        b: 'A process of freezing / جمنے کا عمل',
        c: 'A process of dissolving salt / نمک حل ہونے کا عمل',
        d: 'A process of filtration / فلٹریشن کا عمل',
        ans: 'a'
    },
    {
        qusion: 'What happens to energy when chemical bonds are broken? / کیمیائی بانڈ ٹوٹنے پر توانائی کے ساتھ کیا ہوتا ہے؟',
        a: 'Energy is released / توانائی خارج ہوتی ہے',
        b: 'Energy is absorbed / توانائی جذب ہوتی ہے',
        c: 'Energy becomes zero / توانائی صفر ہو جاتی ہے',
        d: 'No energy change occurs / توانائی میں کوئی تبدیلی نہیں ہوتی',
        ans: 'b'
    },
    {
        qusion: 'What happens when new chemical bonds are formed? / نئے کیمیائی بانڈ بننے پر کیا ہوتا ہے؟',
        a: 'Energy is released / توانائی خارج ہوتی ہے',
        b: 'Energy is always absorbed / توانائی ہمیشہ جذب ہوتی ہے',
        c: 'Atoms disappear / ایٹم ختم ہو جاتے ہیں',
        d: 'Mass becomes zero / کمیت صفر ہو جاتی ہے',
        ans: 'a'
    },
    {
        qusion: 'What is bond energy? / بانڈ انرجی کیا ہے؟',
        a: 'Energy required to break a chemical bond / کیمیائی بانڈ توڑنے کے لیے درکار توانائی',
        b: 'Energy required to change colour / رنگ تبدیل کرنے کے لیے درکار توانائی',
        c: 'Energy of a moving electron only / صرف حرکت کرتے الیکٹران کی توانائی',
        d: 'Energy stored in surroundings / ماحول میں محفوظ توانائی',
        ans: 'a'
    },
    {
        qusion: 'What is activation energy? / ایکٹیویشن انرجی کیا ہے؟',
        a: 'Minimum energy required to start a chemical reaction / کیمیائی تعامل شروع کرنے کے لیے درکار کم سے کم توانائی',
        b: 'Total mass of reactants / تعامل کرنے والے مادوں کی کل کمیت',
        c: 'Energy released after cooling / ٹھنڈا ہونے کے بعد خارج ہونے والی توانائی',
        d: 'Energy of the surroundings only / صرف ماحول کی توانائی',
        ans: 'a'
    },
    {
        qusion: 'What is the function of a catalyst in a chemical reaction? / کیمیائی تعامل میں کیٹالسٹ کا کیا کام ہوتا ہے؟',
        a: 'It increases activation energy / یہ ایکٹیویشن انرجی بڑھاتا ہے',
        b: 'It lowers activation energy / یہ ایکٹیویشن انرجی کم کرتا ہے',
        c: 'It changes the products into elements / یہ حاصل شدہ مادوں کو عناصر میں بدل دیتا ہے',
        d: 'It stops every reaction / یہ ہر تعامل روک دیتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which metal is mentioned as a catalyst for hydrogenation? / ہائیڈروجینیشن کے لیے کون سی دھات بطور کیٹالسٹ بیان کی گئی ہے؟',
        a: 'Nickel (Ni) / نکل',
        b: 'Sodium (Na) / سوڈیم',
        c: 'Calcium (Ca) / کیلشیم',
        d: 'Magnesium (Mg) / میگنیشیم',
        ans: 'a'
    },
    {
        qusion: 'Which catalyst is also mentioned for hydrogenation? / ہائیڈروجینیشن کے لیے ایک اور کون سا کیٹالسٹ بیان کیا گیا ہے؟',
        a: 'Gold (Au) / سونا',
        b: 'Platinum (Pt) / پلاٹینم',
        c: 'Silver (Ag) / چاندی',
        d: 'Lead (Pb) / سیسہ',
        ans: 'b'
    },
    {
        qusion: 'What is aerobic respiration? / ایروبک ریسپائریشن کیا ہے؟',
        a: 'Respiration that takes place in the presence of oxygen / آکسیجن کی موجودگی میں ہونے والا تنفس',
        b: 'Respiration without oxygen / آکسیجن کے بغیر ہونے والا تنفس',
        c: 'Only the breakdown of proteins / صرف پروٹین کا ٹوٹنا',
        d: 'A process of photosynthesis / فوٹوسنتھیسز کا عمل',
        ans: 'a'
    },
    {
        qusion: 'What is anaerobic respiration? / این ایروبک ریسپائریشن کیا ہے؟',
        a: 'Respiration in the presence of oxygen / آکسیجن کی موجودگی میں تنفس',
        b: 'Respiration in the absence of oxygen / آکسیجن کی غیر موجودگی میں تنفس',
        c: 'Respiration only in plants / صرف پودوں میں تنفس',
        d: 'A process that produces no products / ایسا عمل جس میں کوئی مادہ پیدا نہ ہو',
        ans: 'b'
    },
    {
        qusion: 'Where does glycolysis take place? / گلائیکولائسز کہاں ہوتا ہے؟',
        a: 'In the cytoplasm of cells / خلیوں کے سائٹوپلازم میں',
        b: 'Inside the nucleus / نیوکلیئس کے اندر',
        c: 'In the cell wall / خلیاتی دیوار میں',
        d: 'Outside the cell / خلیے کے باہر',
        ans: 'a'
    },
    {
        qusion: 'Into which compound is glucose converted during glycolysis? / گلائیکولائسز کے دوران گلوکوز کس مرکب میں تبدیل ہوتا ہے؟',
        a: 'Water / پانی',
        b: 'Pyruvate / پائروویٹ',
        c: 'Oxygen / آکسیجن',
        d: 'Nitrogen / نائٹروجن',
        ans: 'b'
    },
    {
        qusion: 'How many ATP molecules are produced during glycolysis according to the textbook? / درسی کتاب کے مطابق گلائیکولائسز کے دوران کتنے ATP مالیکیول بنتے ہیں؟',
        a: '1 ATP',
        b: '2 ATP',
        c: '4 ATP',
        d: '6 ATP',
        ans: 'b'
    },
    {
        qusion: 'What is the full form of ATP? / ATP کی مکمل شکل کیا ہے؟',
        a: 'Adenosine Triphosphate / ایڈینوسین ٹرائی فاسفیٹ',
        b: 'Adenine Transfer Protein / ایڈینین ٹرانسفر پروٹین',
        c: 'Active Transport Process / ایکٹو ٹرانسپورٹ پروسیس',
        d: 'Amino Triphosphate / امینو ٹرائی فاسفیٹ',
        ans: 'a'
    },
    {
        qusion: 'Which gas is required for aerobic respiration? / ایروبک ریسپائریشن کے لیے کون سی گیس ضروری ہے؟',
        a: 'Nitrogen / نائٹروجن',
        b: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        c: 'Oxygen / آکسیجن',
        d: 'Hydrogen / ہائیڈروجن',
        ans: 'c'
    },
    {
        qusion: 'Which products are formed during aerobic respiration of glucose? / گلوکوز کے ایروبک ریسپائریشن کے دوران کون سے مادے بنتے ہیں؟',
        a: 'Ethanol and carbon dioxide / ایتھانول اور کاربن ڈائی آکسائیڈ',
        b: 'Carbon dioxide and water / کاربن ڈائی آکسائیڈ اور پانی',
        c: 'Oxygen and glucose / آکسیجن اور گلوکوز',
        d: 'Nitrogen and water / نائٹروجن اور پانی',
        ans: 'b'
    },
    {
        qusion: 'Which products are formed during anaerobic respiration of glucose by yeast? / خمیر میں گلوکوز کے این ایروبک ریسپائریشن کے دوران کون سے مادے بنتے ہیں؟',
        a: 'Ethanol and carbon dioxide / ایتھانول اور کاربن ڈائی آکسائیڈ',
        b: 'Water and oxygen / پانی اور آکسیجن',
        c: 'Glucose and oxygen / گلوکوز اور آکسیجن',
        d: 'Carbon dioxide and water only / صرف کاربن ڈائی آکسائیڈ اور پانی',
        ans: 'a'
    },
    {
        qusion: 'Which substance is stored in the body as an energy reserve in the form of glycogen? / جسم میں گلائیکوجن کی صورت میں کون سا مادہ توانائی کے ذخیرے کے طور پر محفوظ ہوتا ہے؟',
        a: 'Glucose / گلوکوز',
        b: 'Oxygen / آکسیجن',
        c: 'Water / پانی',
        d: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        ans: 'a'
    }
];

const chapter6Questions = [
    {
        qusion: 'What is a reversible reaction? / ریورسبل ری ایکشن کیا ہوتا ہے؟',
        a: 'A reaction that proceeds only in the forward direction / ایسا تعامل جو صرف آگے کی سمت میں ہوتا ہے',
        b: 'A reaction that can proceed in both forward and reverse directions / ایسا تعامل جو آگے اور پیچھے دونوں سمتوں میں ہو سکتا ہے',
        c: 'A reaction that never takes place / ایسا تعامل جو کبھی نہیں ہوتا',
        d: 'A reaction that produces no products / ایسا تعامل جس میں کوئی حاصل شدہ مادہ نہ بنے',
        ans: 'b'
    },
    {
        qusion: 'What is an irreversible reaction? / ناقابلِ واپسی تعامل کیا ہوتا ہے؟',
        a: 'A reaction that proceeds only in one direction / ایسا تعامل جو صرف ایک سمت میں ہوتا ہے',
        b: 'A reaction that proceeds in both directions / ایسا تعامل جو دونوں سمتوں میں ہوتا ہے',
        c: 'A reaction that never produces products / ایسا تعامل جس میں حاصل شدہ مادے نہیں بنتے',
        d: 'A reaction that always stops immediately / ایسا تعامل جو فوراً رک جاتا ہے',
        ans: 'a'
    },
    {
        qusion: 'Which symbol is used to represent a reversible reaction? / ریورسبل ری ایکشن کو ظاہر کرنے کے لیے کون سی علامت استعمال ہوتی ہے؟',
        a: '→',
        b: '←',
        c: '⇌',
        d: '=',
        ans: 'c'
    },
    {
        qusion: 'What is chemical equilibrium? / کیمیائی ایکویلیبریم کیا ہے؟',
        a: 'A state in which only the forward reaction occurs / ایسی حالت جس میں صرف فارورڈ ری ایکشن ہوتا ہے',
        b: 'A state in which forward and reverse reaction rates become equal / ایسی حالت جس میں فارورڈ اور ریورس ری ایکشن کی رفتار برابر ہو جاتی ہے',
        c: 'A state in which all substances disappear / ایسی حالت جس میں تمام مادے ختم ہو جاتے ہیں',
        d: 'A state in which reactions never start / ایسی حالت جس میں تعامل شروع ہی نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'What is dynamic equilibrium? / ڈائنامک ایکویلیبریم کیا ہے؟',
        a: 'A condition in which both reactions stop / ایسی حالت جس میں دونوں تعامل رک جاتے ہیں',
        b: 'A condition in which only the reverse reaction continues / ایسی حالت جس میں صرف ریورس ری ایکشن جاری رہتا ہے',
        c: 'A condition in which forward and reverse reactions continue at equal rates / ایسی حالت جس میں فارورڈ اور ریورس تعامل برابر رفتار سے جاری رہتے ہیں',
        d: 'A condition in which products are completely destroyed / ایسی حالت جس میں حاصل شدہ مادے مکمل ختم ہو جاتے ہیں',
        ans: 'c'
    },
    {
        qusion: 'At dynamic equilibrium, what happens to the rates of forward and reverse reactions? / ڈائنامک ایکویلیبریم میں فارورڈ اور ریورس تعاملات کی رفتار کا کیا ہوتا ہے؟',
        a: 'Forward rate is greater / فارورڈ رفتار زیادہ ہوتی ہے',
        b: 'Reverse rate is greater / ریورس رفتار زیادہ ہوتی ہے',
        c: 'Both rates are equal / دونوں رفتاریں برابر ہوتی ہیں',
        d: 'Both rates become zero / دونوں رفتاریں صفر ہو جاتی ہیں',
        ans: 'c'
    },
    {
        qusion: 'At dynamic equilibrium, what happens to the concentrations of reactants and products? / ڈائنامک ایکویلیبریم میں ری ایکٹنٹس اور پروڈکٹس کے ارتکاز کا کیا ہوتا ہے؟',
        a: 'They remain constant / وہ مستقل رہتے ہیں',
        b: 'They continuously increase / وہ مسلسل بڑھتے رہتے ہیں',
        c: 'They continuously decrease / وہ مسلسل کم ہوتے رہتے ہیں',
        d: 'They become zero / وہ صفر ہو جاتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'Does a chemical reaction stop at dynamic equilibrium? / کیا ڈائنامک ایکویلیبریم پر کیمیائی تعامل رک جاتا ہے؟',
        a: 'Yes, both reactions stop / جی ہاں، دونوں تعامل رک جاتے ہیں',
        b: 'Only the forward reaction stops / صرف فارورڈ تعامل رک جاتا ہے',
        c: 'Only the reverse reaction stops / صرف ریورس تعامل رک جاتا ہے',
        d: 'No, both reactions continue / نہیں، دونوں تعامل جاری رہتے ہیں',
        ans: 'd'
    },
    {
        qusion: 'Which type of system is generally required to establish chemical equilibrium? / کیمیائی ایکویلیبریم قائم کرنے کے لیے عام طور پر کس قسم کا نظام ضروری ہوتا ہے؟',
        a: 'Open system / کھلا نظام',
        b: 'Closed system / بند نظام',
        c: 'An isolated container without reactants / ایسا الگ برتن جس میں ری ایکٹنٹس نہ ہوں',
        d: 'A system with continuous removal of products / ایسا نظام جس میں پروڈکٹس مسلسل نکالے جائیں',
        ans: 'b'
    },
    {
        qusion: 'Which reaction is an example of reversible chemical equilibrium? / کون سا تعامل ریورسبل کیمیائی ایکویلیبریم کی مثال ہے؟',
        a: 'N₂ + 3H₂ ⇌ 2NH₃ / نائٹروجن اور ہائیڈروجن سے امونیا بننا',
        b: 'Burning of paper / کاغذ کا جلنا',
        c: 'Rusting of iron / لوہے کو زنگ لگنا',
        d: 'Burning of wood / لکڑی کا جلنا',
        ans: 'a'
    },
    {
        qusion: 'Which process is used in the industrial manufacture of ammonia? / امونیا کی صنعتی تیاری میں کون سا عمل استعمال ہوتا ہے؟',
        a: 'Contact process / کانٹیکٹ پروسیس',
        b: 'Haber process / ہیبر پروسیس',
        c: 'Solvay process / سول وے پروسیس',
        d: 'Fractional distillation / فریکشنل ڈسٹلیشن',
        ans: 'b'
    },
    {
        qusion: 'Which catalyst is used in the Haber process as shown in the textbook? / درسی کتاب میں ہیبر پروسیس کے لیے کون سا کیٹالسٹ دکھایا گیا ہے؟',
        a: 'Nickel / نکل',
        b: 'Platinum / پلاٹینم',
        c: 'Iron / آئرن',
        d: 'Copper / کاپر',
        ans: 'c'
    },
    {
        qusion: 'What is the chemical equation for the formation of ammonia? / امونیا بننے کی کیمیائی مساوات کیا ہے؟',
        a: 'N₂ + 3H₂ ⇌ 2NH₃',
        b: 'N₂ + O₂ → 2NO',
        c: '2H₂O → 2H₂ + O₂',
        d: 'H₂ + Cl₂ → 2HCl',
        ans: 'a'
    },
    {
        qusion: 'What is the enthalpy change for the formation of ammonia shown in the textbook? / درسی کتاب میں امونیا بننے کے لیے اینتھالپی کی تبدیلی کتنی دی گئی ہے؟',
        a: '+92.4 kJ/mol',
        b: '−92.4 kJ/mol',
        c: '+46.2 kJ/mol',
        d: '0 kJ/mol',
        ans: 'b'
    },
    {
        qusion: 'What happens when the concentration of a reactant is increased in a reversible reaction? / ریورسبل ری ایکشن میں ری ایکٹنٹ کا ارتکاز بڑھانے سے کیا ہوتا ہے؟',
        a: 'The reaction tends to proceed in the forward direction / تعامل آگے کی سمت میں ہونے کی طرف مائل ہوتا ہے',
        b: 'The reaction always stops / تعامل ہمیشہ رک جاتا ہے',
        c: 'The reverse reaction becomes impossible / ریورس تعامل ناممکن ہو جاتا ہے',
        d: 'The catalyst disappears / کیٹالسٹ ختم ہو جاتا ہے',
        ans: 'a'
    },
    {
        qusion: 'What happens when a product is removed from a reversible reaction mixture? / ریورسبل ری ایکشن کے آمیزے سے پروڈکٹ نکالنے پر کیا ہوتا ہے؟',
        a: 'The reverse reaction becomes faster and stops the reaction / ریورس تعامل تیز ہو کر تعامل روک دیتا ہے',
        b: 'The reaction tends to produce more product / تعامل مزید پروڈکٹ بنانے کی طرف مائل ہوتا ہے',
        c: 'Both reactions stop / دونوں تعامل رک جاتے ہیں',
        d: 'No change can occur / کوئی تبدیلی نہیں ہو سکتی',
        ans: 'b'
    },
    {
        qusion: 'What is the effect of increasing pressure on a gaseous equilibrium? / گیسوں کے ایکویلیبریم میں دباؤ بڑھانے کا کیا اثر ہوتا ہے؟',
        a: 'It favours the side with more gas molecules / یہ گیس کے زیادہ مالیکیولوں والی سمت کو ترجیح دیتا ہے',
        b: 'It favours the side with fewer gas molecules / یہ گیس کے کم مالیکیولوں والی سمت کو ترجیح دیتا ہے',
        c: 'It always stops the reaction / یہ ہمیشہ تعامل روک دیتا ہے',
        d: 'It has no effect in any reaction / اس کا کسی بھی تعامل پر کوئی اثر نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'In the reaction N₂ + 3H₂ ⇌ 2NH₃, how many gaseous molecules are present on the reactant side? / تعامل N₂ + 3H₂ ⇌ 2NH₃ میں ری ایکٹنٹس کی طرف گیس کے کتنے مالیکیول ہیں؟',
        a: '2',
        b: '3',
        c: '4',
        d: '5',
        ans: 'c'
    },
    {
        qusion: 'In the reaction N₂ + 3H₂ ⇌ 2NH₃, how many gaseous molecules are present on the product side? / تعامل N₂ + 3H₂ ⇌ 2NH₃ میں پروڈکٹ کی طرف گیس کے کتنے مالیکیول ہیں؟',
        a: '1',
        b: '2',
        c: '3',
        d: '4',
        ans: 'b'
    },
    {
        qusion: 'What is the effect of increasing pressure on the formation of ammonia in the Haber process? / ہیبر پروسیس میں دباؤ بڑھانے سے امونیا بننے پر کیا اثر پڑتا ہے؟',
        a: 'It favours ammonia formation / یہ امونیا بننے کو ترجیح دیتا ہے',
        b: 'It prevents ammonia formation / یہ امونیا بننے کو روکتا ہے',
        c: 'It stops both reactions / یہ دونوں تعامل روک دیتا ہے',
        d: 'It changes nitrogen into oxygen / یہ نائٹروجن کو آکسیجن میں بدل دیتا ہے',
        ans: 'a'
    },
    {
        qusion: 'What is the effect of increasing temperature on an exothermic equilibrium reaction? / ایکزوتھرمک ایکویلیبریم ری ایکشن میں درجہ حرارت بڑھانے کا کیا اثر ہوتا ہے؟',
        a: 'It favours the forward exothermic reaction / یہ فارورڈ ایکزوتھرمک تعامل کو ترجیح دیتا ہے',
        b: 'It favours the reverse direction / یہ ریورس سمت کو ترجیح دیتا ہے',
        c: 'It stops both reactions / یہ دونوں تعامل روک دیتا ہے',
        d: 'It has no effect / اس کا کوئی اثر نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'What happens when temperature is increased in the reaction N₂ + 3H₂ ⇌ 2NH₃? / تعامل N₂ + 3H₂ ⇌ 2NH₃ میں درجہ حرارت بڑھانے سے کیا ہوتا ہے؟',
        a: 'Equilibrium shifts towards ammonia / ایکویلیبریم امونیا کی طرف منتقل ہوتا ہے',
        b: 'Equilibrium shifts towards nitrogen and hydrogen / ایکویلیبریم نائٹروجن اور ہائیڈروجن کی طرف منتقل ہوتا ہے',
        c: 'Both sides disappear / دونوں اطراف ختم ہو جاتی ہیں',
        d: 'No reaction takes place / کوئی تعامل نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'What is the effect of a catalyst on the position of equilibrium? / ایکویلیبریم کی پوزیشن پر کیٹالسٹ کا کیا اثر ہوتا ہے؟',
        a: 'It shifts equilibrium towards products / یہ ایکویلیبریم کو پروڈکٹس کی طرف منتقل کرتا ہے',
        b: 'It shifts equilibrium towards reactants / یہ ایکویلیبریم کو ری ایکٹنٹس کی طرف منتقل کرتا ہے',
        c: 'It does not change the equilibrium position / یہ ایکویلیبریم کی پوزیشن تبدیل نہیں کرتا',
        d: 'It destroys the equilibrium / یہ ایکویلیبریم ختم کر دیتا ہے',
        ans: 'c'
    },
    {
        qusion: 'What is the main function of a catalyst in reaching equilibrium? / ایکویلیبریم تک پہنچنے میں کیٹالسٹ کا بنیادی کام کیا ہے؟',
        a: 'To increase the rate of both forward and reverse reactions / فارورڈ اور ریورس دونوں تعاملات کی رفتار بڑھانا',
        b: 'To stop the reverse reaction / ریورس تعامل روکنا',
        c: 'To increase the amount of products permanently / پروڈکٹس کی مقدار مستقل طور پر بڑھانا',
        d: 'To change the chemical formula / کیمیائی فارمولا تبدیل کرنا',
        ans: 'a'
    },
    {
        qusion: 'Which reaction represents the decomposition of calcium carbonate? / کیلشیم کاربونیٹ کے ٹوٹنے کو کون سا تعامل ظاہر کرتا ہے؟',
        a: 'CaCO₃ ⇌ CaO + CO₂',
        b: 'CaO + H₂O → Ca(OH)₂',
        c: 'N₂ + 3H₂ ⇌ 2NH₃',
        d: 'H₂ + Cl₂ → 2HCl',
        ans: 'a'
    },
    {
        qusion: 'What is formed when calcium carbonate decomposes? / کیلشیم کاربونیٹ کے ٹوٹنے سے کیا بنتا ہے؟',
        a: 'Calcium oxide and carbon dioxide / کیلشیم آکسائیڈ اور کاربن ڈائی آکسائیڈ',
        b: 'Calcium hydroxide and oxygen / کیلشیم ہائیڈرو آکسائیڈ اور آکسیجن',
        c: 'Calcium chloride and hydrogen / کیلشیم کلورائیڈ اور ہائیڈروجن',
        d: 'Calcium and water / کیلشیم اور پانی',
        ans: 'a'
    },
    {
        qusion: 'What happens when hydrated copper sulphate is heated? / ہائیڈریٹڈ کاپر سلفیٹ کو گرم کرنے سے کیا ہوتا ہے؟',
        a: 'It gains more water / یہ مزید پانی حاصل کرتا ہے',
        b: 'It loses water of crystallization / یہ قلمی پانی کھو دیتا ہے',
        c: 'It changes into copper metal / یہ کاپر دھات میں تبدیل ہو جاتا ہے',
        d: 'It forms nitrogen gas / یہ نائٹروجن گیس بناتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What is the colour of hydrated copper sulphate? / ہائیڈریٹڈ کاپر سلفیٹ کا رنگ کیا ہوتا ہے؟',
        a: 'White / سفید',
        b: 'Blue / نیلا',
        c: 'Black / کالا',
        d: 'Green / سبز',
        ans: 'b'
    },
    {
        qusion: 'What is the colour of anhydrous copper sulphate? / این ہائیڈرس کاپر سلفیٹ کا رنگ کیا ہوتا ہے؟',
        a: 'Blue / نیلا',
        b: 'Red / سرخ',
        c: 'White / سفید',
        d: 'Yellow / پیلا',
        ans: 'c'
    },
    {
        qusion: 'What happens when water is added to anhydrous cobalt chloride? / این ہائیڈرس کوبالٹ کلورائیڈ میں پانی شامل کرنے سے کیا ہوتا ہے؟',
        a: 'It changes towards the hydrated form / یہ ہائیڈریٹڈ شکل میں تبدیل ہوتا ہے',
        b: 'It becomes metallic cobalt / یہ کوبالٹ دھات بن جاتا ہے',
        c: 'It forms oxygen gas / یہ آکسیجن گیس بناتا ہے',
        d: 'It disappears completely / یہ مکمل طور پر غائب ہو جاتا ہے',
        ans: 'a'
    },
    {
        qusion: 'Which process is used to manufacture ethyl acetate as described in the textbook? / درسی کتاب کے مطابق ایتھائل ایسیٹیٹ بنانے کے لیے کون سا عمل استعمال ہوتا ہے؟',
        a: 'Esterification / ایسٹری فکیشن',
        b: 'Hydrogenation / ہائیڈروجینیشن',
        c: 'Neutralization / نیوٹرلائزیشن',
        d: 'Combustion / کمبسشن',
        ans: 'a'
    },
    {
        qusion: 'Which acid is used as a catalyst in the preparation of ethyl acetate? / ایتھائل ایسیٹیٹ کی تیاری میں کون سا تیزاب بطور کیٹالسٹ استعمال ہوتا ہے؟',
        a: 'Dilute hydrochloric acid / پتلا ہائیڈروکلورک ایسڈ',
        b: 'Dilute sulphuric acid / پتلا سلفیورک ایسڈ',
        c: 'Nitric acid / نائٹرک ایسڈ',
        d: 'Acetic acid only / صرف ایسیٹک ایسڈ',
        ans: 'b'
    },
    {
        qusion: 'What is the industrial process mentioned for producing ammonia? / امونیا بنانے کے لیے کون سا صنعتی عمل بیان کیا گیا ہے؟',
        a: 'Haber process / ہیبر پروسیس',
        b: 'Solvay process / سول وے پروسیس',
        c: 'Ostwald process / اوسٹ والڈ پروسیس',
        d: 'Contact process / کانٹیکٹ پروسیس',
        ans: 'a'
    }
];
const chapter7Questions = [
    {
        qusion: 'What is an acid? / تیزاب کیا ہوتا ہے؟',
        a: 'A substance that produces H⁺ ions in aqueous solution / ایسا مادہ جو آبی محلول میں H⁺ آئن پیدا کرے',
        b: 'A substance that produces only OH⁻ ions / ایسا مادہ جو صرف OH⁻ آئن پیدا کرے',
        c: 'A substance that produces electrons / ایسا مادہ جو الیکٹران پیدا کرے',
        d: 'A substance that does not react with water / ایسا مادہ جو پانی سے تعامل نہ کرے',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a mineral acid? / درج ذیل میں سے کون سا منرل ایسڈ ہے؟',
        a: 'Acetic acid / ایسیٹک ایسڈ',
        b: 'Citric acid / سٹرک ایسڈ',
        c: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        d: 'Lactic acid / لیکٹک ایسڈ',
        ans: 'c'
    },
    {
        qusion: 'Which acid is found in vinegar? / سرکے میں کون سا تیزاب پایا جاتا ہے؟',
        a: 'Sulphuric acid / سلفیورک ایسڈ',
        b: 'Acetic acid / ایسیٹک ایسڈ',
        c: 'Nitric acid / نائٹرک ایسڈ',
        d: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        ans: 'b'
    },
    {
        qusion: 'Which acid is naturally found in lemons? / لیموں میں قدرتی طور پر کون سا تیزاب پایا جاتا ہے؟',
        a: 'Citric acid / سٹرک ایسڈ',
        b: 'Formic acid / فارمک ایسڈ',
        c: 'Oxalic acid / آکسالک ایسڈ',
        d: 'Tartaric acid / ٹارٹرک ایسڈ',
        ans: 'a'
    },
    {
        qusion: 'Which acid is present in the human stomach? / انسانی معدے میں کون سا تیزاب موجود ہوتا ہے؟',
        a: 'Acetic acid / ایسیٹک ایسڈ',
        b: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        c: 'Citric acid / سٹرک ایسڈ',
        d: 'Tartaric acid / ٹارٹرک ایسڈ',
        ans: 'b'
    },
    {
        qusion: 'What are alkalis? / الکلیز کیا ہوتے ہیں؟',
        a: 'Bases that dissolve in water / ایسے اساس جو پانی میں حل ہو جاتے ہیں',
        b: 'Acids that dissolve in water / ایسے تیزاب جو پانی میں حل ہو جاتے ہیں',
        c: 'Substances that do not dissolve in water / ایسے مادے جو پانی میں حل نہیں ہوتے',
        d: 'Only neutral substances / صرف نیوٹرل مادے',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is an alkali? / درج ذیل میں سے کون سا الکلی ہے؟',
        a: 'CuO',
        b: 'NaOH',
        c: 'Cu(OH)₂',
        d: 'CaCO₃',
        ans: 'b'
    },
    {
        qusion: 'Which ions are produced by alkalis in aqueous solution? / آبی محلول میں الکلیز کون سے آئن پیدا کرتے ہیں؟',
        a: 'H⁺',
        b: 'Cl⁻',
        c: 'OH⁻',
        d: 'NO₃⁻',
        ans: 'c'
    },
    {
        qusion: 'What is the chemical formula of sodium hydroxide? / سوڈیم ہائیڈرو آکسائیڈ کا کیمیائی فارمولا کیا ہے؟',
        a: 'NaCl',
        b: 'NaOH',
        c: 'Na₂O',
        d: 'Na₂CO₃',
        ans: 'b'
    },
    {
        qusion: 'What is formed when sodium oxide reacts with water? / سوڈیم آکسائیڈ کے پانی کے ساتھ تعامل سے کیا بنتا ہے؟',
        a: 'Sodium chloride / سوڈیم کلورائیڈ',
        b: 'Sodium hydroxide / سوڈیم ہائیڈرو آکسائیڈ',
        c: 'Sodium carbonate / سوڈیم کاربونیٹ',
        d: 'Sodium sulphate / سوڈیم سلفیٹ',
        ans: 'b'
    },
    {
        qusion: 'What is neutralization? / نیوٹرلائزیشن کیا ہے؟',
        a: 'Reaction between an acid and a base / تیزاب اور اساس کے درمیان تعامل',
        b: 'Reaction between two metals / دو دھاتوں کے درمیان تعامل',
        c: 'Reaction between two gases only / صرف دو گیسوں کے درمیان تعامل',
        d: 'Breaking of a chemical bond / کیمیائی بانڈ کا ٹوٹنا',
        ans: 'a'
    },
    {
        qusion: 'Which products are generally formed during neutralization? / نیوٹرلائزیشن کے دوران عام طور پر کون سے مادے بنتے ہیں؟',
        a: 'Salt and water / نمک اور پانی',
        b: 'Metal and oxygen / دھات اور آکسیجن',
        c: 'Hydrogen and nitrogen / ہائیڈروجن اور نائٹروجن',
        d: 'Acid and oxygen / تیزاب اور آکسیجن',
        ans: 'a'
    },
    {
        qusion: 'According to the Arrhenius concept, an acid produces which ion in water? / آرہینیئس تصور کے مطابق تیزاب پانی میں کون سا آئن پیدا کرتا ہے؟',
        a: 'OH⁻',
        b: 'H⁺',
        c: 'Na⁺',
        d: 'Cl⁻',
        ans: 'b'
    },
    {
        qusion: 'According to the Arrhenius concept, a base produces which ion in water? / آرہینیئس تصور کے مطابق اساس پانی میں کون سا آئن پیدا کرتا ہے؟',
        a: 'H⁺',
        b: 'Cl⁻',
        c: 'OH⁻',
        d: 'NO₃⁻',
        ans: 'c'
    },
    {
        qusion: 'What happens when an acid dissolves in water? / جب تیزاب پانی میں حل ہوتا ہے تو کیا ہوتا ہے؟',
        a: 'It produces H⁺ ions / یہ H⁺ آئن پیدا کرتا ہے',
        b: 'It produces only electrons / یہ صرف الیکٹران پیدا کرتا ہے',
        c: 'It produces metallic ions only / یہ صرف دھاتی آئن پیدا کرتا ہے',
        d: 'It stops water from ionizing / یہ پانی کو آئنائز ہونے سے روکتا ہے',
        ans: 'a'
    },
    {
        qusion: 'What is the chemical formula of the hydronium ion? / ہائیڈرونیم آئن کا کیمیائی فارمولا کیا ہے؟',
        a: 'OH⁻',
        b: 'H₃O⁺',
        c: 'H₂O₂',
        d: 'H₂',
        ans: 'b'
    },
    {
        qusion: 'How is a hydronium ion formed? / ہائیڈرونیم آئن کیسے بنتا ہے؟',
        a: 'Water accepts a proton (H⁺) / پانی ایک پروٹون (H⁺) قبول کرتا ہے',
        b: 'Water loses an oxygen atom / پانی ایک آکسیجن ایٹم کھو دیتا ہے',
        c: 'Water accepts an electron / پانی ایک الیکٹران قبول کرتا ہے',
        d: 'Water loses two neutrons / پانی دو نیوٹرون کھو دیتا ہے',
        ans: 'a'
    },
    {
        qusion: 'According to Bronsted-Lowry theory, an acid is a proton: / برونسٹڈ-لوری نظریے کے مطابق تیزاب پروٹون کیا کرتا ہے؟',
        a: 'Acceptor / قبول کرتا ہے',
        b: 'Donor / دیتا ہے',
        c: 'Destroyer / ختم کرتا ہے',
        d: 'Neutralizer only / صرف نیوٹرلائز کرتا ہے',
        ans: 'b'
    },
    {
        qusion: 'According to Bronsted-Lowry theory, a base is a proton: / برونسٹڈ-لوری نظریے کے مطابق اساس پروٹون کیا کرتا ہے؟',
        a: 'Donor / دیتا ہے',
        b: 'Acceptor / قبول کرتا ہے',
        c: 'Producer of oxygen / آکسیجن پیدا کرتا ہے',
        d: 'Producer of electrons / الیکٹران پیدا کرتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What is a conjugate acid-base pair? / کنجوگیٹ ایسڈ بیس جوڑا کیا ہوتا ہے؟',
        a: 'Two substances that differ by one proton / دو مادے جن میں ایک پروٹون کا فرق ہو',
        b: 'Two substances with the same colour / ایک ہی رنگ کے دو مادے',
        c: 'Two metals with equal masses / برابر کمیت والی دو دھاتیں',
        d: 'Two gases with equal volumes / برابر حجم والی دو گیسیں',
        ans: 'a'
    },
    {
        qusion: 'In the reaction HCl + H₂O ⇌ H₃O⁺ + Cl⁻, which substance acts as the acid? / تعامل HCl + H₂O ⇌ H₃O⁺ + Cl⁻ میں کون سا مادہ تیزاب کا کردار ادا کرتا ہے؟',
        a: 'H₂O',
        b: 'H₃O⁺',
        c: 'HCl',
        d: 'Cl⁻',
        ans: 'c'
    },
    {
        qusion: 'In the reaction NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, which substance accepts a proton? / تعامل NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ میں کون سا مادہ پروٹون قبول کرتا ہے؟',
        a: 'NH₃',
        b: 'OH⁻',
        c: 'H₂O',
        d: 'NH₄⁺',
        ans: 'a'
    },
    {
        qusion: 'What is an amphoteric substance? / ایمفوٹیرک مادہ کیا ہوتا ہے؟',
        a: 'A substance that acts as both an acid and a base / ایسا مادہ جو تیزاب اور اساس دونوں کی طرح عمل کرے',
        b: 'A substance that acts only as an acid / ایسا مادہ جو صرف تیزاب کی طرح عمل کرے',
        c: 'A substance that acts only as a base / ایسا مادہ جو صرف اساس کی طرح عمل کرے',
        d: 'A substance that never reacts / ایسا مادہ جو کبھی تعامل نہ کرے',
        ans: 'a'
    },
    {
        qusion: 'Which substance is an example of an amphoteric compound in the textbook? / درسی کتاب میں کون سا مادہ ایمفوٹیرک مرکب کی مثال ہے؟',
        a: 'NaCl',
        b: 'H₂O',
        c: 'CH₄',
        d: 'CO₂',
        ans: 'b'
    },
    {
        qusion: 'What happens when an acid reacts with a reactive metal? / جب تیزاب کسی فعال دھات کے ساتھ تعامل کرتا ہے تو کیا بنتا ہے؟',
        a: 'Salt and hydrogen gas / نمک اور ہائیڈروجن گیس',
        b: 'Salt and oxygen gas / نمک اور آکسیجن گیس',
        c: 'Water and nitrogen gas / پانی اور نائٹروجن گیس',
        d: 'Only carbon dioxide / صرف کاربن ڈائی آکسائیڈ',
        ans: 'a'
    },
    {
        qusion: 'Which gas is produced when magnesium reacts with hydrochloric acid? / میگنیشیم کے ہائیڈروکلورک ایسڈ کے ساتھ تعامل سے کون سی گیس بنتی ہے؟',
        a: 'Oxygen / آکسیجن',
        b: 'Nitrogen / نائٹروجن',
        c: 'Hydrogen / ہائیڈروجن',
        d: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        ans: 'c'
    },
    {
        qusion: 'What is produced when an acid reacts with a carbonate? / جب تیزاب کاربونیٹ کے ساتھ تعامل کرتا ہے تو کیا بنتا ہے؟',
        a: 'Salt, water and carbon dioxide / نمک، پانی اور کاربن ڈائی آکسائیڈ',
        b: 'Salt and hydrogen only / صرف نمک اور ہائیڈروجن',
        c: 'Metal and oxygen / دھات اور آکسیجن',
        d: 'Water and nitrogen / پانی اور نائٹروجن',
        ans: 'a'
    },
    {
        qusion: 'Which gas is released when an acid reacts with sodium bicarbonate? / تیزاب کا سوڈیم بائی کاربونیٹ کے ساتھ تعامل ہونے پر کون سی گیس خارج ہوتی ہے؟',
        a: 'Hydrogen / ہائیڈروجن',
        b: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        c: 'Oxygen / آکسیجن',
        d: 'Chlorine / کلورین',
        ans: 'b'
    },
    {
        qusion: 'Which of the following metals does not generally react with dilute acids to produce hydrogen? / درج ذیل میں سے کون سی دھات عام طور پر پتلے تیزاب کے ساتھ تعامل کرکے ہائیڈروجن پیدا نہیں کرتی؟',
        a: 'Magnesium / میگنیشیم',
        b: 'Zinc / زنک',
        c: 'Copper / کاپر',
        d: 'Iron / آئرن',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a weak acid mentioned in the textbook? / درسی کتاب میں درج ذیل میں سے کون سا کمزور تیزاب بتایا گیا ہے؟',
        a: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        b: 'Sulphuric acid / سلفیورک ایسڈ',
        c: 'Acetic acid / ایسیٹک ایسڈ',
        d: 'Nitric acid / نائٹرک ایسڈ',
        ans: 'c'
    },
    {
        qusion: 'What is the main difference between a strong acid and a weak acid? / مضبوط اور کمزور تیزاب میں بنیادی فرق کیا ہے؟',
        a: 'The extent of ionization in water / پانی میں آئنائزیشن کی مقدار',
        b: 'Their colour only / صرف ان کا رنگ',
        c: 'Their container size / ان کے برتن کا سائز',
        d: 'Their physical shape / ان کی جسمانی شکل',
        ans: 'a'
    },
    {
        qusion: 'What is the approximate pH range of rainwater described as acid rain in the textbook? / درسی کتاب کے مطابق تیزابی بارش کے پانی کی تقریباً pH حد کیا ہے؟',
        a: '7.0 to 8.0',
        b: '6.5 to 7.0',
        c: '4.2 to 4.4',
        d: '9.0 to 10.0',
        ans: 'c'
    },
    {
        qusion: 'Which gases are mainly responsible for acid rain? / تیزابی بارش کے لیے بنیادی طور پر کون سی گیسیں ذمہ دار ہیں؟',
        a: 'Oxygen and hydrogen / آکسیجن اور ہائیڈروجن',
        b: 'Sulphur dioxide and nitrogen oxides / سلفر ڈائی آکسائیڈ اور نائٹروجن آکسائیڈز',
        c: 'Helium and neon / ہیلیم اور نیون',
        d: 'Hydrogen and nitrogen / ہائیڈروجن اور نائٹروجن',
        ans: 'b'
    },
    {
        qusion: 'Which acid is formed when sulphur trioxide reacts with water? / سلفر ٹرائی آکسائیڈ کے پانی کے ساتھ تعامل سے کون سا تیزاب بنتا ہے؟',
        a: 'Sulphuric acid / سلفیورک ایسڈ',
        b: 'Nitric acid / نائٹرک ایسڈ',
        c: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        d: 'Acetic acid / ایسیٹک ایسڈ',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is an effect of acid rain? / درج ذیل میں سے تیزابی بارش کا کون سا اثر ہے؟',
        a: 'Damage to plants and aquatic life / پودوں اور آبی حیات کو نقصان',
        b: 'Increase in soil fertility in every case / ہر صورت میں زمین کی زرخیزی میں اضافہ',
        c: 'Removal of all pollutants / تمام آلودگیوں کا خاتمہ',
        d: 'Increase in oxygen production by metals / دھاتوں کی طرف سے آکسیجن کی پیداوار میں اضافہ',
        ans: 'a'
    }
];
const chapter8Questions = [
    {
        qusion: 'What is the modern periodic table arranged according to? / جدید جدولِ دوری میں عناصر کو کس بنیاد پر ترتیب دیا گیا ہے؟',
        a: 'Increasing atomic mass / بڑھتی ہوئی ایٹمی کمیت',
        b: 'Increasing atomic number / بڑھتے ہوئے ایٹمی نمبر',
        c: 'Decreasing density / کم ہوتی ہوئی کثافت',
        d: 'Increasing melting point / بڑھتے ہوئے نقطۂ پگھلاؤ',
        ans: 'b'
    },
    {
        qusion: 'How many groups are present in the modern periodic table? / جدید جدولِ دوری میں کتنے گروپس موجود ہیں؟',
        a: '7',
        b: '8',
        c: '18',
        d: '16',
        ans: 'c'
    },
    {
        qusion: 'How many periods are present in the modern periodic table? / جدید جدولِ دوری میں کتنے پیریڈز موجود ہیں؟',
        a: '7',
        b: '8',
        c: '18',
        d: '10',
        ans: 'a'
    },
    {
        qusion: 'What are horizontal rows in the periodic table called? / جدولِ دوری کی افقی قطاروں کو کیا کہتے ہیں؟',
        a: 'Groups / گروپس',
        b: 'Periods / پیریڈز',
        c: 'Blocks / بلاکس',
        d: 'Shells / شیلز',
        ans: 'b'
    },
    {
        qusion: 'What are vertical columns in the periodic table called? / جدولِ دوری کے عمودی کالموں کو کیا کہتے ہیں؟',
        a: 'Periods / پیریڈز',
        b: 'Shells / شیلز',
        c: 'Groups / گروپس',
        d: 'Rows / قطاریں',
        ans: 'c'
    },
    {
        qusion: 'How many elements are present in the first period? / پہلے پیریڈ میں کتنے عناصر موجود ہیں؟',
        a: '2',
        b: '8',
        c: '18',
        d: '32',
        ans: 'a'
    },
    {
        qusion: 'How many elements are present in the second period? / دوسرے پیریڈ میں کتنے عناصر موجود ہیں؟',
        a: '2',
        b: '8',
        c: '18',
        d: '32',
        ans: 'b'
    },
    {
        qusion: 'How many elements are present in the third period? / تیسرے پیریڈ میں کتنے عناصر موجود ہیں؟',
        a: '2',
        b: '8',
        c: '18',
        d: '32',
        ans: 'b'
    },
    {
        qusion: 'How many elements are present in the fourth period? / چوتھے پیریڈ میں کتنے عناصر موجود ہیں؟',
        a: '8',
        b: '18',
        c: '32',
        d: '2',
        ans: 'b'
    },
    {
        qusion: 'What is the name of the elements placed after lanthanum? / لینتھینم کے بعد آنے والے عناصر کو کیا کہتے ہیں؟',
        a: 'Actinides / ایکٹینائڈز',
        b: 'Lanthanides / لینتھینائڈز',
        c: 'Halogens / ہیلوجنز',
        d: 'Noble gases / نوبل گیسز',
        ans: 'b'
    },
    {
        qusion: 'What is the name of the elements placed after actinium? / ایکٹینیم کے بعد آنے والے عناصر کو کیا کہتے ہیں؟',
        a: 'Lanthanides / لینتھینائڈز',
        b: 'Alkali metals / الکلی میٹلز',
        c: 'Actinides / ایکٹینائڈز',
        d: 'Halogens / ہیلوجنز',
        ans: 'c'
    },
    {
        qusion: 'Which block contains lanthanides and actinides? / لینتھینائڈز اور ایکٹینائڈز کس بلاک میں شامل ہوتے ہیں؟',
        a: 's-block',
        b: 'p-block',
        c: 'd-block',
        d: 'f-block',
        ans: 'd'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 1 elements? / گروپ 1 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns¹',
        b: 'ns²',
        c: 'ns²np¹',
        d: 'ns²np⁶',
        ans: 'a'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 2 elements? / گروپ 2 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns¹',
        b: 'ns²',
        c: 'ns²np²',
        d: 'ns²np⁶',
        ans: 'b'
    },
    {
        qusion: 'Which groups are known as transition elements in the textbook? / درسی کتاب کے مطابق کون سے گروپس ٹرانزیشن عناصر کہلاتے ہیں؟',
        a: 'Groups 1 and 2 / گروپس 1 اور 2',
        b: 'Groups 3 to 12 / گروپس 3 سے 12',
        c: 'Groups 13 to 18 / گروپس 13 سے 18',
        d: 'Only Group 18 / صرف گروپ 18',
        ans: 'b'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 17 elements? / گروپ 17 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns¹',
        b: 'ns²',
        c: 'ns²np⁵',
        d: 'ns²np⁶',
        ans: 'c'
    },
    {
        qusion: 'Which group contains noble gases? / نوبل گیسز کس گروپ میں موجود ہوتی ہیں؟',
        a: 'Group 1 / گروپ 1',
        b: 'Group 2 / گروپ 2',
        c: 'Group 17 / گروپ 17',
        d: 'Group 18 / گروپ 18',
        ans: 'd'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 18 elements? / گروپ 18 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns¹',
        b: 'ns²np⁶',
        c: 'ns²np¹',
        d: 'ns²np⁵',
        ans: 'b'
    },
    {
        qusion: 'What is atomic radius? / ایٹمی ریڈیئس کیا ہے؟',
        a: 'Distance from the nucleus to the outermost shell / نیوکلیئس سے سب سے بیرونی شیل تک کا فاصلہ',
        b: 'Total number of protons / پروٹونز کی کل تعداد',
        c: 'Mass of an atom / ایٹم کی کمیت',
        d: 'Number of neutrons / نیوٹرونز کی تعداد',
        ans: 'a'
    },
    {
        qusion: 'What is the unit commonly used for atomic radius in the textbook? / درسی کتاب میں ایٹمی ریڈیئس کے لیے عام طور پر کون سی اکائی استعمال کی گئی ہے؟',
        a: 'Kilogram / کلوگرام',
        b: 'Picometre (pm) / پیکومیٹر',
        c: 'Litre / لیٹر',
        d: 'Mole / مول',
        ans: 'b'
    },
    {
        qusion: 'What happens to atomic radius across a period from left to right? / پیریڈ میں بائیں سے دائیں جانے پر ایٹمی ریڈیئس میں کیا تبدیلی آتی ہے؟',
        a: 'It generally decreases / یہ عموماً کم ہوتا ہے',
        b: 'It generally increases / یہ عموماً بڑھتا ہے',
        c: 'It remains exactly the same / یہ بالکل یکساں رہتا ہے',
        d: 'It becomes zero / یہ صفر ہو جاتا ہے',
        ans: 'a'
    },
    {
        qusion: 'What happens to atomic radius down a group? / گروپ میں اوپر سے نیچے جانے پر ایٹمی ریڈیئس میں کیا تبدیلی آتی ہے؟',
        a: 'It decreases / یہ کم ہوتا ہے',
        b: 'It increases / یہ بڑھتا ہے',
        c: 'It becomes zero / یہ صفر ہو جاتا ہے',
        d: 'It remains constant / یہ مستقل رہتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which element has the largest atomic radius among Li, Be, B, C, N, O and F? / Li، Be، B، C، N، O اور F میں سب سے بڑا ایٹمی ریڈیئس کس عنصر کا ہے؟',
        a: 'F',
        b: 'O',
        c: 'Li',
        d: 'Ne',
        ans: 'c'
    },
    {
        qusion: 'What is ionization energy? / آئنائزیشن انرجی کیا ہے؟',
        a: 'Energy released when an atom gains an electron / ایٹم کے الیکٹران حاصل کرنے پر خارج ہونے والی توانائی',
        b: 'Energy required to remove an electron from an isolated gaseous atom / الگ تھلگ گیس کے ایٹم سے الیکٹران نکالنے کے لیے درکار توانائی',
        c: 'Energy needed to break the nucleus / نیوکلیئس توڑنے کے لیے درکار توانائی',
        d: 'Energy released during melting / پگھلنے کے دوران خارج ہونے والی توانائی',
        ans: 'b'
    },
    {
        qusion: 'What is the unit of ionization energy given in the textbook? / درسی کتاب میں آئنائزیشن انرجی کی کون سی اکائی دی گئی ہے؟',
        a: 'g/cm³',
        b: 'pm',
        c: 'kJ mol⁻¹',
        d: 'cm',
        ans: 'c'
    },
    {
        qusion: 'What happens to ionization energy generally across a period? / پیریڈ میں بائیں سے دائیں جانے پر آئنائزیشن انرجی میں عموماً کیا تبدیلی آتی ہے؟',
        a: 'It increases / یہ بڑھتی ہے',
        b: 'It decreases / یہ کم ہوتی ہے',
        c: 'It becomes zero / یہ صفر ہو جاتی ہے',
        d: 'It remains constant / یہ مستقل رہتی ہے',
        ans: 'a'
    },
    {
        qusion: 'What happens to ionization energy generally down a group? / گروپ میں اوپر سے نیچے جانے پر آئنائزیشن انرجی میں عموماً کیا تبدیلی آتی ہے؟',
        a: 'It increases / یہ بڑھتی ہے',
        b: 'It decreases / یہ کم ہوتی ہے',
        c: 'It doubles / یہ دوگنی ہو جاتی ہے',
        d: 'It remains constant / یہ مستقل رہتی ہے',
        ans: 'b'
    },
    {
        qusion: 'What is electron affinity? / الیکٹرون افینیٹی کیا ہے؟',
        a: 'Energy change when an isolated gaseous atom gains an electron / الگ تھلگ گیس کا ایٹم الیکٹران حاصل کرے تو ہونے والی توانائی کی تبدیلی',
        b: 'Energy required to remove a proton / پروٹون نکالنے کے لیے درکار توانائی',
        c: 'Energy required to melt a metal / دھات پگھلانے کے لیے درکار توانائی',
        d: 'Energy stored in the nucleus only / صرف نیوکلیئس میں محفوظ توانائی',
        ans: 'a'
    },
    {
        qusion: 'Which element has the highest electron affinity among the halogens listed in the textbook? / درسی کتاب میں دیے گئے ہیلوجنز میں سب سے زیادہ الیکٹرون افینیٹی کس عنصر کی ہے؟',
        a: 'Fluorine / فلورین',
        b: 'Chlorine / کلورین',
        c: 'Bromine / برومین',
        d: 'Iodine / آئیوڈین',
        ans: 'b'
    },
    {
        qusion: 'What is electronegativity? / الیکٹرونیگیٹویٹی کیا ہے؟',
        a: 'Ability of an atom to attract shared electrons towards itself / ایٹم کی مشترکہ الیکٹرانوں کو اپنی طرف کھینچنے کی صلاحیت',
        b: 'Ability to lose neutrons / نیوٹرون کھونے کی صلاحیت',
        c: 'Ability to increase atomic mass / ایٹمی کمیت بڑھانے کی صلاحیت',
        d: 'Ability to form only positive ions / صرف مثبت آئن بنانے کی صلاحیت',
        ans: 'a'
    },
    {
        qusion: 'Which element has the highest electronegativity? / کس عنصر کی الیکٹرونیگیٹویٹی سب سے زیادہ ہوتی ہے؟',
        a: 'Lithium / لیتھیم',
        b: 'Carbon / کاربن',
        c: 'Oxygen / آکسیجن',
        d: 'Fluorine / فلورین',
        ans: 'd'
    },
    {
        qusion: 'What is metallic character? / میٹالک کریکٹر کیا ہے؟',
        a: 'Tendency of an atom to lose electrons and form positive ions / ایٹم کا الیکٹران کھو کر مثبت آئن بنانے کا رجحان',
        b: 'Tendency to gain neutrons / نیوٹرون حاصل کرنے کا رجحان',
        c: 'Tendency to form only negative ions / صرف منفی آئن بنانے کا رجحان',
        d: 'Tendency to remain chemically inactive / کیمیائی طور پر غیر فعال رہنے کا رجحان',
        ans: 'a'
    },
    {
        qusion: 'What happens to metallic character down a group? / گروپ میں اوپر سے نیچے جانے پر میٹالک کریکٹر میں کیا تبدیلی آتی ہے؟',
        a: 'It decreases / یہ کم ہوتا ہے',
        b: 'It increases / یہ بڑھتا ہے',
        c: 'It becomes zero / یہ صفر ہو جاتا ہے',
        d: 'It remains unchanged / یہ تبدیل نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'What happens to metallic character across a period from left to right? / پیریڈ میں بائیں سے دائیں جانے پر میٹالک کریکٹر میں کیا تبدیلی آتی ہے؟',
        a: 'It increases / یہ بڑھتا ہے',
        b: 'It decreases / یہ کم ہوتا ہے',
        c: 'It remains constant / یہ مستقل رہتا ہے',
        d: 'It becomes infinite / یہ لامحدود ہو جاتا ہے',
        ans: 'b'
    },
    {
        qusion: 'What is density? / کثافت کیا ہے؟',
        a: 'Mass per unit volume / فی اکائی حجم کمیت',
        b: 'Volume per unit temperature / فی اکائی درجہ حرارت حجم',
        c: 'Number of atoms per mole / فی مول ایٹموں کی تعداد',
        d: 'Distance between two nuclei / دو نیوکلیئس کے درمیان فاصلہ',
        ans: 'a'
    },
    {
        qusion: 'Which unit is used for density in the textbook table? / درسی کتاب کی جدول میں کثافت کے لیے کون سی اکائی استعمال ہوئی ہے؟',
        a: 'pm',
        b: 'kJ mol⁻¹',
        c: 'g/cm³',
        d: 'mol/L',
        ans: 'c'
    },
    {
        qusion: 'Which Group 1 element has the highest density among Li, Na, K, Rb and Cs in the textbook table? / درسی کتاب کی جدول کے مطابق Li، Na، K، Rb اور Cs میں سب سے زیادہ کثافت کس عنصر کی ہے؟',
        a: 'Lithium / لیتھیم',
        b: 'Sodium / سوڈیم',
        c: 'Potassium / پوٹاشیم',
        d: 'Cesium / سیزیم',
        ans: 'd'
    }
];
const chapter9Questions = [
    {
        qusion: 'Which elements are present in Group 1? / گروپ 1 میں کون سے عناصر شامل ہیں؟',
        a: 'Alkali metals / الکلی میٹلز',
        b: 'Halogens / ہیلوجنز',
        c: 'Noble gases / نوبل گیسز',
        d: 'Transition elements / ٹرانزیشن عناصر',
        ans: 'a'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 1 elements? / گروپ 1 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns²',
        b: 'ns¹',
        c: 'ns²np⁵',
        d: 'ns²np⁶',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a Group 1 element? / درج ذیل میں سے کون سا گروپ 1 کا عنصر ہے؟',
        a: 'Calcium (Ca) / کیلشیم',
        b: 'Chlorine (Cl) / کلورین',
        c: 'Sodium (Na) / سوڈیم',
        d: 'Neon (Ne) / نیون',
        ans: 'c'
    },
    {
        qusion: 'What happens to the reactivity of Group 1 elements down the group? / گروپ 1 کے عناصر کی ری ایکٹیویٹی نیچے جانے پر کیا ہوتی ہے؟',
        a: 'Increases / بڑھتی ہے',
        b: 'Decreases / کم ہوتی ہے',
        c: 'Remains constant / مستقل رہتی ہے',
        d: 'Becomes zero / صفر ہو جاتی ہے',
        ans: 'a'
    },
    {
        qusion: 'Which Group 1 element reacts most vigorously with water among Li, Na and K? / Li، Na اور K میں سے کون سا گروپ 1 عنصر پانی کے ساتھ سب سے تیز ردِعمل کرتا ہے؟',
        a: 'Lithium / لیتھیم',
        b: 'Sodium / سوڈیم',
        c: 'Potassium / پوٹاشیم',
        d: 'All react equally / سب برابر ردِعمل کرتے ہیں',
        ans: 'c'
    },
    {
        qusion: 'What are the products when Group 1 metals react with water? / گروپ 1 کی دھاتیں پانی کے ساتھ ردِعمل کرکے کیا بناتی ہیں؟',
        a: 'Metal oxide and oxygen / دھاتی آکسائیڈ اور آکسیجن',
        b: 'Metal hydroxide and hydrogen / دھاتی ہائیڈرو آکسائیڈ اور ہائیڈروجن',
        c: 'Metal chloride and hydrogen / دھاتی کلورائیڈ اور ہائیڈروجن',
        d: 'Metal carbonate and water / دھاتی کاربونیٹ اور پانی',
        ans: 'b'
    },
    {
        qusion: 'What is the formula of sodium hydroxide? / سوڈیم ہائیڈرو آکسائیڈ کا فارمولا کیا ہے؟',
        a: 'NaCl',
        b: 'Na₂O',
        c: 'NaOH',
        d: 'Na₂CO₃',
        ans: 'c'
    },
    {
        qusion: 'Which element has the lowest melting point among Li, Na, K, Rb and Cs? / Li، Na، K، Rb اور Cs میں سب سے کم نقطۂ پگھلاؤ کس عنصر کا ہے؟',
        a: 'Lithium / لیتھیم',
        b: 'Sodium / سوڈیم',
        c: 'Potassium / پوٹاشیم',
        d: 'Cesium / سیزیم',
        ans: 'd'
    },
    {
        qusion: 'Which group contains halogens? / ہیلوجنز کس گروپ میں شامل ہیں؟',
        a: 'Group 1 / گروپ 1',
        b: 'Group 2 / گروپ 2',
        c: 'Group 17 / گروپ 17',
        d: 'Group 18 / گروپ 18',
        ans: 'c'
    },
    {
        qusion: 'What is the general outer electronic configuration of Group 17 elements? / گروپ 17 کے عناصر کی عمومی بیرونی الیکٹرانک ترتیب کیا ہے؟',
        a: 'ns¹',
        b: 'ns²',
        c: 'ns²np⁵',
        d: 'ns²np⁶',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a halogen? / درج ذیل میں سے کون سا ہیلوجن ہے؟',
        a: 'Sodium / سوڈیم',
        b: 'Chlorine / کلورین',
        c: 'Calcium / کیلشیم',
        d: 'Magnesium / میگنیشیم',
        ans: 'b'
    },
    {
        qusion: 'What happens to the reactivity of halogens down Group 17? / گروپ 17 میں نیچے جانے پر ہیلوجنز کی ری ایکٹیویٹی میں کیا تبدیلی آتی ہے؟',
        a: 'Increases / بڑھتی ہے',
        b: 'Decreases / کم ہوتی ہے',
        c: 'Remains constant / مستقل رہتی ہے',
        d: 'Doubles / دوگنی ہو جاتی ہے',
        ans: 'b'
    },
    {
        qusion: 'Which halogen is the most reactive? / سب سے زیادہ ری ایکٹو ہیلوجن کون سا ہے؟',
        a: 'Iodine / آئیوڈین',
        b: 'Bromine / برومین',
        c: 'Chlorine / کلورین',
        d: 'Fluorine / فلورین',
        ans: 'd'
    },
    {
        qusion: 'Which halogen has the highest electron affinity among the listed halogens? / دیے گئے ہیلوجنز میں سب سے زیادہ الیکٹرون افینیٹی کس کی ہے؟',
        a: 'Fluorine / فلورین',
        b: 'Chlorine / کلورین',
        c: 'Bromine / برومین',
        d: 'Iodine / آئیوڈین',
        ans: 'b'
    },
    {
        qusion: 'Which is the correct order of oxidizing power of halogens? / ہیلوجنز کی آکسیڈائزنگ پاور کی درست ترتیب کون سی ہے؟',
        a: 'I₂ > Br₂ > Cl₂',
        b: 'Cl₂ > Br₂ > I₂',
        c: 'Br₂ > I₂ > Cl₂',
        d: 'I₂ > Cl₂ > Br₂',
        ans: 'b'
    },
    {
        qusion: 'Which halogen can displace bromine from sodium bromide solution? / کون سا ہیلوجن سوڈیم برومائیڈ کے محلول سے برومین کو خارج کر سکتا ہے؟',
        a: 'Iodine / آئیوڈین',
        b: 'Chlorine / کلورین',
        c: 'None of these / ان میں سے کوئی نہیں',
        d: 'All halogens / تمام ہیلوجنز',
        ans: 'b'
    },
    {
        qusion: 'What is formed when chlorine reacts with sodium bromide? / کلورین کے سوڈیم برومائیڈ کے ساتھ ردِعمل سے کیا بنتا ہے؟',
        a: 'Sodium chloride and bromine / سوڈیم کلورائیڈ اور برومین',
        b: 'Sodium iodide and chlorine / سوڈیم آئیوڈائیڈ اور کلورین',
        c: 'Sodium fluoride and bromine / سوڈیم فلورائیڈ اور برومین',
        d: 'Hydrogen chloride and oxygen / ہائیڈروجن کلورائیڈ اور آکسیجن',
        ans: 'a'
    },
    {
        qusion: 'Which is the correct order of thermal stability of hydrogen halides? / ہائیڈروجن ہیلائیڈز کی تھرمل اسٹیبلٹی کی درست ترتیب کیا ہے؟',
        a: 'HI > HBr > HCl > HF',
        b: 'HCl > HF > HI > HBr',
        c: 'HF > HCl > HBr > HI',
        d: 'HBr > HI > HF > HCl',
        ans: 'c'
    },
    {
        qusion: 'What is the general formula for the reaction of hydrogen with a halogen? / ہائیڈروجن اور ہیلوجن کے ردِعمل کا عمومی فارمولا کیا ہے؟',
        a: 'H₂ + X₂ → 2HX',
        b: 'H₂ + X₂ → HX₂',
        c: 'H₂ + X → H₂X',
        d: 'H + X₂ → HX₂',
        ans: 'a'
    },
    {
        qusion: 'Which groups contain transition elements according to the textbook? / درسی کتاب کے مطابق ٹرانزیشن عناصر کن گروپس میں شامل ہیں؟',
        a: 'Groups 1 and 2 / گروپس 1 اور 2',
        b: 'Groups 3 to 12 / گروپس 3 سے 12',
        c: 'Groups 13 to 18 / گروپس 13 سے 18',
        d: 'Only Group 17 / صرف گروپ 17',
        ans: 'b'
    },
    {
        qusion: 'Which property is commonly shown by transition elements? / ٹرانزیشن عناصر عام طور پر کون سی خاصیت ظاہر کرتے ہیں؟',
        a: 'They are always gases / یہ ہمیشہ گیسیں ہوتے ہیں',
        b: 'They form coloured compounds / یہ رنگین مرکبات بناتے ہیں',
        c: 'They are chemically inactive / یہ کیمیائی طور پر غیر فعال ہوتے ہیں',
        d: 'They have very low melting points / ان کے نقطۂ پگھلاؤ بہت کم ہوتے ہیں',
        ans: 'b'
    },
    {
        qusion: 'Why are transition elements used as catalysts? / ٹرانزیشن عناصر کو کیٹالسٹ کے طور پر کیوں استعمال کیا جاتا ہے؟',
        a: 'They increase the rate of chemical reactions / یہ کیمیائی ردِعمل کی رفتار بڑھاتے ہیں',
        b: 'They stop all reactions / یہ تمام ردِعمل روک دیتے ہیں',
        c: 'They are always gases / یہ ہمیشہ گیسیں ہوتے ہیں',
        d: 'They change into water / یہ پانی میں تبدیل ہو جاتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'Which catalyst is used in the Haber process? / ہیبر پراسیس میں کون سا کیٹالسٹ استعمال ہوتا ہے؟',
        a: 'Nickel / نکل',
        b: 'Iron / آئرن',
        c: 'Vanadium pentoxide / وینیڈیم پینٹو آکسائیڈ',
        d: 'Platinum / پلاٹینم',
        ans: 'b'
    },
    {
        qusion: 'Which catalyst is used in the Contact process? / کانٹیکٹ پراسیس میں کون سا کیٹالسٹ استعمال ہوتا ہے؟',
        a: 'Iron / آئرن',
        b: 'Nickel / نکل',
        c: 'Vanadium pentoxide / وینیڈیم پینٹو آکسائیڈ',
        d: 'Copper / تانبا',
        ans: 'c'
    },
    {
        qusion: 'Which catalyst is used for hydrogenation of vegetable oils? / سبزیوں کے تیل کی ہائیڈروجینیشن کے لیے کون سا کیٹالسٹ استعمال ہوتا ہے؟',
        a: 'Nickel / نکل',
        b: 'Iron / آئرن',
        c: 'Sodium / سوڈیم',
        d: 'Calcium / کیلشیم',
        ans: 'a'
    },
    {
        qusion: 'Which catalyst is used in catalytic converters? / کیٹالیٹک کنورٹرز میں کون سا کیٹالسٹ استعمال ہوتا ہے؟',
        a: 'Sodium and calcium / سوڈیم اور کیلشیم',
        b: 'Platinum, palladium and rhodium / پلاٹینم، پیلیڈیم اور روڈیم',
        c: 'Lithium and potassium / لیتھیم اور پوٹاشیم',
        d: 'Magnesium and zinc / میگنیشیم اور زنک',
        ans: 'b'
    },
    {
        qusion: 'Which group contains noble gases? / نوبل گیسز کس گروپ میں شامل ہیں؟',
        a: 'Group 1 / گروپ 1',
        b: 'Group 2 / گروپ 2',
        c: 'Group 17 / گروپ 17',
        d: 'Group 18 / گروپ 18',
        ans: 'd'
    },
    {
        qusion: 'Why are noble gases generally chemically unreactive? / نوبل گیسز عموماً کیمیائی طور پر غیر فعال کیوں ہوتی ہیں؟',
        a: 'They have incomplete outer shells / ان کے بیرونی شیل نامکمل ہوتے ہیں',
        b: 'They have complete outer electron shells / ان کے بیرونی الیکٹران شیل مکمل ہوتے ہیں',
        c: 'They have no electrons / ان میں الیکٹران نہیں ہوتے',
        d: 'They have no nucleus / ان میں نیوکلیئس نہیں ہوتا',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a noble gas? / درج ذیل میں سے کون سی نوبل گیس ہے؟',
        a: 'Chlorine / کلورین',
        b: 'Sodium / سوڈیم',
        c: 'Neon / نیون',
        d: 'Sulphur / سلفر',
        ans: 'c'
    },
    {
        qusion: 'Which property allows metals to be beaten into thin sheets? / دھاتوں کی کون سی خاصیت انہیں پیٹ کر پتلی چادروں میں تبدیل کرنے کے قابل بناتی ہے؟',
        a: 'Ductility / ڈکٹیلٹی',
        b: 'Malleability / میلی ایبلٹی',
        c: 'Brittleness / بھربھرا پن',
        d: 'Density / کثافت',
        ans: 'b'
    },
    {
        qusion: 'Which property allows metals to be drawn into wires? / دھاتوں کی کون سی خاصیت انہیں کھینچ کر تار بنانے کے قابل بناتی ہے؟',
        a: 'Malleability / میلی ایبلٹی',
        b: 'Ductility / ڈکٹیلٹی',
        c: 'Brittleness / بھربھرا پن',
        d: 'Hardness / سختی',
        ans: 'b'
    },
    {
        qusion: 'What is the property of producing a ringing sound when metals are struck called? / دھاتوں کو ضرب لگانے پر گھنٹی جیسی آواز پیدا کرنے کی خاصیت کیا کہلاتی ہے؟',
        a: 'Sonority / سونورٹی',
        b: 'Ductility / ڈکٹیلٹی',
        c: 'Malleability / میلی ایبلٹی',
        d: 'Density / کثافت',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is generally a good conductor of electricity? / درج ذیل میں سے کون عموماً بجلی کا اچھا موصل ہے؟',
        a: 'Sulphur / سلفر',
        b: 'Phosphorus / فاسفورس',
        c: 'Copper / تانبا',
        d: 'Oxygen / آکسیجن',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is generally brittle? / درج ذیل میں سے کون عموماً بھربھرا ہوتا ہے؟',
        a: 'Copper / تانبا',
        b: 'Iron / آئرن',
        c: 'Aluminium / ایلومینیم',
        d: 'Sulphur / سلفر',
        ans: 'd'
    }
];
const chapter10Questions = [
    {
        qusion: 'Which gas is present in the largest amount in the atmosphere? / فضا میں سب سے زیادہ مقدار میں کون سی گیس موجود ہے؟',
        a: 'Oxygen (O₂) / آکسیجن',
        b: 'Nitrogen (N₂) / نائٹروجن',
        c: 'Carbon dioxide (CO₂) / کاربن ڈائی آکسائیڈ',
        d: 'Argon (Ar) / آرگن',
        ans: 'b'
    },
    {
        qusion: 'What is the approximate percentage of nitrogen in the atmosphere? / فضا میں نائٹروجن کی تقریباً کتنی فیصد مقدار ہے؟',
        a: '21%',
        b: '0.04%',
        c: '78%',
        d: '1%',
        ans: 'c'
    },
    {
        qusion: 'What is the approximate percentage of oxygen in the atmosphere? / فضا میں آکسیجن کی تقریباً کتنی فیصد مقدار ہے؟',
        a: '78%',
        b: '21%',
        c: '0.934%',
        d: '0.04%',
        ans: 'b'
    },
    {
        qusion: 'What is the approximate percentage of carbon dioxide in the atmosphere according to the textbook? / درسی کتاب کے مطابق فضا میں کاربن ڈائی آکسائیڈ کی تقریباً کتنی مقدار ہے؟',
        a: '0.04%',
        b: '21%',
        c: '78%',
        d: '1%',
        ans: 'a'
    },
    {
        qusion: 'What is environmental chemistry concerned with? / ماحولیاتی کیمسٹری کس چیز کا مطالعہ کرتی ہے؟',
        a: 'Only metals / صرف دھاتوں کا',
        b: 'Chemical processes and pollution in the environment / ماحول میں کیمیائی عمل اور آلودگی کا',
        c: 'Only atomic structure / صرف ایٹمی ساخت کا',
        d: 'Only hydrocarbons / صرف ہائیڈروکاربنز کا',
        ans: 'b'
    },
    {
        qusion: 'What are pollutants? / آلودہ کرنے والے مادوں کو کیا کہتے ہیں؟',
        a: 'Substances that cause pollution / وہ مادے جو آلودگی پیدا کرتے ہیں',
        b: 'Substances that clean the air / وہ مادے جو ہوا صاف کرتے ہیں',
        c: 'Pure water substances / خالص پانی کے مادے',
        d: 'Useful minerals only / صرف مفید معدنیات',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a major air pollutant? / درج ذیل میں سے کون سا اہم فضائی آلودہ مادہ ہے؟',
        a: 'Oxygen / آکسیجن',
        b: 'Nitrogen / نائٹروجن',
        c: 'Carbon monoxide / کاربن مونو آکسائیڈ',
        d: 'Argon / آرگن',
        ans: 'c'
    },
    {
        qusion: 'Which gas is represented by the formula CO₂? / CO₂ کس گیس کا فارمولا ہے؟',
        a: 'Carbon monoxide / کاربن مونو آکسائیڈ',
        b: 'Carbon dioxide / کاربن ڈائی آکسائیڈ',
        c: 'Sulphur dioxide / سلفر ڈائی آکسائیڈ',
        d: 'Nitrogen dioxide / نائٹروجن ڈائی آکسائیڈ',
        ans: 'b'
    },
    {
        qusion: 'Which gas is poisonous and can reduce the oxygen-carrying ability of blood? / کون سی زہریلی گیس خون کی آکسیجن لے جانے کی صلاحیت کم کر سکتی ہے؟',
        a: 'Carbon monoxide (CO) / کاربن مونو آکسائیڈ',
        b: 'Oxygen (O₂) / آکسیجن',
        c: 'Nitrogen (N₂) / نائٹروجن',
        d: 'Argon (Ar) / آرگن',
        ans: 'a'
    },
    {
        qusion: 'Which gases are represented by NOx? / NOx کن گیسوں کو ظاہر کرتا ہے؟',
        a: 'Sulphur oxides / سلفر کے آکسائیڈز',
        b: 'Nitrogen oxides / نائٹروجن کے آکسائیڈز',
        c: 'Carbon oxides / کاربن کے آکسائیڈز',
        d: 'Hydrogen oxides / ہائیڈروجن کے آکسائیڈز',
        ans: 'b'
    },
    {
        qusion: 'Which gases are represented by SOx? / SOx کن گیسوں کو ظاہر کرتا ہے؟',
        a: 'Nitrogen oxides / نائٹروجن کے آکسائیڈز',
        b: 'Carbon oxides / کاربن کے آکسائیڈز',
        c: 'Sulphur oxides / سلفر کے آکسائیڈز',
        d: 'Hydrogen oxides / ہائیڈروجن کے آکسائیڈز',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a source of air pollution? / درج ذیل میں سے فضائی آلودگی کا ایک ذریعہ کون سا ہے؟',
        a: 'Vehicle exhaust / گاڑیوں کا دھواں',
        b: 'Plant photosynthesis / پودوں میں ضیائی تالیف',
        c: 'Clean rainwater / صاف بارش کا پانی',
        d: 'Pure oxygen / خالص آکسیجن',
        ans: 'a'
    },
    {
        qusion: 'What does ppm stand for? / ppm کا مکمل نام کیا ہے؟',
        a: 'Parts per million / پارٹس پر ملین',
        b: 'Pressure per metre / پریشر پر میٹر',
        c: 'Particles per mole / پارٹیکلز پر مول',
        d: 'Power per minute / پاور پر منٹ',
        ans: 'a'
    },
    {
        qusion: 'What is acid rain? / تیزابی بارش کیا ہے؟',
        a: 'Rain with a high pH / زیادہ pH والی بارش',
        b: 'Rain with a low pH due to acidic substances / تیزابی مادوں کی وجہ سے کم pH والی بارش',
        c: 'Rain containing only pure water / صرف خالص پانی والی بارش',
        d: 'Rain without dissolved gases / تحلیل شدہ گیسوں کے بغیر بارش',
        ans: 'b'
    },
    {
        qusion: 'What is the pH range of acid rain mentioned in the textbook? / درسی کتاب میں تیزابی بارش کی pH کی حد کیا بیان کی گئی ہے؟',
        a: '7.0 to 8.0',
        b: '6.5 to 7.0',
        c: '4.2 to 4.4',
        d: '8.0 to 9.0',
        ans: 'c'
    },
    {
        qusion: 'Which gases mainly contribute to acid rain? / کون سی گیسیں بنیادی طور پر تیزابی بارش کا سبب بنتی ہیں؟',
        a: 'O₂ and N₂ / آکسیجن اور نائٹروجن',
        b: 'SO₂ and NOx / سلفر ڈائی آکسائیڈ اور نائٹروجن آکسائیڈز',
        c: 'He and Ne / ہیلیم اور نیون',
        d: 'H₂ and O₂ / ہائیڈروجن اور آکسیجن',
        ans: 'b'
    },
    {
        qusion: 'Which acid is formed when sulphur trioxide reacts with water? / سلفر ٹرائی آکسائیڈ پانی کے ساتھ ردِعمل کرکے کون سا تیزاب بناتا ہے؟',
        a: 'Hydrochloric acid / ہائیڈروکلورک ایسڈ',
        b: 'Nitric acid / نائٹرک ایسڈ',
        c: 'Sulphuric acid / سلفیورک ایسڈ',
        d: 'Acetic acid / ایسیٹک ایسڈ',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is an effect of acid rain on plants? / پودوں پر تیزابی بارش کا کیا اثر ہو سکتا ہے؟',
        a: 'It always increases growth / یہ ہمیشہ نشوونما بڑھاتی ہے',
        b: 'It damages leaves and affects plant growth / یہ پتوں کو نقصان پہنچاتی اور نشوونما متاثر کرتی ہے',
        c: 'It produces oxygen directly / یہ براہِ راست آکسیجن پیدا کرتی ہے',
        d: 'It changes plants into metals / یہ پودوں کو دھاتوں میں بدل دیتی ہے',
        ans: 'b'
    },
    {
        qusion: 'What is the greenhouse effect? / گرین ہاؤس ایفیکٹ کیا ہے؟',
        a: 'The trapping of heat by greenhouse gases in the atmosphere / فضا میں گرین ہاؤس گیسوں کے ذریعے حرارت کا روک لیا جانا',
        b: 'The removal of all gases from the atmosphere / فضا سے تمام گیسوں کا ختم ہونا',
        c: 'The cooling of the Earth by oxygen / آکسیجن کے ذریعے زمین کا ٹھنڈا ہونا',
        d: 'The formation of clouds only / صرف بادلوں کا بننا',
        ans: 'a'
    },
    {
        qusion: 'Which gases are mentioned as greenhouse gases in the textbook? / درسی کتاب میں کن گیسوں کو گرین ہاؤس گیسوں کے طور پر بیان کیا گیا ہے؟',
        a: 'CO₂ and CH₄ / کاربن ڈائی آکسائیڈ اور میتھین',
        b: 'O₂ and N₂ / آکسیجن اور نائٹروجن',
        c: 'He and Ne / ہیلیم اور نیون',
        d: 'H₂ and Ar / ہائیڈروجن اور آرگن',
        ans: 'a'
    },
    {
        qusion: 'What is global warming? / گلوبل وارمنگ کیا ہے؟',
        a: 'A decrease in the average temperature of Earth / زمین کے اوسط درجہ حرارت میں کمی',
        b: 'An increase in the average temperature of Earth / زمین کے اوسط درجہ حرارت میں اضافہ',
        c: 'A decrease in atmospheric pressure / فضائی دباؤ میں کمی',
        d: 'An increase in rainfall only / صرف بارش میں اضافہ',
        ans: 'b'
    },
    {
        qusion: 'Which process removes carbon dioxide from the atmosphere? / کون سا عمل فضا سے کاربن ڈائی آکسائیڈ کو کم کرتا ہے؟',
        a: 'Combustion / احتراق',
        b: 'Photosynthesis / ضیائی تالیف',
        c: 'Rusting / زنگ لگنا',
        d: 'Respiration / تنفس',
        ans: 'b'
    },
    {
        qusion: 'Which catalyst is commonly used in catalytic converters according to the textbook? / درسی کتاب کے مطابق کیٹالیٹک کنورٹرز میں کون سے دھاتی کیٹالسٹس استعمال ہوتے ہیں؟',
        a: 'Sodium and potassium / سوڈیم اور پوٹاشیم',
        b: 'Platinum, palladium and rhodium / پلاٹینم، پیلیڈیم اور روڈیم',
        c: 'Calcium and magnesium / کیلشیم اور میگنیشیم',
        d: 'Iron and zinc / آئرن اور زنک',
        ans: 'b'
    },
    {
        qusion: 'What is the purpose of flue gas desulphurization? / فلو گیس ڈی سلفرائزیشن کا مقصد کیا ہے؟',
        a: 'To remove sulphur dioxide from flue gases / فلو گیسوں سے سلفر ڈائی آکسائیڈ کو ختم کرنا',
        b: 'To increase carbon monoxide / کاربن مونو آکسائیڈ بڑھانا',
        c: 'To produce more smoke / زیادہ دھواں پیدا کرنا',
        d: 'To increase nitrogen in air / ہوا میں نائٹروجن بڑھانا',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a renewable energy resource? / درج ذیل میں سے کون سا قابلِ تجدید توانائی کا ذریعہ ہے؟',
        a: 'Coal / کوئلہ',
        b: 'Petroleum / پٹرولیم',
        c: 'Wind energy / ہوا سے حاصل ہونے والی توانائی',
        d: 'Natural gas / قدرتی گیس',
        ans: 'c'
    },
    {
        qusion: 'What does AQI stand for? / AQI کا مکمل نام کیا ہے؟',
        a: 'Air Quality Index / ایئر کوالٹی انڈیکس',
        b: 'Atmospheric Quantity Indicator / ایٹموسفیرک کوانٹیٹی انڈیکیٹر',
        c: 'Air Quota Information / ایئر کوٹا انفارمیشن',
        d: 'Atmospheric Quality Inspection / ایٹموسفیرک کوالٹی انسپیکشن',
        ans: 'a'
    }
];
const chapter11Questions = [
    {
        qusion: 'What are hydrocarbons? / ہائیڈروکاربنز کیا ہیں؟',
        a: 'Compounds containing carbon and oxygen only / صرف کاربن اور آکسیجن پر مشتمل مرکبات',
        b: 'Compounds containing carbon and hydrogen only / صرف کاربن اور ہائیڈروجن پر مشتمل مرکبات',
        c: 'Compounds containing hydrogen and oxygen only / صرف ہائیڈروجن اور آکسیجن پر مشتمل مرکبات',
        d: 'Compounds containing nitrogen and sulphur / نائٹروجن اور سلفر پر مشتمل مرکبات',
        ans: 'b'
    },
    {
        qusion: 'Which two elements are present in hydrocarbons? / ہائیڈروکاربنز میں کون سے دو عناصر موجود ہوتے ہیں؟',
        a: 'Carbon and hydrogen / کاربن اور ہائیڈروجن',
        b: 'Carbon and oxygen / کاربن اور آکسیجن',
        c: 'Hydrogen and nitrogen / ہائیڈروجن اور نائٹروجن',
        d: 'Oxygen and sulphur / آکسیجن اور سلفر',
        ans: 'a'
    },
    {
        qusion: 'What is the main element present in all organic compounds? / تمام نامیاتی مرکبات میں بنیادی عنصر کون سا ہوتا ہے؟',
        a: 'Sodium / سوڈیم',
        b: 'Carbon / کاربن',
        c: 'Calcium / کیلشیم',
        d: 'Iron / آئرن',
        ans: 'b'
    },
    {
        qusion: 'What is catenation? / کیٹینیشن کیا ہے؟',
        a: 'Ability of carbon atoms to form bonds with other carbon atoms / کاربن ایٹمز کی دوسرے کاربن ایٹمز کے ساتھ بند بنانے کی صلاحیت',
        b: 'Ability to dissolve in water / پانی میں حل ہونے کی صلاحیت',
        c: 'Ability to form only ionic bonds / صرف آئنک بند بنانے کی صلاحیت',
        d: 'Ability to lose protons / پروٹون کھونے کی صلاحیت',
        ans: 'a'
    },
    {
        qusion: 'What structures can carbon atoms form due to catenation? / کیٹینیشن کی وجہ سے کاربن ایٹمز کون سی ساختیں بنا سکتے ہیں؟',
        a: 'Only straight chains / صرف سیدھی زنجیریں',
        b: 'Only rings / صرف حلقے',
        c: 'Chains and rings / زنجیریں اور حلقے',
        d: 'Only single atoms / صرف اکیلے ایٹمز',
        ans: 'c'
    },
    {
        qusion: 'What are saturated hydrocarbons called? / سیر شدہ ہائیڈروکاربنز کو کیا کہتے ہیں؟',
        a: 'Alkenes / الکینز',
        b: 'Alkynes / الکائنز',
        c: 'Alkanes / الکینز',
        d: 'Alcohols / الکوحلز',
        ans: 'c'
    },
    {
        qusion: 'What is the general formula of alkanes? / الکینز کا عمومی فارمولا کیا ہے؟',
        a: 'CₙH₂ₙ',
        b: 'CₙH₂ₙ₊₂',
        c: 'CₙH₂ₙ₋₂',
        d: 'CₙHₙ',
        ans: 'b'
    },
    {
        qusion: 'Which type of bond is present between carbon atoms in alkanes? / الکینز میں کاربن ایٹمز کے درمیان کس قسم کا بند ہوتا ہے؟',
        a: 'Only single covalent bonds / صرف سنگل کوویلنٹ بند',
        b: 'Only double bonds / صرف ڈبل بند',
        c: 'Only triple bonds / صرف ٹرپل بند',
        d: 'Ionic bonds / آئنک بند',
        ans: 'a'
    },
    {
        qusion: 'What is the molecular formula of methane? / میتھین کا مالیکیولر فارمولا کیا ہے؟',
        a: 'C₂H₆',
        b: 'C₃H₈',
        c: 'CH₄',
        d: 'C₂H₄',
        ans: 'c'
    },
    {
        qusion: 'How many carbon atoms are present in methane? / میتھین میں کاربن کے کتنے ایٹم ہوتے ہیں؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'a'
    },
    {
        qusion: 'Which prefix is used for an alkane containing two carbon atoms? / دو کاربن ایٹمز والے الکین کے لیے کون سا روٹ استعمال ہوتا ہے؟',
        a: 'Meth-',
        b: 'Eth-',
        c: 'Prop-',
        d: 'But-',
        ans: 'b'
    },
    {
        qusion: 'Which prefix represents three carbon atoms? / تین کاربن ایٹمز کو ظاہر کرنے والا روٹ کون سا ہے؟',
        a: 'Meth-',
        b: 'Eth-',
        c: 'Prop-',
        d: 'Pent-',
        ans: 'c'
    },
    {
        qusion: 'Which prefix represents four carbon atoms? / چار کاربن ایٹمز کو ظاہر کرنے والا روٹ کون سا ہے؟',
        a: 'But-',
        b: 'Hex-',
        c: 'Hept-',
        d: 'Oct-',
        ans: 'a'
    },
    {
        qusion: 'Which suffix is used in the names of alkanes? / الکینز کے ناموں میں کون سا لاحقہ استعمال ہوتا ہے؟',
        a: '-ene',
        b: '-yne',
        c: '-ane',
        d: '-ol',
        ans: 'c'
    },
    {
        qusion: 'What is the IUPAC system used for? / IUPAC نظام کس مقصد کے لیے استعمال ہوتا ہے؟',
        a: 'Naming chemical compounds systematically / کیمیائی مرکبات کے منظم نام رکھنے کے لیے',
        b: 'Measuring temperature / درجہ حرارت ناپنے کے لیے',
        c: 'Measuring pressure / دباؤ ناپنے کے لیے',
        d: 'Separating mixtures only / صرف آمیزوں کو الگ کرنے کے لیے',
        ans: 'a'
    },
    {
        qusion: 'What is the first step in naming a branched alkane? / شاخ دار الکین کا نام رکھنے کا پہلا قدم کیا ہے؟',
        a: 'Find the shortest chain / سب سے چھوٹی زنجیر تلاش کرنا',
        b: 'Find the longest continuous carbon chain / کاربن کی سب سے لمبی مسلسل زنجیر تلاش کرنا',
        c: 'Count hydrogen atoms only / صرف ہائیڈروجن ایٹمز گننا',
        d: 'Find the boiling point / نقطۂ ابال معلوم کرنا',
        ans: 'b'
    },
    {
        qusion: 'What is a branch in a carbon chain called? / کاربن زنجیر میں شاخ کو کیا کہتے ہیں؟',
        a: 'Substituent / متبادل گروپ',
        b: 'Solvent / محلل',
        c: 'Catalyst / کیٹالسٹ',
        d: 'Reactant / ری ایکٹنٹ',
        ans: 'a'
    },
    {
        qusion: 'Which name is given to the alkane with two carbon atoms? / دو کاربن ایٹمز والے الکین کو کیا کہتے ہیں؟',
        a: 'Methane / میتھین',
        b: 'Ethane / ایتھین',
        c: 'Propane / پروپین',
        d: 'Butane / بیوٹین',
        ans: 'b'
    },
    {
        qusion: 'What is the molecular formula of ethane? / ایتھین کا مالیکیولر فارمولا کیا ہے؟',
        a: 'CH₄',
        b: 'C₂H₆',
        c: 'C₃H₈',
        d: 'C₄H₁₀',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a natural source of hydrocarbons mentioned in the textbook? / درسی کتاب میں ہائیڈروکاربنز کا قدرتی ذریعہ کون سا بیان کیا گیا ہے؟',
        a: 'Natural gas / قدرتی گیس',
        b: 'Pure water / خالص پانی',
        c: 'Oxygen / آکسیجن',
        d: 'Table salt / کھانے کا نمک',
        ans: 'a'
    },
    {
        qusion: 'What does LPG stand for? / LPG کا مکمل نام کیا ہے؟',
        a: 'Liquid Petroleum Gas',
        b: 'Liquified Petroleum Gas',
        c: 'Light Petrol Group',
        d: 'Liquid Pure Gas',
        ans: 'b'
    },
    {
        qusion: 'Which reaction is mentioned as a common reaction of alkanes? / الکینز کے ایک عام ردِعمل کے طور پر کون سا ردِعمل بیان کیا گیا ہے؟',
        a: 'Substitution reaction / سبسٹی ٹیوشن ری ایکشن',
        b: 'Neutralization reaction / نیوٹرلائزیشن ری ایکشن',
        c: 'Precipitation reaction / پریسیپیٹیشن ری ایکشن',
        d: 'Decomposition of water / پانی کا ٹوٹنا',
        ans: 'a'
    },
    {
        qusion: 'Which reaction releases heat when hydrocarbons react with oxygen? / ہائیڈروکاربنز آکسیجن کے ساتھ ردِعمل کرکے حرارت کس عمل میں خارج کرتے ہیں؟',
        a: 'Substitution / سبسٹی ٹیوشن',
        b: 'Combustion / احتراق',
        c: 'Neutralization / نیوٹرلائزیشن',
        d: 'Crystallization / قلمی بننا',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a use of hydrocarbons mentioned in the textbook? / درسی کتاب میں ہائیڈروکاربنز کا کون سا استعمال بیان کیا گیا ہے؟',
        a: 'Manufacturing paints and varnishes / پینٹس اور وارنشز کی تیاری',
        b: 'Producing pure oxygen only / صرف خالص آکسیجن بنانا',
        c: 'Making table salt / کھانے کا نمک بنانا',
        d: 'Producing metals from ores only / صرف خام دھاتوں سے دھاتیں بنانا',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is an example of a branched alkane name shown in the textbook? / درسی کتاب میں شاخ دار الکین کی مثال کون سی دی گئی ہے؟',
        a: 'Methane / میتھین',
        b: '2-Methylbutane / 2-میتھائل بیوٹین',
        c: 'Ethane / ایتھین',
        d: 'Propane / پروپین',
        ans: 'b'
    }
];
const chapter12Questions = [
    {
        qusion: 'Why are standard units used in science? / سائنس میں معیاری اکائیاں کیوں استعمال کی جاتی ہیں؟',
        a: 'To create confusion / الجھن پیدا کرنے کے لیے',
        b: 'For better communication and comparison / بہتر رابطے اور موازنے کے لیے',
        c: 'To avoid measurements / پیمائش سے بچنے کے لیے',
        d: 'To increase errors / غلطیاں بڑھانے کے لیے',
        ans: 'b'
    },
    {
        qusion: 'What does SI stand for? / SI کا مکمل نام کیا ہے؟',
        a: 'Scientific Information / سائنسی معلومات',
        b: 'Standard Instruments / معیاری آلات',
        c: 'International System of Units / اکائیوں کا بین الاقوامی نظام',
        d: 'System of Instruments / آلات کا نظام',
        ans: 'c'
    },
    {
        qusion: 'Which system of units is based on powers of 10? / کون سا نظام 10 کی قوتوں پر مبنی ہے؟',
        a: 'Imperial System / امپیریل نظام',
        b: 'SI System / ایس آئی نظام',
        c: 'CGS System / سی جی ایس نظام',
        d: 'MKS System / ایم کے ایس نظام',
        ans: 'b'
    },
    {
        qusion: 'How many base units are included in the SI system? / ایس آئی نظام میں بنیادی اکائیوں کی تعداد کتنی ہے؟',
        a: 'Three / تین',
        b: 'Five / پانچ',
        c: 'Seven / سات',
        d: 'Ten / دس',
        ans: 'c'
    },
    {
        qusion: 'Which is the standard SI unit of length? / لمبائی کی معیاری ایس آئی اکائی کون سی ہے؟',
        a: 'Kilogram / کلوگرام',
        b: 'Metre / میٹر',
        c: 'Second / سیکنڈ',
        d: 'Kelvin / کیلون',
        ans: 'b'
    },
    {
        qusion: 'What is the symbol of metre? / میٹر کی علامت کیا ہے؟',
        a: 'M',
        b: 'mt',
        c: 'm',
        d: 'me',
        ans: 'c'
    },
    {
        qusion: 'Which is the SI base unit of mass? / کمیت کی بنیادی ایس آئی اکائی کون سی ہے؟',
        a: 'Gram / گرام',
        b: 'Kilogram / کلوگرام',
        c: 'Newton / نیوٹن',
        d: 'Mole / مول',
        ans: 'b'
    },
    {
        qusion: 'What is the SI unit of time? / وقت کی ایس آئی اکائی کیا ہے؟',
        a: 'Minute / منٹ',
        b: 'Hour / گھنٹہ',
        c: 'Second / سیکنڈ',
        d: 'Day / دن',
        ans: 'c'
    },
    {
        qusion: 'Which symbol represents kelvin? / کیلون کی علامت کون سی ہے؟',
        a: 'K',
        b: 'k',
        c: 'C',
        d: '°K',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit of amount of substance? / مادے کی مقدار کی ایس آئی اکائی کیا ہے؟',
        a: 'Kilogram / کلوگرام',
        b: 'Mole / مول',
        c: 'Metre / میٹر',
        d: 'Second / سیکنڈ',
        ans: 'b'
    },
    {
        qusion: 'How many particles are present in one mole according to the textbook definition? / کتاب کے مطابق ایک مول میں ذرات کی تعداد کتنی ہوتی ہے؟',
        a: '6.022 × 10²³',
        b: '3.00 × 10⁸',
        c: '9.8 × 10²',
        d: '1.00 × 10³',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a derived unit? / درج ذیل میں سے کون سی اخذ کردہ اکائی ہے؟',
        a: 'Metre / میٹر',
        b: 'Second / سیکنڈ',
        c: 'Kilogram / کلوگرام',
        d: 'Cubic metre / مکعب میٹر',
        ans: 'd'
    },
    {
        qusion: 'What is the SI unit of volume? / حجم کی ایس آئی اکائی کیا ہے؟',
        a: 'm²',
        b: 'm³',
        c: 'kg',
        d: 's',
        ans: 'b'
    },
    {
        qusion: 'Which unit is used for density in the SI system? / ایس آئی نظام میں کثافت کی اکائی کیا ہے؟',
        a: 'kg m⁻³',
        b: 'm s⁻¹',
        c: 'N m⁻²',
        d: 'kg m⁻²',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit of pressure? / دباؤ کی ایس آئی اکائی کیا ہے؟',
        a: 'Joule / جول',
        b: 'Newton / نیوٹن',
        c: 'Pascal / پاسکل',
        d: 'Metre / میٹر',
        ans: 'c'
    },
    {
        qusion: 'What does the prefix kilo represent? / کلو کا سابقہ کس مقدار کو ظاہر کرتا ہے؟',
        a: '10²',
        b: '10³',
        c: '10⁻²',
        d: '10⁻³',
        ans: 'b'
    },
    {
        qusion: 'What is the symbol of the prefix milli? / ملی کے سابقے کی علامت کیا ہے؟',
        a: 'M',
        b: 'm',
        c: 'k',
        d: 'n',
        ans: 'b'
    },
    {
        qusion: 'What does the prefix nano represent? / نینو کا سابقہ کس مقدار کو ظاہر کرتا ہے؟',
        a: '10⁻³',
        b: '10⁻⁶',
        c: '10⁻⁹',
        d: '10⁻¹²',
        ans: 'c'
    },
    {
        qusion: 'Which equation converts Celsius temperature into Kelvin? / سیلسیس درجہ حرارت کو کیلون میں تبدیل کرنے کا فارمولا کیا ہے؟',
        a: 'K = °C − 273',
        b: 'K = °C + 273',
        c: 'K = °C × 273',
        d: 'K = °C ÷ 273',
        ans: 'b'
    },
    {
        qusion: 'What does accuracy measure? / درستگی (Accuracy) کیا ظاہر کرتی ہے؟',
        a: 'Closeness to the true value / اصل قیمت سے قربت',
        b: 'Closeness between repeated readings / بار بار پیمائشوں کا آپس میں قریب ہونا',
        c: 'Size of an instrument / آلے کا سائز',
        d: 'Number of experiments / تجربات کی تعداد',
        ans: 'a'
    },
    {
        qusion: 'What is precision? / پریسیژن (Precision) کیا ہے؟',
        a: 'Closeness to the true value / اصل قیمت سے قربت',
        b: 'Closeness of repeated measurements to each other / بار بار پیمائشوں کا ایک دوسرے کے قریب ہونا',
        c: 'Changing the unit / اکائی تبدیل کرنا',
        d: 'Increasing the mass / کمیت بڑھانا',
        ans: 'b'
    },
    {
        qusion: 'Can a measurement be precise but not accurate? / کیا پیمائش پریسائز لیکن ایکوریٹ نہ ہو سکتی ہے؟',
        a: 'Yes / جی ہاں',
        b: 'No / نہیں',
        c: 'Only in chemistry / صرف کیمسٹری میں',
        d: 'Never / کبھی نہیں',
        ans: 'a'
    },
    {
        qusion: 'Which scale is commonly used to measure temperature in chemistry according to the textbook? / کتاب کے مطابق کیمسٹری میں درجہ حرارت ناپنے کے لیے عام طور پر کون سا پیمانہ استعمال ہوتا ہے؟',
        a: 'Fahrenheit / فارن ہائیٹ',
        b: 'Celsius / سیلسیس',
        c: 'Metre / میٹر',
        d: 'Kelvin only / صرف کیلون',
        ans: 'b'
    }
];
const chapter13Questions = [
    {
        qusion: 'What is a chemistry laboratory? / کیمسٹری لیبارٹری کیا ہے؟',
        a: 'A place for playing / کھیلنے کی جگہ',
        b: 'A place to observe physical and chemical properties of substances / مادوں کی طبعی اور کیمیائی خصوصیات کا مشاہدہ کرنے کی جگہ',
        c: 'A place for eating / کھانے کی جگہ',
        d: 'A place for sleeping / سونے کی جگہ',
        ans: 'b'
    },
    {
        qusion: 'Who is responsible for safety in the chemistry laboratory? / کیمسٹری لیبارٹری میں حفاظت کی ذمہ داری کس کی ہے؟',
        a: 'Students only / صرف طلبہ',
        b: 'Professor only / صرف پروفیسر',
        c: 'Lab in-charge only / صرف لیب انچارج',
        d: 'Everyone shares responsibility / سب کی مشترکہ ذمہ داری',
        ans: 'd'
    },
    {
        qusion: 'Why should students not work alone in the laboratory? / طلبہ کو لیبارٹری میں اکیلے کام کیوں نہیں کرنا چاہیے؟',
        a: 'To save electricity / بجلی بچانے کے لیے',
        b: 'To ensure help is available during an accident / حادثے کی صورت میں مدد کی دستیابی کے لیے',
        c: 'To reduce experiments / تجربات کم کرنے کے لیے',
        d: 'To save chemicals / کیمیکل بچانے کے لیے',
        ans: 'b'
    },
    {
        qusion: 'What should students do before starting laboratory work? / لیبارٹری میں کام شروع کرنے سے پہلے طلبہ کو کیا کرنا چاہیے؟',
        a: 'Start experiments immediately / فوراً تجربات شروع کریں',
        b: 'Familiarize themselves with the laboratory layout and safety facilities / لیبارٹری کی ترتیب اور حفاظتی سہولیات سے واقف ہوں',
        c: 'Taste chemicals / کیمیکل چکھیں',
        d: 'Work without instructions / ہدایات کے بغیر کام کریں',
        ans: 'b'
    },
    {
        qusion: 'Which action is prohibited in the laboratory? / لیبارٹری میں کون سا کام منع ہے؟',
        a: 'Wearing a lab coat / لیب کوٹ پہننا',
        b: 'Following instructions / ہدایات پر عمل کرنا',
        c: 'Eating food / کھانا کھانا',
        d: 'Wearing safety glasses / حفاظتی چشمہ پہننا',
        ans: 'c'
    },
    {
        qusion: 'How should a gas be smelled if it is necessary? / اگر گیس کو سونگھنا ضروری ہو تو اسے کیسے سونگھنا چاہیے؟',
        a: 'Directly from the container / براہ راست برتن سے',
        b: 'By wafting vapours towards the nose / ہاتھ سے بخارات ناک کی طرف لاتے ہوئے',
        c: 'By taking a deep breath / گہرا سانس لے کر',
        d: 'By heating it / گرم کرکے',
        ans: 'b'
    },
    {
        qusion: 'Which type of hazard can cause fire easily? / کون سا خطرہ آسانی سے آگ لگنے کا سبب بن سکتا ہے؟',
        a: 'Flammable hazard / آتش گیر خطرہ',
        b: 'Radiation hazard / تابکاری کا خطرہ',
        c: 'Asphyxiation hazard / دم گھٹنے کا خطرہ',
        d: 'Noise hazard / شور کا خطرہ',
        ans: 'a'
    },
    {
        qusion: 'What does a corrosive chemical do? / corrosive کیمیکل کیا کرتا ہے؟',
        a: 'Improves eyesight / نظر بہتر کرتا ہے',
        b: 'Destroys living tissue on contact / چھونے سے زندہ بافتوں کو نقصان پہنچاتا ہے',
        c: 'Produces oxygen only / صرف آکسیجن پیدا کرتا ہے',
        d: 'Reduces temperature / درجہ حرارت کم کرتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which chemical is given as an example of a highly toxic chemical in the textbook exercise? / کتاب کی مشق میں انتہائی زہریلے کیمیکل کی مثال کون سی دی گئی ہے؟',
        a: 'Ethanol / ایتھانول',
        b: 'Acetic acid / ایسیٹک ایسڈ',
        c: 'Potassium cyanide / پوٹاشیم سائنائیڈ',
        d: 'Water / پانی',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is an example of an asphyxiant gas? / درج ذیل میں سے کون سی دم گھٹنے کا سبب بننے والی گیس ہے؟',
        a: 'Carbon monoxide / کاربن مونو آکسائیڈ',
        b: 'Oxygen / آکسیجن',
        c: 'Hydrogen only / صرف ہائیڈروجن',
        d: 'Chlorine-free air / صاف ہوا',
        ans: 'a'
    },
    {
        qusion: 'What is an asphyxiation hazard? / دم گھٹنے کا خطرہ کیا ہے؟',
        a: 'A hazard caused by loud noise / تیز آواز سے پیدا ہونے والا خطرہ',
        b: 'A hazard in which gases or vapours can cause unconsciousness or death through suffocation / ایسا خطرہ جس میں گیسیں یا بخارات دم گھٹنے سے بے ہوشی یا موت کا سبب بن سکتے ہیں',
        c: 'A hazard caused by light / روشنی سے پیدا ہونے والا خطرہ',
        d: 'A hazard caused by water / پانی سے پیدا ہونے والا خطرہ',
        ans: 'b'
    },
    {
        qusion: 'Which sign indicates a radiation hazard? / کون سی علامت تابکاری کے خطرے کو ظاہر کرتی ہے؟',
        a: 'Flame symbol / آگ کی علامت',
        b: 'Skull symbol / کھوپڑی کی علامت',
        c: 'Radiation symbol / تابکاری کی علامت',
        d: 'Corrosive symbol / خوردگی کی علامت',
        ans: 'c'
    },
    {
        qusion: 'What does a skull and crossbones sign indicate? / کھوپڑی اور ہڈیوں کی علامت کیا ظاہر کرتی ہے؟',
        a: 'Toxic hazard / زہریلا خطرہ',
        b: 'Flammable hazard / آتش گیر خطرہ',
        c: 'Radiation hazard / تابکاری کا خطرہ',
        d: 'Safe material / محفوظ مادہ',
        ans: 'a'
    },
    {
        qusion: 'What does a corrosive hazard sign warn about? / corrosive خطرے کی علامت کس بارے میں خبردار کرتی ہے؟',
        a: 'A chemical that can damage living tissue / ایسا کیمیکل جو زندہ بافتوں کو نقصان پہنچا سکتا ہے',
        b: 'A harmless liquid / بے ضرر مائع',
        c: 'A safe gas / محفوظ گیس',
        d: 'A non-reactive substance / غیر تعامل پذیر مادہ',
        ans: 'a'
    },
    {
        qusion: 'What does the warning sign communicate? / وارننگ کی علامت کیا پیغام دیتی ہے؟',
        a: 'The area is always safe / جگہ ہمیشہ محفوظ ہے',
        b: 'Caution is required / احتیاط کی ضرورت ہے',
        c: 'Food is available / کھانا دستیاب ہے',
        d: 'No instructions are needed / ہدایات کی ضرورت نہیں',
        ans: 'b'
    },
    {
        qusion: 'What is the full form of PPE? / PPE کا مکمل نام کیا ہے؟',
        a: 'Personal Protective Equipment / ذاتی حفاظتی سامان',
        b: 'Public Protection Energy / عوامی حفاظتی توانائی',
        c: 'Personal Practical Exercise / ذاتی عملی مشق',
        d: 'Physical Protection Element / طبعی حفاظتی عنصر',
        ans: 'a'
    },
    {
        qusion: 'Which item is part of personal protective equipment? / ذاتی حفاظتی سامان میں کون سی چیز شامل ہے؟',
        a: 'Lab coat / لیب کوٹ',
        b: 'Food plate / کھانے کی پلیٹ',
        c: 'Mobile phone / موبائل فون',
        d: 'Notebook only / صرف نوٹ بک',
        ans: 'a'
    },
    {
        qusion: 'Where should students know the location of a fire extinguisher? / طلبہ کو آگ بجھانے والے آلے کی جگہ کا علم کیوں ہونا چاہیے؟',
        a: 'To decorate the laboratory / لیبارٹری سجانے کے لیے',
        b: 'To control a small fire during an emergency / ہنگامی حالت میں چھوٹی آگ پر قابو پانے کے لیے',
        c: 'To store chemicals / کیمیکل رکھنے کے لیے',
        d: 'To clean the floor / فرش صاف کرنے کے لیے',
        ans: 'b'
    },
    {
        qusion: 'What emergency facility should also be available in the laboratory? / لیبارٹری میں کون سی ہنگامی سہولت بھی موجود ہونی چاہیے؟',
        a: 'A shower / شاور',
        b: 'A television / ٹیلی ویژن',
        c: 'A refrigerator / فریج',
        d: 'A computer / کمپیوٹر',
        ans: 'a'
    },
    {
        qusion: 'What should students do first during an emergency? / ہنگامی حالت میں طلبہ کو سب سے پہلے کیا کرنا چاہیے؟',
        a: 'Panic / گھبرا جائیں',
        b: 'Stay calm and do not panic / پرسکون رہیں اور گھبرائیں نہیں',
        c: 'Hide chemicals / کیمیکل چھپائیں',
        d: 'Continue the experiment / تجربہ جاری رکھیں',
        ans: 'b'
    },
    {
        qusion: 'What should people do in case of a fire? / آگ لگنے کی صورت میں لوگوں کو کیا کرنا چاہیے؟',
        a: 'Open all doors / تمام دروازے کھول دیں',
        b: 'Close doors to confine fire and use a fire extinguisher / آگ کو محدود کرنے کے لیے دروازے بند کریں اور فائر ایکسٹنگوشر استعمال کریں',
        c: 'Ignore the fire / آگ کو نظر انداز کریں',
        d: 'Continue working / کام جاری رکھیں',
        ans: 'b'
    },
    {
        qusion: 'What should be done if a chemical comes into contact with the skin? / اگر کیمیکل جلد سے لگ جائے تو کیا کرنا چاہیے؟',
        a: 'Rub the affected area / متاثرہ جگہ کو رگڑیں',
        b: 'Wash the exposed part with running water and seek medical attention / متاثرہ حصے کو بہتے پانی سے دھوئیں اور طبی مدد حاصل کریں',
        c: 'Cover it without washing / دھوئے بغیر ڈھانپ دیں',
        d: 'Ignore the exposure / اسے نظر انداز کریں',
        ans: 'b'
    },
    {
        qusion: 'How should radioactive sources be handled? / تابکار ذرائع کو کیسے سنبھالنا چاہیے؟',
        a: 'Keep them unshielded / بغیر حفاظتی پردے کے رکھیں',
        b: 'Keep them shielded / انہیں حفاظتی پردے میں رکھیں',
        c: 'Touch them with bare hands / ننگے ہاتھوں سے چھوئیں',
        d: 'Keep them near students / طلبہ کے قریب رکھیں',
        ans: 'b'
    },
    {
        qusion: 'Why should prolonged exposure to radiation be avoided? / تابکاری کے طویل عرصے تک سامنا کرنے سے کیوں بچنا چاہیے؟',
        a: 'It can harm living tissues and organs / یہ زندہ بافتوں اور اعضا کو نقصان پہنچا سکتی ہے',
        b: 'It improves health / یہ صحت بہتر کرتی ہے',
        c: 'It reduces all hazards / یہ تمام خطرات کم کرتی ہے',
        d: 'It makes chemicals harmless / یہ کیمیکلز کو بے ضرر بناتی ہے',
        ans: 'a'
    },
    {
        qusion: 'What should be done when someone inhales a hazardous chemical? / اگر کوئی شخص خطرناک کیمیکل سانس کے ذریعے اندر لے لے تو کیا کرنا چاہیے؟',
        a: 'Leave the person in the contaminated area / اسے آلودہ جگہ پر چھوڑ دیں',
        b: 'Move the person to a safe area and call a trained person / اسے محفوظ جگہ منتقل کریں اور تربیت یافتہ شخص کو بلائیں',
        c: 'Give more chemicals / مزید کیمیکل دیں',
        d: 'Ignore the situation / صورت حال کو نظر انداز کریں',
        ans: 'b'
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
    '1': chapter1Questions, '2': chapter2Questions, '3': chapter3Questions,
    '4': chapter4Questions, '5': chapter5Questions, '6': chapter6Questions,
    '7': chapter7Questions, '8': chapter8Questions, '9': chapter9Questions,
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


// 
// ---------- Save quiz result to Firebase ----------

let resultSaveStarted = false;

async function saveQuizResult() {
    if (resultSaveStarted) return;

    resultSaveStarted = true;

    const saveStatus = document.getElementById('result-save-status');

    try {
        if (saveStatus) {
            saveStatus.textContent = "Saving your result...";
        }

        const user = await authReady;

        if (!user) return;

        const total = questions.length;
        const correct = score;
        const wrong = total - correct;
        const percentage = Math.round((correct / total) * 100);

        await addDoc(
            collection(db, "users", user.uid, "quizResults"),
            {
                subject: "Chemistry",
                chapter: chapter,
                chapterName: chapter === "all"
                    ? "All Chapters"
                    : `Chapter ${chapter}`,
                score: correct,
                correctAnswers: correct,
                wrongAnswers: wrong,
                totalQuestions: total,
                percentage: percentage,
                completedAt: serverTimestamp()
            }
        );

        if (saveStatus) {
            saveStatus.textContent = "Your quiz result has been saved successfully!";
            saveStatus.className = "success";
        }

    } catch (error) {
        console.error("Firebase result saving error:", error);

        if (saveStatus) {
            saveStatus.textContent = "Could not save your result. Please try again later.";
            saveStatus.className = "error";
        }

        resultSaveStarted = false;
    }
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

    // Create a message area for Firebase saving status.
    let saveStatus = document.getElementById('result-save-status');

    if (!saveStatus) {
        saveStatus = document.createElement('p');
        saveStatus.id = 'result-save-status';
        saveStatus.style.marginTop = '12px';
        saveStatus.style.textAlign = 'center';

        document.getElementById('result-message').after(saveStatus);
    }

    saveStatus.textContent = "Saving your result...";
    saveStatus.className = "";

    saveQuizResult();

    retryBtn.focus();
}

// ---------- 11. Retry ----------
function restartQuiz() {
    resultOverlay.hidden = true;
    resultSaveStarted = false;

    questions = buildQuestions();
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
            <a class="btn" href="chem chapters.html">Choose a chapter</a>
        </div>`;
} else {
    loadQuiz();
}