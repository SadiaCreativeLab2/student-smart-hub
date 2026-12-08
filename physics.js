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

// Chapter 1: Physical Quantities and Measurements
const chapter1Questions = [
    {
        qusion: 'Which of the following is a physical quantity? / درج ذیل میں سے کون سی ایک طبعی مقدار ہے؟',
        a: 'Beauty / خوبصورتی',
        b: 'Length / لمبائی',
        c: 'Honesty / ایمانداری',
        d: 'Intelligence / ذہانت',
        ans: 'b'
    },
    {
        qusion: 'A physical quantity can be expressed by: / طبعی مقدار کو کس طرح ظاہر کیا جا سکتا ہے؟',
        a: 'A number only / صرف عدد',
        b: 'A unit only / صرف اکائی',
        c: 'A numerical value and a unit / عددی قیمت اور اکائی',
        d: 'A symbol only / صرف علامت',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is an SI base quantity? / درج ذیل میں سے کون سی SI کی بنیادی مقدار ہے؟',
        a: 'Area / رقبہ',
        b: 'Volume / حجم',
        c: 'Length / لمبائی',
        d: 'Speed / رفتار',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a derived quantity? / درج ذیل میں سے کون سی مشتق مقدار ہے؟',
        a: 'Mass / کمیت',
        b: 'Time / وقت',
        c: 'Length / لمبائی',
        d: 'Area / رقبہ',
        ans: 'd'
    },
    {
        qusion: 'What is the SI base unit of length? / لمبائی کی SI بنیادی اکائی کیا ہے؟',
        a: 'Centimetre / سینٹی میٹر',
        b: 'Metre / میٹر',
        c: 'Kilometre / کلومیٹر',
        d: 'Millimetre / ملی میٹر',
        ans: 'b'
    },
    {
        qusion: 'What is the SI base unit of mass? / کمیت کی SI بنیادی اکائی کیا ہے؟',
        a: 'Gram / گرام',
        b: 'Milligram / ملی گرام',
        c: 'Kilogram / کلوگرام',
        d: 'Tonne / ٹن',
        ans: 'c'
    },
    {
        qusion: 'What is the SI base unit of time? / وقت کی SI بنیادی اکائی کیا ہے؟',
        a: 'Minute / منٹ',
        b: 'Hour / گھنٹہ',
        c: 'Second / سیکنڈ',
        d: 'Day / دن',
        ans: 'c'
    },
    {
        qusion: 'What is the SI base unit of temperature? / درجہ حرارت کی SI بنیادی اکائی کیا ہے؟',
        a: 'Celsius / سیلسیس',
        b: 'Fahrenheit / فارن ہائیٹ',
        c: 'Kelvin / کیلون',
        d: 'Joule / جول',
        ans: 'c'
    },
    {
        qusion: 'The SI base unit of electric current is: / برقی رو کی SI بنیادی اکائی کیا ہے؟',
        a: 'Ampere / ایمپیئر',
        b: 'Volt / وولٹ',
        c: 'Ohm / اوہم',
        d: 'Watt / واٹ',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit of amount of substance? / مقدارِ مادہ کی SI اکائی کیا ہے؟',
        a: 'Kilogram / کلوگرام',
        b: 'Mole / مول',
        c: 'Newton / نیوٹن',
        d: 'Metre / میٹر',
        ans: 'b'
    },
    {
        qusion: 'The SI unit of luminous intensity is: / نوری شدت کی SI اکائی کیا ہے؟',
        a: 'Lumen / لیومن',
        b: 'Lux / لکس',
        c: 'Candela / کینڈیلا',
        d: 'Watt / واٹ',
        ans: 'c'
    },
    {
        qusion: 'How many SI base quantities are there? / SI بنیادی مقداروں کی تعداد کتنی ہے؟',
        a: 'Five / پانچ',
        b: 'Six / چھ',
        c: 'Seven / سات',
        d: 'Eight / آٹھ',
        ans: 'c'
    },
    {
        qusion: 'Which of the following is a derived SI unit? / درج ذیل میں سے کون سی مشتق SI اکائی ہے؟',
        a: 'Metre / میٹر',
        b: 'Second / سیکنڈ',
        c: 'Kilogram / کلوگرام',
        d: 'Square metre / مربع میٹر',
        ans: 'd'
    },
    {
        qusion: 'What is the SI unit of volume? / حجم کی SI اکائی کیا ہے؟',
        a: 'm / میٹر',
        b: 'm² / مربع میٹر',
        c: 'm³ / مکعب میٹر',
        d: 'kg / کلوگرام',
        ans: 'c'
    },
    {
        qusion: 'One kilometre is equal to: / ایک کلومیٹر برابر ہے:',
        a: '10 m / 10 میٹر',
        b: '100 m / 100 میٹر',
        c: '1000 m / 1000 میٹر',
        d: '10,000 m / 10,000 میٹر',
        ans: 'c'
    },
    {
        qusion: 'One metre is equal to how many centimetres? / ایک میٹر میں کتنے سینٹی میٹر ہوتے ہیں؟',
        a: '10 cm / 10 سینٹی میٹر',
        b: '100 cm / 100 سینٹی میٹر',
        c: '1000 cm / 1000 سینٹی میٹر',
        d: '0.1 cm / 0.1 سینٹی میٹر',
        ans: 'b'
    },
    {
        qusion: 'The prefix "kilo" represents: / سابقہ "kilo" کس کو ظاہر کرتا ہے؟',
        a: '10²',
        b: '10³',
        c: '10⁻³',
        d: '10⁶',
        ans: 'b'
    },
    {
        qusion: 'The prefix "centi" represents: / سابقہ "centi" کس کو ظاہر کرتا ہے؟',
        a: '10⁻¹',
        b: '10⁻²',
        c: '10⁻³',
        d: '10³',
        ans: 'b'
    },
    {
        qusion: 'The prefix "milli" represents: / سابقہ "milli" کس کو ظاہر کرتا ہے؟',
        a: '10⁻²',
        b: '10⁻³',
        c: '10³',
        d: '10⁶',
        ans: 'b'
    },
    {
        qusion: 'The prefix "mega" represents: / سابقہ "mega" کس کو ظاہر کرتا ہے؟',
        a: '10³',
        b: '10⁻⁶',
        c: '10⁶',
        d: '10⁹',
        ans: 'c'
    },
    {
        qusion: 'Which prefix represents 10⁻⁶? / کون سا سابقہ 10⁻⁶ کو ظاہر کرتا ہے؟',
        a: 'Kilo / کلو',
        b: 'Mega / میگا',
        c: 'Micro / مائیکرو',
        d: 'Nano / نینو',
        ans: 'c'
    },
    {
        qusion: 'Which prefix represents 10⁻⁹? / کون سا سابقہ 10⁻⁹ کو ظاہر کرتا ہے؟',
        a: 'Micro / مائیکرو',
        b: 'Nano / نینو',
        c: 'Milli / ملی',
        d: 'Kilo / کلو',
        ans: 'b'
    },
    {
        qusion: 'Which is the correct scientific notation of 5000? / 5000 کو سائنسی انداز میں درست طور پر کیسے لکھیں گے؟',
        a: '5 × 10²',
        b: '5 × 10³',
        c: '50 × 10³',
        d: '0.5 × 10²',
        ans: 'b'
    },
    {
        qusion: 'Which is the correct scientific notation of 0.001? / 0.001 کو سائنسی انداز میں درست طور پر کیسے لکھیں گے؟',
        a: '1 × 10⁻¹',
        b: '1 × 10⁻²',
        c: '1 × 10⁻³',
        d: '1 × 10³',
        ans: 'c'
    },
    {
        qusion: 'Why are standard units important in science? / سائنس میں معیاری اکائیاں کیوں اہم ہیں؟',
        a: 'They make measurements confusing / یہ پیمائشوں کو الجھا دیتی ہیں',
        b: 'They make measurements consistent and comparable / یہ پیمائشوں کو یکساں اور قابلِ موازنہ بناتی ہیں',
        c: 'They remove the need for measurements / یہ پیمائش کی ضرورت ختم کرتی ہیں',
        d: 'They change measured values / یہ ناپی گئی مقداریں بدل دیتی ہیں',
        ans: 'b'
    }
];

// Chapter 2: Kinematics
const chapter2Questions = [
    {
        qusion: 'What is the study of motion called? / حرکت کے مطالعے کو کیا کہتے ہیں؟',
        a: 'Dynamics / ڈائنامکس',
        b: 'Kinematics / کائنی میٹکس',
        c: 'Statics / اسٹیٹکس',
        d: 'Thermodynamics / تھرموڈائنامکس',
        ans: 'b'
    },
    {
        qusion: 'Which quantity describes the actual path length travelled by an object? / کون سی مقدار کسی جسم کے طے کردہ اصل راستے کی لمبائی بتاتی ہے؟',
        a: 'Displacement / نقل مکانی',
        b: 'Velocity / سمتی رفتار',
        c: 'Distance / فاصلہ',
        d: 'Acceleration / تعجیل',
        ans: 'c'
    },
    {
        qusion: 'Which quantity has both magnitude and direction? / کس مقدار کی مقدار اور سمت دونوں ہوتی ہیں؟',
        a: 'Distance / فاصلہ',
        b: 'Speed / رفتار',
        c: 'Time / وقت',
        d: 'Displacement / نقل مکانی',
        ans: 'd'
    },
    {
        qusion: 'What is the SI unit of speed? / رفتار کی SI اکائی کیا ہے؟',
        a: 'm/s / میٹر فی سیکنڈ',
        b: 'm/s² / میٹر فی سیکنڈ مربع',
        c: 'km / کلومیٹر',
        d: 's / سیکنڈ',
        ans: 'a'
    },
    {
        qusion: 'Speed is calculated by dividing distance by: / رفتار معلوم کرنے کے لیے فاصلے کو کس مقدار پر تقسیم کیا جاتا ہے؟',
        a: 'Mass / کمیت',
        b: 'Time / وقت',
        c: 'Force / قوت',
        d: 'Acceleration / تعجیل',
        ans: 'b'
    },
    {
        qusion: 'What is the SI unit of acceleration? / تعجیل کی SI اکائی کیا ہے؟',
        a: 'm/s / میٹر فی سیکنڈ',
        b: 'm / میٹر',
        c: 'm/s² / میٹر فی سیکنڈ مربع',
        d: 'kg / کلوگرام',
        ans: 'c'
    },
    {
        qusion: 'Which quantity is the rate of change of velocity? / سمتی رفتار میں تبدیلی کی شرح کو کیا کہتے ہیں؟',
        a: 'Distance / فاصلہ',
        b: 'Speed / رفتار',
        c: 'Displacement / نقل مکانی',
        d: 'Acceleration / تعجیل',
        ans: 'd'
    },
    {
        qusion: 'A car travels 100 m in 20 s. What is its average speed? / ایک گاڑی 20 سیکنڈ میں 100 میٹر طے کرتی ہے۔ اس کی اوسط رفتار کیا ہے؟',
        a: '5 m/s / 5 میٹر فی سیکنڈ',
        b: '10 m/s / 10 میٹر فی سیکنڈ',
        c: '20 m/s / 20 میٹر فی سیکنڈ',
        d: '50 m/s / 50 میٹر فی سیکنڈ',
        ans: 'a'
    },
    {
        qusion: 'A body moving with constant velocity has zero: / مستقل سمتی رفتار سے حرکت کرنے والے جسم کی کون سی مقدار صفر ہوتی ہے؟',
        a: 'Distance / فاصلہ',
        b: 'Acceleration / تعجیل',
        c: 'Time / وقت',
        d: 'Displacement / نقل مکانی',
        ans: 'b'
    },
    {
        qusion: 'Which instrument is used to measure the speed of a vehicle? / گاڑی کی رفتار ناپنے کے لیے کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Thermometer / تھرمامیٹر',
        b: 'Barometer / بیرومیٹر',
        c: 'Speedometer / اسپیڈومیٹر',
        d: 'Balance / ترازو',
        ans: 'c'
    },
    {
        qusion: 'What does the slope of a distance-time graph represent? / فاصلہ-وقت گراف کی ڈھلوان کیا ظاہر کرتی ہے؟',
        a: 'Mass / کمیت',
        b: 'Force / قوت',
        c: 'Acceleration / تعجیل',
        d: 'Speed / رفتار',
        ans: 'd'
    },
    {
        qusion: 'What does the slope of a velocity-time graph represent? / سمتی رفتار-وقت گراف کی ڈھلوان کیا ظاہر کرتی ہے؟',
        a: 'Acceleration / تعجیل',
        b: 'Distance / فاصلہ',
        c: 'Mass / کمیت',
        d: 'Time / وقت',
        ans: 'a'
    },
    {
        qusion: 'The area under a velocity-time graph represents: / سمتی رفتار-وقت گراف کے نیچے کا رقبہ کیا ظاہر کرتا ہے؟',
        a: 'Acceleration / تعجیل',
        b: 'Displacement / نقل مکانی',
        c: 'Mass / کمیت',
        d: 'Force / قوت',
        ans: 'b'
    },
    {
        qusion: 'Which equation is used to calculate final velocity for constant acceleration? / مستقل تعجیل کی صورت میں آخری سمتی رفتار معلوم کرنے کی مساوات کون سی ہے؟',
        a: 's = vt',
        b: 'F = ma',
        c: 'v = u + at',
        d: 'P = W/t',
        ans: 'c'
    },
    {
        qusion: 'In the equation v = u + at, what does u represent? / مساوات v = u + at میں u کس چیز کو ظاہر کرتا ہے؟',
        a: 'Final velocity / آخری سمتی رفتار',
        b: 'Acceleration / تعجیل',
        c: 'Time / وقت',
        d: 'Initial velocity / ابتدائی سمتی رفتار',
        ans: 'd'
    },
    {
        qusion: 'A body starts from rest. What is its initial velocity? / ایک جسم سکون سے حرکت شروع کرتا ہے۔ اس کی ابتدائی سمتی رفتار کیا ہے؟',
        a: 'Zero / صفر',
        b: '1 m/s',
        c: '10 m/s',
        d: 'Cannot be determined / معلوم نہیں کی جا سکتی',
        ans: 'a'
    },
    {
        qusion: "A car's velocity increases from 10 m/s to 20 m/s in 5 s. What is its acceleration? / ایک گاڑی کی سمتی رفتار 5 سیکنڈ میں 10 سے 20 میٹر فی سیکنڈ ہو جاتی ہے۔ تعجیل کیا ہے؟",
        a: '1 m/s²',
        b: '2 m/s²',
        c: '5 m/s²',
        d: '10 m/s²',
        ans: 'b'
    },
    {
        qusion: 'Which type of motion occurs when an object covers equal distances in equal intervals of time? / جب کوئی جسم وقت کے برابر وقفوں میں برابر فاصلے طے کرے تو اسے کیا کہتے ہیں؟',
        a: 'Random motion / بے ترتیب حرکت',
        b: 'Accelerated motion / تعجیل یافتہ حرکت',
        c: 'Uniform motion / یکساں حرکت',
        d: 'Circular motion / دائرہ نما حرکت',
        ans: 'c'
    },
    {
        qusion: 'What is the displacement of an object that returns to its starting point? / اگر کوئی جسم واپس اپنے ابتدائی مقام پر آ جائے تو اس کی نقل مکانی کیا ہوگی؟',
        a: 'Equal to total distance / کل فاصلے کے برابر',
        b: 'Always positive / ہمیشہ مثبت',
        c: 'Always negative / ہمیشہ منفی',
        d: 'Zero / صفر',
        ans: 'd'
    },
    {
        qusion: 'Which of the following is a scalar quantity? / درج ذیل میں سے کون سی غیر سمتی مقدار ہے؟',
        a: 'Distance / فاصلہ',
        b: 'Displacement / نقل مکانی',
        c: 'Velocity / سمتی رفتار',
        d: 'Acceleration / تعجیل',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a vector quantity? / درج ذیل میں سے کون سی سمتی مقدار ہے؟',
        a: 'Time / وقت',
        b: 'Velocity / سمتی رفتار',
        c: 'Distance / فاصلہ',
        d: 'Speed / رفتار',
        ans: 'b'
    },
    {
        qusion: 'A car travels at 72 km/h. What is its speed in m/s? / ایک گاڑی 72 کلومیٹر فی گھنٹہ کی رفتار سے چلتی ہے۔ میٹر فی سیکنڈ میں رفتار کیا ہوگی؟',
        a: '10 m/s',
        b: '15 m/s',
        c: '20 m/s',
        d: '25 m/s',
        ans: 'c'
    },
    {
        qusion: 'Which equation gives displacement for constant acceleration? / مستقل تعجیل کی صورت میں نقل مکانی معلوم کرنے کی مساوات کون سی ہے؟',
        a: 'v = u + at',
        b: 'F = ma',
        c: 'P = W/t',
        d: 's = ut + ½at²',
        ans: 'd'
    },
    {
        qusion: 'A body moving with constant speed in a straight line has: / سیدھی لکیر میں مستقل رفتار سے حرکت کرنے والے جسم کی کیا حالت ہوتی ہے؟',
        a: 'Constant velocity / مستقل سمتی رفتار',
        b: 'Increasing acceleration / بڑھتی ہوئی تعجیل',
        c: 'Changing direction / بدلتی ہوئی سمت',
        d: 'Increasing speed / بڑھتی ہوئی رفتار',
        ans: 'a'
    },
    {
        qusion: 'Which quantity tells how fast velocity changes with time? / کون سی مقدار بتاتی ہے کہ وقت کے ساتھ سمتی رفتار کتنی تیزی سے تبدیل ہوتی ہے؟',
        a: 'Distance / فاصلہ',
        b: 'Acceleration / تعجیل',
        c: 'Displacement / نقل مکانی',
        d: 'Speed / رفتار',
        ans: 'b'
    }
];

// Chapter 3: Dynamics
const chapter3Questions = [
    {
        qusion: 'What is the branch of physics that deals with forces and their effects on motion? / طبیعیات کی وہ شاخ جو قوتوں اور حرکت پر ان کے اثرات کا مطالعہ کرتی ہے، کیا کہلاتی ہے؟',
        a: 'Kinematics / کائنی میٹکس',
        b: 'Dynamics / ڈائنامکس',
        c: 'Optics / بصریات',
        d: 'Thermodynamics / حر حرکیات',
        ans: 'b'
    },
    {
        qusion: 'What is the SI unit of force? / قوت کی SI اکائی کیا ہے؟',
        a: 'Joule / جول',
        b: 'Watt / واٹ',
        c: 'Newton / نیوٹن',
        d: 'Pascal / پاسکل',
        ans: 'c'
    },
    {
        qusion: "Which law states that an object remains at rest or in uniform motion unless acted upon by a net external force? / کون سا قانون بتاتا ہے کہ جسم سکون یا یکساں حرکت میں رہتا ہے جب تک اس پر خالص بیرونی قوت عمل نہ کرے؟",
        a: "Newton's First Law / نیوٹن کا پہلا قانون",
        b: "Newton's Second Law / نیوٹن کا دوسرا قانون",
        c: "Newton's Third Law / نیوٹن کا تیسرا قانون",
        d: 'Law of Gravitation / قانونِ کششِ ثقل',
        ans: 'a'
    },
    {
        qusion: 'The tendency of a body to resist a change in its state of motion is called: / جسم کی اپنی حرکت کی حالت میں تبدیلی کی مخالفت کرنے کی خاصیت کیا کہلاتی ہے؟',
        a: 'Momentum / مومینٹم',
        b: 'Acceleration / تعجیل',
        c: 'Friction / رگڑ',
        d: 'Inertia / جمود',
        ans: 'd'
    },
    {
        qusion: 'Which quantity is a measure of the inertia of a body? / کون سی مقدار کسی جسم کے جمود کی پیمائش کرتی ہے؟',
        a: 'Speed / رفتار',
        b: 'Mass / کمیت',
        c: 'Time / وقت',
        d: 'Distance / فاصلہ',
        ans: 'b'
    },
    {
        qusion: "According to Newton's Second Law, force is equal to: / نیوٹن کے دوسرے قانون کے مطابق قوت کس کے برابر ہے؟",
        a: 'Mass × acceleration / کمیت × تعجیل',
        b: 'Mass × speed / کمیت × رفتار',
        c: 'Distance ÷ time / فاصلہ ÷ وقت',
        d: 'Force × time / قوت × وقت',
        ans: 'a'
    },
    {
        qusion: "What is the mathematical form of Newton's Second Law for constant mass? / مستقل کمیت کے لیے نیوٹن کے دوسرے قانون کی ریاضیاتی شکل کیا ہے؟",
        a: 'W = mg',
        b: 'p = mv',
        c: 'F = ma',
        d: 'v = u + at',
        ans: 'c'
    },
    {
        qusion: 'What force is required to accelerate a 2 kg object at 3 m/s²? / 2 کلوگرام کے جسم کو 3 میٹر فی سیکنڈ مربع کی تعجیل دینے کے لیے کتنی قوت درکار ہے؟',
        a: '2 N / 2 نیوٹن',
        b: '3 N / 3 نیوٹن',
        c: '5 N / 5 نیوٹن',
        d: '6 N / 6 نیوٹن',
        ans: 'd'
    },
    {
        qusion: 'What is the momentum of a body? / کسی جسم کا مومینٹم کیا ہوتا ہے؟',
        a: 'Mass × velocity / کمیت × سمتی رفتار',
        b: 'Mass × acceleration / کمیت × تعجیل',
        c: 'Force × distance / قوت × فاصلہ',
        d: 'Distance ÷ time / فاصلہ ÷ وقت',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit of momentum? / مومینٹم کی SI اکائی کیا ہے؟',
        a: 'Newton / نیوٹن',
        b: 'kg m/s / کلوگرام میٹر فی سیکنڈ',
        c: 'Joule / جول',
        d: 'm/s² / میٹر فی سیکنڈ مربع',
        ans: 'b'
    },
    {
        qusion: 'Which law explains why a gun recoils when a bullet is fired? / گولی چلنے پر بندوق کے پیچھے کی طرف جھٹکے کی وضاحت کون سا قانون کرتا ہے؟',
        a: "Newton's First Law / نیوٹن کا پہلا قانون",
        b: "Newton's Second Law / نیوٹن کا دوسرا قانون",
        c: "Newton's Third Law / نیوٹن کا تیسرا قانون",
        d: 'Law of Inertia only / صرف قانونِ جمود',
        ans: 'c'
    },
    {
        qusion: "According to Newton's Third Law, action and reaction forces: / نیوٹن کے تیسرے قانون کے مطابق عمل اور ردِعمل کی قوتیں:",
        a: 'Act on the same body / ایک ہی جسم پر عمل کرتی ہیں',
        b: 'Always cancel each other / ہمیشہ ایک دوسرے کو ختم کرتی ہیں',
        c: 'Have different magnitudes / مختلف مقدار کی ہوتی ہیں',
        d: 'Are equal and opposite / برابر اور مخالف سمت میں ہوتی ہیں',
        ans: 'd'
    },
    {
        qusion: 'Why do action and reaction forces not cancel each other? / عمل اور ردِعمل کی قوتیں ایک دوسرے کو ختم کیوں نہیں کرتیں؟',
        a: 'They act on different bodies / وہ مختلف اجسام پر عمل کرتی ہیں',
        b: 'They act in the same direction / وہ ایک ہی سمت میں عمل کرتی ہیں',
        c: 'They have unequal magnitudes / ان کی مقدار مختلف ہوتی ہے',
        d: 'They are not forces / وہ قوتیں نہیں ہوتیں',
        ans: 'a'
    },
    {
        qusion: 'What is the weight of a 5 kg object on Earth if g = 10 m/s²? / اگر g = 10 میٹر فی سیکنڈ مربع ہو تو زمین پر 5 کلوگرام کے جسم کا وزن کیا ہوگا؟',
        a: '5 N / 5 نیوٹن',
        b: '50 N / 50 نیوٹن',
        c: '15 N / 15 نیوٹن',
        d: '500 N / 500 نیوٹن',
        ans: 'b'
    },
    {
        qusion: 'Which formula is used to calculate the weight of an object? / کسی جسم کا وزن معلوم کرنے کے لیے کون سا فارمولا استعمال ہوتا ہے؟',
        a: 'F = ma',
        b: 'p = mv',
        c: 'W = mg',
        d: 'v = u + at',
        ans: 'c'
    },
    {
        qusion: 'What is the difference between mass and weight? / کمیت اور وزن میں کیا فرق ہے؟',
        a: 'Mass is measured in newtons / کمیت نیوٹن میں ناپی جاتی ہے',
        b: 'Weight is always constant everywhere / وزن ہر جگہ مستقل ہوتا ہے',
        c: 'Mass depends on gravity / کمیت کششِ ثقل پر منحصر ہے',
        d: 'Mass is measured in kg, weight in N / کمیت کلوگرام اور وزن نیوٹن میں ناپا جاتا ہے',
        ans: 'd'
    },
    {
        qusion: 'What is friction? / رگڑ کیا ہے؟',
        a: 'A force that opposes relative motion / ایسی قوت جو نسبتی حرکت کی مخالفت کرتی ہے',
        b: 'A force that always increases speed / ایسی قوت جو ہمیشہ رفتار بڑھاتی ہے',
        c: 'A type of mass / کمیت کی ایک قسم',
        d: 'A unit of acceleration / تعجیل کی اکائی',
        ans: 'a'
    },
    {
        qusion: 'Which force helps us walk without slipping? / کون سی قوت ہمیں پھسلے بغیر چلنے میں مدد دیتی ہے؟',
        a: 'Magnetic force / مقناطیسی قوت',
        b: 'Friction / رگڑ',
        c: 'Gravitational force only / صرف ثقلی قوت',
        d: 'Electrostatic force / برقی ساکن قوت',
        ans: 'b'
    },
    {
        qusion: 'What happens to the acceleration of a body if the net force doubles while mass remains constant? / اگر کمیت مستقل رہے اور خالص قوت دوگنی ہو جائے تو جسم کی تعجیل پر کیا اثر ہوگا؟',
        a: 'It becomes half / آدھی ہو جائے گی',
        b: 'It becomes zero / صفر ہو جائے گی',
        c: 'It doubles / دوگنی ہو جائے گی',
        d: 'It remains unchanged / تبدیل نہیں ہوگی',
        ans: 'c'
    },
    {
        qusion: 'If the same force acts on a body with twice the mass, its acceleration becomes: / اگر ایک ہی قوت دوگنی کمیت والے جسم پر عمل کرے تو اس کی تعجیل کیا ہوگی؟',
        a: 'Double / دوگنی',
        b: 'Four times / چار گنا',
        c: 'Unchanged / تبدیل نہیں ہوگی',
        d: 'Half / آدھی',
        ans: 'd'
    },
    {
        qusion: 'A 4 kg object moves at 3 m/s. What is its momentum? / 4 کلوگرام کا جسم 3 میٹر فی سیکنڈ کی رفتار سے حرکت کرتا ہے۔ اس کا مومینٹم کیا ہے؟',
        a: '12 kg m/s / 12 کلوگرام میٹر فی سیکنڈ',
        b: '7 kg m/s / 7 کلوگرام میٹر فی سیکنڈ',
        c: '1.33 kg m/s / 1.33 کلوگرام میٹر فی سیکنڈ',
        d: '4 kg m/s / 4 کلوگرام میٹر فی سیکنڈ',
        ans: 'a'
    },
    {
        qusion: 'What is the momentum of a stationary object? / ساکن جسم کا مومینٹم کیا ہوتا ہے؟',
        a: 'Equal to its mass / اس کی کمیت کے برابر',
        b: 'Zero / صفر',
        c: 'Infinite / لامحدود',
        d: 'Equal to its weight / اس کے وزن کے برابر',
        ans: 'b'
    },
    {
        qusion: 'The law of conservation of momentum applies to an isolated system when: / قانونِ بقائے مومینٹم ایک الگ تھلگ نظام میں کب لاگو ہوتا ہے؟',
        a: 'Mass becomes zero / کمیت صفر ہو جائے',
        b: 'All objects stop moving / تمام اجسام رک جائیں',
        c: 'Net external force is zero / خالص بیرونی قوت صفر ہو',
        d: 'Friction is always maximum / رگڑ ہمیشہ زیادہ سے زیادہ ہو',
        ans: 'c'
    },
    {
        qusion: 'Why do passengers tend to move forward when a moving bus stops suddenly? / چلتی ہوئی بس اچانک رکنے پر مسافر آگے کی طرف کیوں جھک جاتے ہیں؟',
        a: 'Due to magnetism / مقناطیسیت کی وجہ سے',
        b: 'Due to a decrease in mass / کمیت میں کمی کی وجہ سے',
        c: 'Due to an increase in weight / وزن میں اضافے کی وجہ سے',
        d: 'Due to inertia of motion / حرکتی جمود کی وجہ سے',
        ans: 'd'
    },
    {
        qusion: 'Which statement about action and reaction forces is correct? / عمل اور ردِعمل کی قوتوں کے بارے میں کون سا بیان درست ہے؟',
        a: 'They are equal in magnitude and opposite in direction / ان کی مقدار برابر اور سمت مخالف ہوتی ہے',
        b: 'They always act on the same object / وہ ہمیشہ ایک ہی جسم پر عمل کرتی ہیں',
        c: 'Action is always greater than reaction / عمل ہمیشہ ردِعمل سے زیادہ ہوتا ہے',
        d: 'They act at different times only / وہ صرف مختلف اوقات میں عمل کرتی ہیں',
        ans: 'a'
    }
];

// Chapter 4: Turning Effect of Forces
const chapter4Questions = [

    {
        qusion: 'What is the turning effect of a force called? / قوت کے گھمانے والے اثر کو کیا کہتے ہیں؟',
        a: 'Momentum / مومینٹم',
        b: 'Moment of force / قوت کا مومنٹ',
        c: 'Pressure / دباؤ',
        d: 'Energy / توانائی',
        ans: 'b'
    },

    {
        qusion: 'What is the SI unit of moment of force? / قوت کے مومنٹ کی SI اکائی کیا ہے؟',
        a: 'Newton / نیوٹن',
        b: 'Joule / جول',
        c: 'Newton metre / نیوٹن میٹر',
        d: 'Watt / واٹ',
        ans: 'c'
    },

    {
        qusion: 'The moment of force is calculated by multiplying force by: / قوت کا مومنٹ معلوم کرنے کے لیے قوت کو کس مقدار سے ضرب دی جاتی ہے؟',
        a: 'Perpendicular distance from the pivot / محور سے عمودی فاصلہ',
        b: 'Mass of the object / جسم کی کمیت',
        c: 'Time taken / لیا گیا وقت',
        d: 'Velocity of the object / جسم کی سمتی رفتار',
        ans: 'a'
    },

    {
        qusion: 'Which formula represents the moment of force? / قوت کے مومنٹ کا فارمولا کون سا ہے؟',
        a: 'Force = mass × acceleration / قوت = کمیت × تعجیل',
        b: 'Pressure = force ÷ area / دباؤ = قوت ÷ رقبہ',
        c: 'Momentum = mass × velocity / مومینٹم = کمیت × سمتی رفتار',
        d: 'Moment = force × perpendicular distance / مومنٹ = قوت × عمودی فاصلہ',
        ans: 'd'
    },

    {
        qusion: 'What is the fixed point about which a body rotates called? / وہ مقررہ نقطہ جس کے گرد جسم گھومتا ہے کیا کہلاتا ہے؟',
        a: 'Centre of mass / مرکزِ کمیت',
        b: 'Pivot / محور',
        c: 'Endpoint / آخری نقطہ',
        d: 'Friction point / رگڑ کا نقطہ',
        ans: 'b'
    },

    {
        qusion: 'A force of 10 N acts at a perpendicular distance of 2 m from a pivot. What is its moment? / محور سے 2 میٹر عمودی فاصلے پر 10 نیوٹن قوت عمل کرتی ہے۔ مومنٹ کتنا ہوگا؟',
        a: '5 N m / 5 نیوٹن میٹر',
        b: '12 N m / 12 نیوٹن میٹر',
        c: '20 N m / 20 نیوٹن میٹر',
        d: '30 N m / 30 نیوٹن میٹر',
        ans: 'c'
    },

    {
        qusion: 'The moment of a force increases when the perpendicular distance from the pivot: / قوت کا مومنٹ کب بڑھتا ہے جب محور سے عمودی فاصلہ:',
        a: 'Increases / بڑھتا ہے',
        b: 'Becomes zero / صفر ہو جاتا ہے',
        c: 'Always decreases / ہمیشہ کم ہوتا ہے',
        d: 'Remains zero / صفر رہتا ہے',
        ans: 'a'
    },

    {
        qusion: 'A force acting directly through the pivot produces what moment about that pivot? / محور سے براہِ راست گزرنے والی قوت اس محور کے بارے میں کتنا مومنٹ پیدا کرتی ہے؟',
        a: 'Maximum moment / زیادہ سے زیادہ مومنٹ',
        b: 'Infinite moment / لامحدود مومنٹ',
        c: 'Negative moment only / صرف منفی مومنٹ',
        d: 'Zero moment / صفر مومنٹ',
        ans: 'd'
    },

    {
        qusion: 'Which direction of rotation is produced by a clockwise moment? / گھڑی کی سوئیوں کی سمت مومنٹ کس سمت میں گردش پیدا کرتا ہے؟',
        a: 'Upward / اوپر کی طرف',
        b: 'Clockwise / گھڑی کی سوئیوں کی سمت',
        c: 'Anticlockwise / گھڑی کی سوئیوں کے مخالف سمت',
        d: 'Straight-line motion / سیدھی لکیر میں حرکت',
        ans: 'b'
    },

    {
        qusion: 'What is the direction of an anticlockwise moment? / گھڑی کی سوئیوں کے مخالف مومنٹ کی سمت کیا ہوتی ہے؟',
        a: 'Clockwise / گھڑی کی سوئیوں کی سمت',
        b: 'Downward / نیچے کی طرف',
        c: 'Anticlockwise / گھڑی کی سوئیوں کے مخالف سمت',
        d: 'No rotation / کوئی گردش نہیں',
        ans: 'c'
    },

    {
        qusion: 'According to the principle of moments, a body in rotational equilibrium has: / اصولِ مومنٹس کے مطابق گردشی توازن میں موجود جسم کے لیے:',
        a: 'Total clockwise moment equal to total anticlockwise moment / کل گھڑی وار مومنٹ کل مخالف گھڑی وار مومنٹ کے برابر ہوتا ہے',
        b: 'Only clockwise moments / صرف گھڑی وار مومنٹس ہوتے ہیں',
        c: 'Only anticlockwise moments / صرف مخالف گھڑی وار مومنٹس ہوتے ہیں',
        d: 'No forces acting on it / اس پر کوئی قوت عمل نہیں کرتی',
        ans: 'a'
    },

    {
        qusion: 'A balanced seesaw is an example of: / متوازن سی سا کس اصول کی مثال ہے؟',
        a: 'Conservation of energy / بقائے توانائی',
        b: 'Newton’s law of gravitation / نیوٹن کا قانونِ کششِ ثقل',
        c: 'Law of reflection / قانونِ انعکاس',
        d: 'Principle of moments / اصولِ مومنٹس',
        ans: 'd'
    },

    {
        qusion: 'If a force of 5 N acts perpendicularly at a distance of 3 m from a pivot, its moment is: / اگر محور سے 3 میٹر فاصلے پر 5 نیوٹن قوت عمودی طور پر عمل کرے تو مومنٹ کتنا ہوگا؟',
        a: '8 N m / 8 نیوٹن میٹر',
        b: '15 N m / 15 نیوٹن میٹر',
        c: '2 N m / 2 نیوٹن میٹر',
        d: '10 N m / 10 نیوٹن میٹر',
        ans: 'b'
    },

    {
        qusion: 'For a force to produce the maximum moment at a given distance, it should act: / مقررہ فاصلے پر زیادہ سے زیادہ مومنٹ پیدا کرنے کے لیے قوت کس زاویے پر عمل کرے؟',
        a: 'Parallel to the lever / لیور کے متوازی',
        b: 'Along the lever / لیور کے ساتھ',
        c: 'Perpendicular to the lever / لیور کے عموداً',
        d: 'Through the pivot / محور سے گزرتے ہوئے',
        ans: 'c'
    },

    {
        qusion: 'What is the centre of mass of an object? / کسی جسم کا مرکزِ کمیت کیا ہوتا ہے؟',
        a: 'The point at which its mass can be considered concentrated / وہ نقطہ جہاں جسم کی کمیت کو مرکوز تصور کیا جا سکتا ہے',
        b: 'The point farthest from Earth / زمین سے سب سے دور نقطہ',
        c: 'The point where its speed is maximum / وہ نقطہ جہاں رفتار زیادہ سے زیادہ ہو',
        d: 'The point where friction is always zero / وہ نقطہ جہاں رگڑ ہمیشہ صفر ہو',
        ans: 'a'
    },

    {
        qusion: 'Where is the centre of mass of a uniform, symmetrical ruler? / یکساں اور متناسب پیمانے کا مرکزِ کمیت کہاں ہوتا ہے؟',
        a: 'At one end / ایک سرے پر',
        b: 'Outside the ruler / پیمانے سے باہر',
        c: 'At a quarter of its length / اس کی لمبائی کے ایک چوتھائی پر',
        d: 'At its midpoint / اس کے درمیانی نقطے پر',
        ans: 'd'
    },

    {
        qusion: 'A couple consists of two forces that are: / ایک کپل دو ایسی قوتوں پر مشتمل ہوتا ہے جو:',
        a: 'Equal and act in the same direction along the same line / برابر ہوں اور ایک ہی خط میں ایک سمت میں عمل کریں',
        b: 'Equal, opposite and parallel, acting along different lines / برابر، مخالف سمت اور متوازی ہوں اور مختلف خطوط پر عمل کریں',
        c: 'Unequal and perpendicular / غیر برابر اور عموداً ہوں',
        d: 'Always directed towards the pivot / ہمیشہ محور کی طرف ہوں',
        ans: 'b'
    },

    {
        qusion: 'What effect does a couple produce on a body? / کپل کسی جسم پر کیا اثر پیدا کرتا ہے؟',
        a: 'Only linear motion / صرف خطی حرکت',
        b: 'Only a change in mass / صرف کمیت میں تبدیلی',
        c: 'Rotation / گردش',
        d: 'No effect / کوئی اثر نہیں',
        ans: 'c'
    },

    {
        qusion: 'Which everyday object commonly works as a lever? / روزمرہ کی زندگی میں کون سی چیز عام طور پر لیور کے طور پر کام کرتی ہے؟',
        a: 'A seesaw / سی سا',
        b: 'A thermometer / تھرمامیٹر',
        c: 'A glass of water / پانی کا گلاس',
        d: 'A battery / بیٹری',
        ans: 'a'
    },

    {
        qusion: 'What is the main purpose of using a longer spanner? / لمبی اسپینر استعمال کرنے کا بنیادی مقصد کیا ہے؟',
        a: 'To reduce the mass of a nut / نٹ کی کمیت کم کرنا',
        b: 'To eliminate gravity / کششِ ثقل ختم کرنا',
        c: 'To reduce the force to zero / قوت کو صفر کرنا',
        d: 'To produce a greater turning effect with the same force / اسی قوت سے زیادہ گھمانے والا اثر پیدا کرنا',
        ans: 'd'
    },

    {
        qusion: 'A force of 8 N produces a moment of 24 N m. What is its perpendicular distance from the pivot? / 8 نیوٹن قوت 24 نیوٹن میٹر مومنٹ پیدا کرتی ہے۔ محور سے عمودی فاصلہ کتنا ہے؟',
        a: '2 m / 2 میٹر',
        b: '3 m / 3 میٹر',
        c: '4 m / 4 میٹر',
        d: '6 m / 6 میٹر',
        ans: 'b'
    },

    {
        qusion: 'A body is in translational equilibrium when: / کوئی جسم خطی توازن میں کب ہوتا ہے؟',
        a: 'Its speed must be increasing / اس کی رفتار لازماً بڑھ رہی ہو',
        b: 'It must rotate continuously / اسے مسلسل گھومنا چاہیے',
        c: 'The resultant force on it is zero / اس پر خالص قوت صفر ہو',
        d: 'Its mass becomes zero / اس کی کمیت صفر ہو جائے',
        ans: 'c'
    },

    {
        qusion: 'Which condition is required for complete mechanical equilibrium? / مکمل میکانی توازن کے لیے کون سی شرط ضروری ہے؟',
        a: 'Both resultant force and resultant moment are zero / خالص قوت اور خالص مومنٹ دونوں صفر ہوں',
        b: 'Only the weight is zero / صرف وزن صفر ہو',
        c: 'The body must be moving faster / جسم تیز حرکت کر رہا ہو',
        d: 'The body must have no mass / جسم کی کمیت نہ ہو',
        ans: 'a'
    },

    {
        qusion: 'If the force doubles while the perpendicular distance remains constant, the moment: / اگر عمودی فاصلہ مستقل رہے اور قوت دوگنی ہو جائے تو مومنٹ:',
        a: 'Becomes half / آدھا ہو جاتا ہے',
        b: 'Becomes zero / صفر ہو جاتا ہے',
        c: 'Remains unchanged / تبدیل نہیں ہوتا',
        d: 'Doubles / دوگنا ہو جاتا ہے',
        ans: 'd'
    },

    {
        qusion: 'Why is a door handle placed far from its hinges? / دروازے کا ہینڈل قبضوں سے دور کیوں لگایا جاتا ہے؟',
        a: 'To increase the mass of the door / دروازے کی کمیت بڑھانے کے لیے',
        b: 'To produce a larger moment with less force / کم قوت سے زیادہ مومنٹ پیدا کرنے کے لیے',
        c: 'To reduce the door’s width / دروازے کی چوڑائی کم کرنے کے لیے',
        d: 'To prevent all friction / تمام رگڑ ختم کرنے کے لیے',
        ans: 'b'
    }

];

// Chapter 5 — Work, Energy and Power
const chapter5Questions = [

    {
        qusion: 'What is work done in physics? / طبیعیات میں کام سے کیا مراد ہے؟',
        a: 'Force multiplied by displacement in the direction of force / قوت اور قوت کی سمت میں نقل مکانی کا حاصلِ ضرب',
        b: 'Mass multiplied by velocity / کمیت اور سمتی رفتار کا حاصلِ ضرب',
        c: 'Distance divided by time / فاصلے کو وقت پر تقسیم کرنا',
        d: 'Mass multiplied by acceleration / کمیت اور تعجیل کا حاصلِ ضرب',
        ans: 'a'
    },

    {
        qusion: 'What is the SI unit of work? / کام کی SI اکائی کیا ہے؟',
        a: 'Newton / نیوٹن',
        b: 'Watt / واٹ',
        c: 'Joule / جول',
        d: 'Pascal / پاسکل',
        ans: 'c'
    },

    {
        qusion: 'When is work done by a force equal to zero? / قوت کے ذریعے کیا گیا کام کب صفر ہوتا ہے؟',
        a: 'When force is very large / جب قوت بہت زیادہ ہو',
        b: 'When displacement is zero / جب نقل مکانی صفر ہو',
        c: 'When mass is large / جب کمیت زیادہ ہو',
        d: 'When time is short / جب وقت کم ہو',
        ans: 'b'
    },

    {
        qusion: 'A force of 10 N moves an object 5 m in the direction of the force. How much work is done? / 10 نیوٹن قوت کسی جسم کو اپنی سمت میں 5 میٹر حرکت دیتی ہے۔ کتنا کام ہوتا ہے؟',
        a: '2 J / 2 جول',
        b: '15 J / 15 جول',
        c: '50 J / 50 جول',
        d: '100 J / 100 جول',
        ans: 'c'
    },

    {
        qusion: 'Which formula is used to calculate work when force and displacement are in the same direction? / جب قوت اور نقل مکانی ایک ہی سمت میں ہوں تو کام معلوم کرنے کا فارمولا کون سا ہے؟',
        a: 'W = F × d / کام = قوت × نقل مکانی',
        b: 'W = m × v / کام = کمیت × سمتی رفتار',
        c: 'W = F ÷ d / کام = قوت ÷ نقل مکانی',
        d: 'W = m × a / کام = کمیت × تعجیل',
        ans: 'a'
    },

    {
        qusion: 'What is energy? / توانائی کیا ہے؟',
        a: 'The rate of doing work / کام کرنے کی شرح',
        b: 'The force acting on an object / جسم پر عمل کرنے والی قوت',
        c: 'The distance travelled per second / فی سیکنڈ طے کیا گیا فاصلہ',
        d: 'The ability to do work / کام کرنے کی صلاحیت',
        ans: 'd'
    },

    {
        qusion: 'What is the SI unit of energy? / توانائی کی SI اکائی کیا ہے؟',
        a: 'Watt / واٹ',
        b: 'Joule / جول',
        c: 'Newton / نیوٹن',
        d: 'Metre / میٹر',
        ans: 'b'
    },

    {
        qusion: 'Which type of energy does a moving object possess? / حرکت کرتے ہوئے جسم میں کس قسم کی توانائی ہوتی ہے؟',
        a: 'Chemical energy / کیمیائی توانائی',
        b: 'Gravitational potential energy only / صرف ثقلی وضعی توانائی',
        c: 'Kinetic energy / حرکی توانائی',
        d: 'Nuclear energy / جوہری توانائی',
        ans: 'c'
    },

    {
        qusion: 'Which formula represents kinetic energy? / حرکی توانائی کا فارمولا کون سا ہے؟',
        a: 'KE = ½mv² / حرکی توانائی = ½ × کمیت × رفتار کا مربع',
        b: 'KE = mg / حرکی توانائی = کمیت × ثقلی تعجیل',
        c: 'KE = Fd / حرکی توانائی = قوت × فاصلہ',
        d: 'KE = W/t / حرکی توانائی = کام ÷ وقت',
        ans: 'a'
    },

    {
        qusion: 'What happens to kinetic energy if the speed of an object doubles while its mass remains constant? / اگر جسم کی کمیت مستقل رہے اور رفتار دوگنی ہو جائے تو حرکی توانائی پر کیا اثر ہوگا؟',
        a: 'It becomes half / آدھی ہو جائے گی',
        b: 'It doubles / دوگنی ہو جائے گی',
        c: 'It becomes three times / تین گنا ہو جائے گی',
        d: 'It becomes four times / چار گنا ہو جائے گی',
        ans: 'd'
    },

    {
        qusion: 'A 2 kg object moves at 3 m/s. What is its kinetic energy? / 2 کلوگرام کا جسم 3 میٹر فی سیکنڈ کی رفتار سے حرکت کرتا ہے۔ اس کی حرکی توانائی کیا ہے؟',
        a: '3 J / 3 جول',
        b: '9 J / 9 جول',
        c: '6 J / 6 جول',
        d: '18 J / 18 جول',
        ans: 'b'
    },

    {
        qusion: 'What is gravitational potential energy? / ثقلی وضعی توانائی کیا ہے؟',
        a: 'Energy due to motion / حرکت کی وجہ سے توانائی',
        b: 'Energy due to electric current / برقی رو کی وجہ سے توانائی',
        c: 'Energy due to position in a gravitational field / ثقلی میدان میں مقام کی وجہ سے توانائی',
        d: 'Energy transferred per second / فی سیکنڈ منتقل ہونے والی توانائی',
        ans: 'c'
    },

    {
        qusion: 'Which formula is used for gravitational potential energy near Earth’s surface? / زمین کی سطح کے قریب ثقلی وضعی توانائی کا فارمولا کون سا ہے؟',
        a: 'GPE = mgh / وضعی توانائی = کمیت × ثقلی تعجیل × بلندی',
        b: 'GPE = ½mv² / وضعی توانائی = ½ × کمیت × رفتار کا مربع',
        c: 'GPE = F/d / وضعی توانائی = قوت ÷ فاصلہ',
        d: 'GPE = P/t / وضعی توانائی = طاقت ÷ وقت',
        ans: 'a'
    },

    {
        qusion: 'A 2 kg object is raised to a height of 5 m. If g = 10 m/s², what is its gain in gravitational potential energy? / 2 کلوگرام کے جسم کو 5 میٹر بلندی تک اٹھایا جاتا ہے۔ اگر g = 10 m/s² ہو تو وضعی توانائی میں اضافہ کتنا ہوگا؟',
        a: '10 J / 10 جول',
        b: '25 J / 25 جول',
        c: '50 J / 50 جول',
        d: '100 J / 100 جول',
        ans: 'd'
    },

    {
        qusion: 'What is power? / طاقت سے کیا مراد ہے؟',
        a: 'The amount of mass in an object / جسم میں کمیت کی مقدار',
        b: 'The rate of doing work / کام کرنے کی شرح',
        c: 'The distance moved by an object / جسم کی طے کردہ مسافت',
        d: 'The force per unit area / فی اکائی رقبہ قوت',
        ans: 'b'
    },

    {
        qusion: 'What is the SI unit of power? / طاقت کی SI اکائی کیا ہے؟',
        a: 'Joule / جول',
        b: 'Newton / نیوٹن',
        c: 'Watt / واٹ',
        d: 'Kilogram / کلوگرام',
        ans: 'c'
    },

    {
        qusion: 'Which formula is used to calculate power? / طاقت معلوم کرنے کا فارمولا کون سا ہے؟',
        a: 'P = W/t / طاقت = کام ÷ وقت',
        b: 'P = m/v / طاقت = کمیت ÷ رفتار',
        c: 'P = F × t / طاقت = قوت × وقت',
        d: 'P = m × g / طاقت = کمیت × ثقلی تعجیل',
        ans: 'a'
    },

    {
        qusion: 'A machine does 200 J of work in 10 s. What is its power? / ایک مشین 10 سیکنڈ میں 200 جول کام کرتی ہے۔ اس کی طاقت کتنی ہے؟',
        a: '10 W / 10 واٹ',
        b: '15 W / 15 واٹ',
        c: '20 W / 20 واٹ',
        d: '2000 W / 2000 واٹ',
        ans: 'c'
    },

    {
        qusion: 'One watt is equal to: / ایک واٹ کس کے برابر ہے؟',
        a: 'One joule per second / ایک جول فی سیکنڈ',
        b: 'One newton per metre / ایک نیوٹن فی میٹر',
        c: 'One kilogram per second / ایک کلوگرام فی سیکنڈ',
        d: 'One metre per second / ایک میٹر فی سیکنڈ',
        ans: 'a'
    },

    {
        qusion: 'What is the principle of conservation of energy? / قانونِ بقائے توانائی کیا بیان کرتا ہے؟',
        a: 'Energy is always destroyed / توانائی ہمیشہ ختم ہو جاتی ہے',
        b: 'Energy can be created from nothing / توانائی بغیر کسی سبب کے پیدا ہو سکتی ہے',
        c: 'Energy always decreases to zero / توانائی ہمیشہ کم ہو کر صفر ہو جاتی ہے',
        d: 'Energy cannot be created or destroyed, but can change form / توانائی نہ پیدا کی جا سکتی ہے نہ تباہ، بلکہ ایک شکل سے دوسری شکل میں تبدیل ہوتی ہے',
        ans: 'd'
    },

    {
        qusion: 'When a ball falls freely, its gravitational potential energy is converted mainly into: / جب گیند آزادانہ طور پر گرتی ہے تو اس کی ثقلی وضعی توانائی بنیادی طور پر کس میں تبدیل ہوتی ہے؟',
        a: 'Chemical energy / کیمیائی توانائی',
        b: 'Kinetic energy / حرکی توانائی',
        c: 'Nuclear energy / جوہری توانائی',
        d: 'Electrical energy / برقی توانائی',
        ans: 'b'
    },

    {
        qusion: 'What is the efficiency of a machine? / کسی مشین کی کارکردگی کیا ہوتی ہے؟',
        a: 'Input energy multiplied by time / حاصل کردہ توانائی کو وقت سے ضرب دینا',
        b: 'Total mass divided by force / کل کمیت کو قوت پر تقسیم کرنا',
        c: 'Useful output energy divided by input energy, multiplied by 100% / مفید حاصل شدہ توانائی کو دی گئی توانائی پر تقسیم کرکے 100 فیصد سے ضرب دینا',
        d: 'Distance divided by acceleration / فاصلے کو تعجیل پر تقسیم کرنا',
        ans: 'c'
    },

    {
        qusion: 'A machine receives 500 J of energy and gives 400 J of useful output energy. What is its efficiency? / ایک مشین 500 جول توانائی حاصل کرتی ہے اور 400 جول مفید توانائی دیتی ہے۔ اس کی کارکردگی کتنی ہے؟',
        a: '80% / 80 فیصد',
        b: '20% / 20 فیصد',
        c: '50% / 50 فیصد',
        d: '125% / 125 فیصد',
        ans: 'a'
    },

    {
        qusion: 'Why is the efficiency of a practical machine usually less than 100%? / عملی مشین کی کارکردگی عموماً 100 فیصد سے کم کیوں ہوتی ہے؟',
        a: 'Energy is completely destroyed / توانائی مکمل طور پر تباہ ہو جاتی ہے',
        b: 'The input energy is always zero / دی گئی توانائی ہمیشہ صفر ہوتی ہے',
        c: 'The machine creates extra energy / مشین اضافی توانائی پیدا کرتی ہے',
        d: 'Some energy is transferred to the surroundings, for example as heat or sound / کچھ توانائی حرارت یا آواز کی صورت میں ماحول میں منتقل ہو جاتی ہے',
        ans: 'd'
    },

    {
        qusion: 'Which of the following is a renewable energy source? / درج ذیل میں سے توانائی کا قابلِ تجدید ذریعہ کون سا ہے؟',
        a: 'Coal / کوئلہ',
        b: 'Solar energy / شمسی توانائی',
        c: 'Petroleum / پٹرولیم',
        d: 'Natural gas / قدرتی گیس',
        ans: 'b'
    },

    {
        qusion: 'Which energy source is a fossil fuel? / توانائی کا کون سا ذریعہ فوسل فیول ہے؟',
        a: 'Wind / ہوا',
        b: 'Sunlight / سورج کی روشنی',
        c: 'Coal / کوئلہ',
        d: 'Flowing water / بہتا ہوا پانی',
        ans: 'c'
    }

];

//  Chapter 6
const chapter6Questions = [

    {
        qusion: 'What can a force do to a solid object? / قوت کسی ٹھوس جسم میں کیا تبدیلی پیدا کر سکتی ہے؟',
        a: 'Change only its colour / صرف رنگ تبدیل کر سکتی ہے',
        b: 'Change its size or shape / اس کا سائز یا شکل تبدیل کر سکتی ہے',
        c: 'Always change its mass / ہمیشہ اس کی کمیت تبدیل کر سکتی ہے',
        d: 'Destroy its matter / اس کے مادے کو ختم کر سکتی ہے',
        ans: 'b'
    },

    {
        qusion: 'What is deformation of a solid? / ٹھوس جسم کی شکل یا سائز میں تبدیلی کو کیا کہتے ہیں؟',
        a: 'A change in temperature only / صرف درجہ حرارت میں تبدیلی',
        b: 'A change in mass / کمیت میں تبدیلی',
        c: 'A change in shape or size due to an applied force / لگائی گئی قوت کی وجہ سے شکل یا سائز میں تبدیلی',
        d: 'A change in colour / رنگ میں تبدیلی',
        ans: 'c'
    },

    {
        qusion: 'What is elasticity? / لچک سے کیا مراد ہے؟',
        a: 'The ability of a material to regain its original shape after the deforming force is removed / قوت ہٹانے کے بعد مادے کی اپنی اصل شکل بحال کرنے کی صلاحیت',
        b: 'The ability to increase mass / کمیت بڑھانے کی صلاحیت',
        c: 'The ability to produce heat / حرارت پیدا کرنے کی صلاحیت',
        d: 'The ability to remain permanently deformed / مستقل طور پر بدلی ہوئی شکل میں رہنے کی صلاحیت',
        ans: 'a'
    },

    {
        qusion: 'What does Hooke’s law state? / قانونِ ہوک کیا بیان کرتا ہے؟',
        a: 'Density is proportional to volume / کثافت حجم کے متناسب ہے',
        b: 'Pressure is always zero / دباؤ ہمیشہ صفر ہوتا ہے',
        c: 'Mass is proportional to temperature / کمیت درجہ حرارت کے متناسب ہے',
        d: 'Extension is proportional to applied force within the limit of proportionality / حدِ تناسب کے اندر بڑھاؤ لگائی گئی قوت کے متناسب ہوتا ہے',
        ans: 'd'
    },

    {
        qusion: 'Which equation is used to calculate the spring constant? / اسپرنگ کانسٹنٹ معلوم کرنے کے لیے کون سی مساوات استعمال ہوتی ہے؟',
        a: 'k = x/F',
        b: 'k = F/x',
        c: 'k = F × x',
        d: 'k = m × g',
        ans: 'b'
    },

    {
        qusion: 'What is the SI unit of the spring constant? / اسپرنگ کانسٹنٹ کی SI اکائی کیا ہے؟',
        a: 'N / نیوٹن',
        b: 'J / جول',
        c: 'N/m / نیوٹن فی میٹر',
        d: 'kg/m³ / کلوگرام فی مکعب میٹر',
        ans: 'c'
    },

    {
        qusion: 'A spring extends by 0.2 m when a force of 10 N is applied. What is its spring constant? / 10 نیوٹن قوت لگانے سے اسپرنگ 0.2 میٹر بڑھتا ہے۔ اس کا اسپرنگ کانسٹنٹ کتنا ہے؟',
        a: '50 N/m / 50 نیوٹن فی میٹر',
        b: '2 N/m / 2 نیوٹن فی میٹر',
        c: '5 N/m / 5 نیوٹن فی میٹر',
        d: '20 N/m / 20 نیوٹن فی میٹر',
        ans: 'a'
    },

    {
        qusion: 'On a load-extension graph, what does the limit of proportionality represent? / لوڈ-ایکسٹینشن گراف میں حدِ تناسب کیا ظاہر کرتی ہے؟',
        a: 'The point where the load becomes zero / وہ نقطہ جہاں لوڈ صفر ہو جاتا ہے',
        b: 'The point where the object loses all its mass / وہ نقطہ جہاں جسم اپنی تمام کمیت کھو دیتا ہے',
        c: 'The point beyond which load and extension are no longer directly proportional / وہ نقطہ جس کے بعد لوڈ اور بڑھاؤ براہِ راست متناسب نہیں رہتے',
        d: 'The point where gravity disappears / وہ نقطہ جہاں کششِ ثقل ختم ہو جاتی ہے',
        ans: 'c'
    },

    {
        qusion: 'What is density? / کثافت کیا ہے؟',
        a: 'Volume per unit time / فی اکائی وقت حجم',
        b: 'Mass per unit volume / فی اکائی حجم کمیت',
        c: 'Force per unit area / فی اکائی رقبہ قوت',
        d: 'Distance per unit time / فی اکائی وقت فاصلہ',
        ans: 'b'
    },

    {
        qusion: 'Which formula is used to calculate density? / کثافت معلوم کرنے کے لیے کون سا فارمولا استعمال ہوتا ہے؟',
        a: 'Density = volume × mass / کثافت = حجم × کمیت',
        b: 'Density = force / area / کثافت = قوت ÷ رقبہ',
        c: 'Density = mass × volume / کثافت = کمیت × حجم',
        d: 'Density = mass / volume / کثافت = کمیت ÷ حجم',
        ans: 'd'
    },

    {
        qusion: 'What is the SI unit of density? / کثافت کی SI اکائی کیا ہے؟',
        a: 'kg/m³ / کلوگرام فی مکعب میٹر',
        b: 'N/m² / نیوٹن فی مربع میٹر',
        c: 'N/m / نیوٹن فی میٹر',
        d: 'kg m/s / کلوگرام میٹر فی سیکنڈ',
        ans: 'a'
    },

    {
        qusion: 'An object has a mass of 6 kg and a volume of 2 m³. What is its density? / ایک جسم کی کمیت 6 کلوگرام اور حجم 2 مکعب میٹر ہے۔ اس کی کثافت کیا ہے؟',
        a: '12 kg/m³',
        b: '4 kg/m³',
        c: '3 kg/m³',
        d: '8 kg/m³',
        ans: 'c'
    },

    {
        qusion: 'What is pressure? / دباؤ کیا ہے؟',
        a: 'Mass per unit volume / فی اکائی حجم کمیت',
        b: 'Force acting per unit area / فی اکائی رقبہ عمل کرنے والی قوت',
        c: 'Distance travelled per second / فی سیکنڈ طے کیا گیا فاصلہ',
        d: 'Energy stored in an object / جسم میں ذخیرہ شدہ توانائی',
        ans: 'b'
    },

    {
        qusion: 'What is the SI unit of pressure? / دباؤ کی SI اکائی کیا ہے؟',
        a: 'Joule / جول',
        b: 'Watt / واٹ',
        c: 'Newton / نیوٹن',
        d: 'Pascal / پاسکل',
        ans: 'd'
    },

    {
        qusion: 'Which formula represents pressure? / دباؤ کا فارمولا کون سا ہے؟',
        a: 'P = F/A',
        b: 'P = m/V',
        c: 'P = F × A',
        d: 'P = V/m',
        ans: 'a'
    },

    {
        qusion: 'A force of 100 N acts on an area of 2 m². What pressure is produced? / 100 نیوٹن قوت 2 مربع میٹر رقبے پر عمل کرتی ہے۔ پیدا ہونے والا دباؤ کتنا ہے؟',
        a: '200 Pa / 200 پاسکل',
        b: '50 Pa / 50 پاسکل',
        c: '102 Pa / 102 پاسکل',
        d: '25 Pa / 25 پاسکل',
        ans: 'b'
    },

    {
        qusion: 'Why does a sharp knife cut more easily than a blunt knife? / تیز دھار چھری کند چھری کی نسبت آسانی سے کیوں کاٹتی ہے؟',
        a: 'It always applies less force / یہ ہمیشہ کم قوت لگاتی ہے',
        b: 'It has a larger contact area / اس کا رابطے کا رقبہ زیادہ ہوتا ہے',
        c: 'Its smaller contact area produces greater pressure / اس کا کم رابطے کا رقبہ زیادہ دباؤ پیدا کرتا ہے',
        d: 'It reduces the mass of the object / یہ جسم کی کمیت کم کر دیتی ہے',
        ans: 'c'
    },

    {
        qusion: 'How does pressure in a liquid change with depth? / مائع میں گہرائی کے ساتھ دباؤ کیسے تبدیل ہوتا ہے؟',
        a: 'It increases with depth / گہرائی کے ساتھ بڑھتا ہے',
        b: 'It decreases with depth / گہرائی کے ساتھ کم ہوتا ہے',
        c: 'It always remains zero / ہمیشہ صفر رہتا ہے',
        d: 'It does not depend on depth / گہرائی پر منحصر نہیں ہوتا',
        ans: 'a'
    },

    {
        qusion: 'Which formula is used to calculate pressure due to a liquid column? / مائع کے ستون کی وجہ سے دباؤ معلوم کرنے کا فارمولا کون سا ہے؟',
        a: 'P = mv',
        b: 'P = Fd',
        c: 'P = mg',
        d: 'P = ρgh',
        ans: 'd'
    },

    {
        qusion: 'Which factors determine the pressure at a depth in a stationary liquid? / ساکن مائع میں کسی گہرائی پر دباؤ کن عوامل پر منحصر ہوتا ہے؟',
        a: 'Only the container’s colour / صرف برتن کے رنگ پر',
        b: 'Liquid density, depth and gravitational acceleration / مائع کی کثافت، گہرائی اور ثقلی تعجیل پر',
        c: 'Only the container’s shape / صرف برتن کی شکل پر',
        d: 'Only the surface area of the container / صرف برتن کے سطحی رقبے پر',
        ans: 'b'
    },

    {
        qusion: 'What is atmospheric pressure caused by? / فضائی دباؤ کس وجہ سے پیدا ہوتا ہے؟',
        a: 'The colour of the atmosphere / فضا کے رنگ کی وجہ سے',
        b: 'The rotation of the Moon / چاند کی گردش کی وجہ سے',
        c: 'The weight of the air above a surface / سطح کے اوپر موجود ہوا کے وزن کی وجہ سے',
        d: 'The absence of gravity / کششِ ثقل کی عدم موجودگی کی وجہ سے',
        ans: 'c'
    },

    {
        qusion: 'Which instrument is used to measure atmospheric pressure? / فضائی دباؤ ناپنے کے لیے کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Barometer / بیرومیٹر',
        b: 'Thermometer / تھرمامیٹر',
        c: 'Ammeter / ایمیٹر',
        d: 'Speedometer / اسپیڈومیٹر',
        ans: 'a'
    },

    {
        qusion: 'Which instrument can be used to measure the pressure of a gas in a closed container? / بند برتن میں گیس کا دباؤ ناپنے کے لیے کون سا آلہ استعمال کیا جا سکتا ہے؟',
        a: 'Stopwatch / اسٹاپ واچ',
        b: 'Spring balance / اسپرنگ بیلنس',
        c: 'Bar magnet / سلاخی مقناطیس',
        d: 'Manometer / مینومیٹر',
        ans: 'd'
    },

    {
        qusion: 'What does Pascal’s law state? / قانونِ پاسکل کیا بیان کرتا ہے؟',
        a: 'Pressure always decreases in an enclosed fluid / بند مائع میں دباؤ ہمیشہ کم ہوتا ہے',
        b: 'Pressure applied to an enclosed fluid is transmitted equally in all directions / بند مائع پر لگایا گیا دباؤ تمام سمتوں میں یکساں منتقل ہوتا ہے',
        c: 'Liquids have no pressure / مائعات میں دباؤ نہیں ہوتا',
        d: 'Pressure depends only on colour / دباؤ صرف رنگ پر منحصر ہوتا ہے',
        ans: 'b'
    },

    {
        qusion: 'Which device works on Pascal’s law? / کون سا آلہ قانونِ پاسکل کے اصول پر کام کرتا ہے؟',
        a: 'Mercury thermometer / پارے والا تھرمامیٹر',
        b: 'Simple pendulum / سادہ لٹکن',
        c: 'Hydraulic press / ہائیڈرولک پریس',
        d: 'Electric bulb / برقی بلب',
        ans: 'c'
    },

    {
        qusion: 'Why are hydraulic brakes used in vehicles? / گاڑیوں میں ہائیڈرولک بریک کیوں استعمال کیے جاتے ہیں؟',
        a: 'To transmit applied pressure through a fluid to operate the brakes / لگایا گیا دباؤ مائع کے ذریعے منتقل کرکے بریک چلانے کے لیے',
        b: 'To measure atmospheric temperature / فضائی درجہ حرارت ناپنے کے لیے',
        c: 'To increase the vehicle’s mass / گاڑی کی کمیت بڑھانے کے لیے',
        d: 'To remove gravity / کششِ ثقل ختم کرنے کے لیے',
        ans: 'a'
    }

];

// // Chapter 7: Thermal Properties of Matter
// Chapter 7: مادے کی حرارتی خصوصیات
const chapter7Questions = [
    {
        qusion: 'Which theory explains the behavior of particles in matter? / مادے میں ذرات کے رویے کی وضاحت کون سا نظریہ کرتا ہے؟',
        a: 'Kinetic molecular theory / حرکی سالماتی نظریہ',
        b: 'Theory of relativity / نظریۂ اضافیت',
        c: 'Theory of gravity / نظریۂ کششِ ثقل',
        d: 'Wave theory / نظریۂ موج',
        ans: 'a'
    },
    {
        qusion: 'What are the three common states of matter? / مادے کی تین عام حالتیں کون سی ہیں؟',
        a: 'Heat, light and sound / حرارت، روشنی اور آواز',
        b: 'Solid, liquid and gas / ٹھوس، مائع اور گیس',
        c: 'Energy, force and work / توانائی، قوت اور کام',
        d: 'Atom, force and energy / ایٹم، قوت اور توانائی',
        ans: 'b'
    },
    {
        qusion: 'In which state are particles closely packed? / کس حالت میں ذرات ایک دوسرے کے بہت قریب ہوتے ہیں؟',
        a: 'Gas / گیس',
        b: 'Plasma / پلازما',
        c: 'Solid / ٹھوس',
        d: 'Vacuum / خلا',
        ans: 'c'
    },
    {
        qusion: 'Which state of matter has no fixed shape or fixed volume? / مادے کی کس حالت کی نہ مقررہ شکل ہوتی ہے اور نہ مقررہ حجم؟',
        a: 'Solid / ٹھوس',
        b: 'Gas / گیس',
        c: 'Crystal / قلمی ٹھوس',
        d: 'Ice / برف',
        ans: 'b'
    },
    {
        qusion: 'Which state of matter has a definite volume but no definite shape? / مادے کی کس حالت کا حجم مقرر ہوتا ہے لیکن شکل مقرر نہیں ہوتی؟',
        a: 'Solid / ٹھوس',
        b: 'Liquid / مائع',
        c: 'Gas / گیس',
        d: 'Plasma / پلازما',
        ans: 'b'
    },
    {
        qusion: 'What is the fourth state of matter? / مادے کی چوتھی حالت کون سی ہے؟',
        a: 'Liquid / مائع',
        b: 'Solid / ٹھوس',
        c: 'Plasma / پلازما',
        d: 'Steam / بھاپ',
        ans: 'c'
    },
    {
        qusion: 'Plasma contains a significant number of which particles? / پلازما میں بڑی تعداد میں کون سے ذرات موجود ہوتے ہیں؟',
        a: 'Only neutral molecules / صرف غیر باردار سالمات',
        b: 'Ions and electrons / آئن اور الیکٹران',
        c: 'Only neutrons / صرف نیوٹران',
        d: 'Only neutral atoms / صرف غیر باردار ایٹم',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a natural example of plasma? / درج ذیل میں سے پلازما کی قدرتی مثال کون سی ہے؟',
        a: 'Wood / لکڑی',
        b: 'Ice / برف',
        c: 'The Sun / سورج',
        d: 'Water / پانی',
        ans: 'c'
    },
    {
        qusion: 'What happens to the average kinetic energy of particles when temperature increases? / درجہ حرارت بڑھنے پر ذرات کی اوسط حرکی توانائی پر کیا اثر پڑتا ہے؟',
        a: 'It increases / بڑھ جاتی ہے',
        b: 'It decreases / کم ہو جاتی ہے',
        c: 'It becomes zero / صفر ہو جاتی ہے',
        d: 'It remains unchanged / تبدیل نہیں ہوتی',
        ans: 'a'
    },
    {
        qusion: 'What is absolute zero approximately equal to on the Celsius scale? / سیلسیس پیمانے پر مطلق صفر تقریباً کتنا ہوتا ہے؟',
        a: '0°C / صفر ڈگری سیلسیس',
        b: '100°C / سو ڈگری سیلسیس',
        c: '−273°C / منفی 273 ڈگری سیلسیس',
        d: '273°C / 273 ڈگری سیلسیس',
        ans: 'c'
    },
    {
        qusion: 'What generally happens to the internal energy of an object when its temperature rises? / کسی جسم کا درجہ حرارت بڑھنے پر عموماً اس کی اندرونی توانائی پر کیا اثر پڑتا ہے؟',
        a: 'It increases / بڑھ جاتی ہے',
        b: 'It decreases / کم ہو جاتی ہے',
        c: 'It always becomes zero / ہمیشہ صفر ہو جاتی ہے',
        d: 'It disappears / ختم ہو جاتی ہے',
        ans: 'a'
    },
    {
        qusion: 'What does temperature indicate? / درجہ حرارت کیا ظاہر کرتا ہے؟',
        a: 'The mass of an object / جسم کی کمیت',
        b: 'The degree of hotness or coldness / گرم یا سرد ہونے کی کیفیت',
        c: 'The volume only / صرف حجم',
        d: 'The shape of an object / جسم کی شکل',
        ans: 'b'
    },
    {
        qusion: 'Heat is transferred naturally from which body to which body? / حرارت قدرتی طور پر کس جسم سے کس جسم کی طرف منتقل ہوتی ہے؟',
        a: 'Cold body to hot body / سرد جسم سے گرم جسم کی طرف',
        b: 'Lower-mass body to higher-mass body / کم کمیت والے جسم سے زیادہ کمیت والے جسم کی طرف',
        c: 'Hotter body to colder body / زیادہ گرم جسم سے زیادہ سرد جسم کی طرف',
        d: 'Smaller body to larger body / چھوٹے جسم سے بڑے جسم کی طرف',
        ans: 'c'
    },
    {
        qusion: 'Which is the SI unit of thermodynamic temperature? / حر حرکی درجہ حرارت کی بین الاقوامی اکائی کون سی ہے؟',
        a: 'Celsius / سیلسیس',
        b: 'Kelvin / کیلون',
        c: 'Joule / جول',
        d: 'Watt / واٹ',
        ans: 'b'
    },
    {
        qusion: 'Which instrument is used to measure temperature? / درجہ حرارت ناپنے کے لیے کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Barometer / بیرومیٹر',
        b: 'Ammeter / ایمیٹر',
        c: 'Thermometer / تھرمامیٹر',
        d: 'Speedometer / اسپیڈومیٹر',
        ans: 'c'
    },
    {
        qusion: 'What is a thermometric property? / حرارتی پیمائشی خاصیت کیا ہے؟',
        a: 'A property that changes with temperature / ایسی خاصیت جو درجہ حرارت کے ساتھ تبدیل ہو',
        b: 'A property that never changes / ایسی خاصیت جو کبھی تبدیل نہ ہو',
        c: 'The mass of a body only / صرف جسم کی کمیت',
        d: 'The shape of a container only / صرف برتن کی شکل',
        ans: 'a'
    },
    {
        qusion: 'Which of these can be used as a thermometric property? / درج ذیل میں سے کون سی خاصیت درجہ حرارت ناپنے کے لیے استعمال ہو سکتی ہے؟',
        a: 'The color of every object / ہر جسم کا رنگ',
        b: 'The volume of a suitable liquid / موزوں مائع کا حجم',
        c: 'The name of an object / جسم کا نام',
        d: 'The age of an object / جسم کی عمر',
        ans: 'b'
    },
    {
        qusion: 'Why are fixed points used when calibrating a thermometer? / تھرمامیٹر کی پیمائش مقرر کرتے وقت مقررہ نقاط کیوں استعمال کیے جاتے ہیں؟',
        a: 'To make it heavier / اسے بھاری بنانے کے لیے',
        b: 'To establish a reliable temperature scale / قابلِ اعتماد درجہ حرارت پیمانہ قائم کرنے کے لیے',
        c: 'To change its material / اس کا مادہ تبدیل کرنے کے لیے',
        d: 'To increase its length only / صرف اس کی لمبائی بڑھانے کے لیے',
        ans: 'b'
    },
    {
        qusion: 'What is the ice point of pure water at standard atmospheric pressure? / معیاری فضائی دباؤ پر خالص پانی کا نقطۂ برف کیا ہے؟',
        a: '0°C / صفر ڈگری سیلسیس',
        b: '50°C / پچاس ڈگری سیلسیس',
        c: '100°C / سو ڈگری سیلسیس',
        d: '273°C / 273 ڈگری سیلسیس',
        ans: 'a'
    },
    {
        qusion: 'What is the steam point of pure water at standard atmospheric pressure? / معیاری فضائی دباؤ پر خالص پانی کا نقطۂ بھاپ کیا ہے؟',
        a: '0°C / صفر ڈگری سیلسیس',
        b: '25°C / پچیس ڈگری سیلسیس',
        c: '100°C / سو ڈگری سیلسیس',
        d: '273°C / 273 ڈگری سیلسیس',
        ans: 'c'
    },
    {
        qusion: 'What does the sensitivity of a thermometer describe? / تھرمامیٹر کی حساسیت کیا ظاہر کرتی ہے؟',
        a: 'Its ability to respond to small temperature changes / درجہ حرارت میں معمولی تبدیلی کو ظاہر کرنے کی صلاحیت',
        b: 'Its weight / اس کا وزن',
        c: 'Its color / اس کا رنگ',
        d: 'Its total length only / صرف اس کی کل لمبائی',
        ans: 'a'
    },
    {
        qusion: 'What is the range of a thermometer? / تھرمامیٹر کی حدِ پیمائش کیا ہے؟',
        a: 'Its weight range / اس کے وزن کی حد',
        b: 'The minimum and maximum temperatures it can measure / کم سے کم اور زیادہ سے زیادہ درجہ حرارت جسے یہ ناپ سکتا ہے',
        c: 'Its physical width / اس کی چوڑائی',
        d: 'The length of its bulb only / صرف اس کے بلب کی لمبائی',
        ans: 'b'
    },
    {
        qusion: 'What does linearity mean in a thermometer? / تھرمامیٹر میں خطیت سے کیا مراد ہے؟',
        a: 'Its readings change proportionally with temperature / اس کی ریڈنگ درجہ حرارت کے ساتھ متناسب طور پر تبدیل ہو',
        b: 'It has a curved outer body / اس کا بیرونی جسم خم دار ہو',
        c: 'It contains no scale / اس پر کوئی پیمانہ نہ ہو',
        d: 'It always reads zero / یہ ہمیشہ صفر دکھائے',
        ans: 'a'
    },
    {
        qusion: 'Which liquid has traditionally been used in liquid-in-glass thermometers? / مائع والے شیشے کے تھرمامیٹر میں روایتی طور پر کون سا مائع استعمال کیا جاتا رہا ہے؟',
        a: 'Sand / ریت',
        b: 'Mercury / پارہ',
        c: 'Wood oil only / صرف لکڑی کا تیل',
        d: 'Solid iron / ٹھوس لوہا',
        ans: 'b'
    },
    {
        qusion: 'A thermocouple thermometer works mainly on which principle? / تھرموکپل تھرمامیٹر بنیادی طور پر کس اصول پر کام کرتا ہے؟',
        a: 'Production of a voltage related to the temperature difference between junctions / جوڑوں کے درمیان درجہ حرارت کے فرق سے متعلق وولٹیج پیدا ہونا',
        b: 'Change in the mass of a solid / ٹھوس کی کمیت میں تبدیلی',
        c: 'Reflection of sound / آواز کا انعکاس',
        d: 'Change in gravitational force / کششِ ثقل کی قوت میں تبدیلی',
        ans: 'a'
    }
];

// Chapter 8: Magnetism
// باب 8: مقناطیسیت
const chapter8Questions = [
    {
        qusion: 'What is a magnet? / مقناطیس کیا ہے؟',
        a: 'An object that attracts certain magnetic materials / ایسی چیز جو مخصوص مقناطیسی مادوں کو اپنی طرف کھینچتی ہے',
        b: 'An object that attracts all materials / ایسی چیز جو تمام مادوں کو کھینچتی ہے',
        c: 'An object that produces sound only / ایسی چیز جو صرف آواز پیدا کرتی ہے',
        d: 'An object that produces heat only / ایسی چیز جو صرف حرارت پیدا کرتی ہے',
        ans: 'a'
    },
    {
        qusion: 'Which material is strongly attracted by a magnet? / کون سا مادہ مقناطیس کی طرف زیادہ کھنچتا ہے؟',
        a: 'Wood / لکڑی',
        b: 'Plastic / پلاسٹک',
        c: 'Iron / لوہا',
        d: 'Glass / شیشہ',
        ans: 'c'
    },
    {
        qusion: 'How many poles does a bar magnet have? / سلاخ نما مقناطیس کے کتنے قطب ہوتے ہیں؟',
        a: 'One / ایک',
        b: 'Two / دو',
        c: 'Three / تین',
        d: 'Four / چار',
        ans: 'b'
    },
    {
        qusion: 'What are the two poles of a magnet called? / مقناطیس کے دو قطبوں کو کیا کہتے ہیں؟',
        a: 'Upper and lower / اوپری اور نچلے',
        b: 'Left and right / بائیں اور دائیں',
        c: 'Positive and negative / مثبت اور منفی',
        d: 'North and south / شمالی اور جنوبی',
        ans: 'd'
    },
    {
        qusion: 'What happens when two north poles are brought close together? / جب دو شمالی قطبوں کو قریب لایا جائے تو کیا ہوتا ہے؟',
        a: 'They attract each other / وہ ایک دوسرے کو کھینچتے ہیں',
        b: 'They repel each other / وہ ایک دوسرے کو دور دھکیلتے ہیں',
        c: 'They disappear / وہ غائب ہو جاتے ہیں',
        d: 'They lose their mass / ان کی کمیت ختم ہو جاتی ہے',
        ans: 'b'
    },
    {
        qusion: 'What happens when a north pole and a south pole are brought close together? / جب شمالی اور جنوبی قطب کو قریب لایا جائے تو کیا ہوتا ہے؟',
        a: 'They repel each other / وہ ایک دوسرے کو دور دھکیلتے ہیں',
        b: 'Nothing happens / کچھ نہیں ہوتا',
        c: 'They attract each other / وہ ایک دوسرے کو کھینچتے ہیں',
        d: 'Both poles disappear / دونوں قطب غائب ہو جاتے ہیں',
        ans: 'c'
    },
    {
        qusion: 'Where is the magnetic force of a bar magnet strongest? / سلاخ نما مقناطیس کی مقناطیسی قوت کہاں سب سے زیادہ ہوتی ہے؟',
        a: 'At its poles / اس کے قطبوں پر',
        b: 'At its centre only / صرف اس کے مرکز پر',
        c: 'Equally everywhere outside it / اس کے باہر ہر جگہ یکساں',
        d: 'Nowhere / کہیں بھی نہیں',
        ans: 'a'
    },
    {
        qusion: 'What is the region around a magnet where its force can be detected called? / مقناطیس کے گرد وہ خطہ جہاں اس کی قوت محسوس کی جا سکے کیا کہلاتا ہے؟',
        a: 'Gravitational field only / صرف ثقلی میدان',
        b: 'Electric circuit / برقی سرکٹ',
        c: 'Sound field / صوتی میدان',
        d: 'Magnetic field / مقناطیسی میدان',
        ans: 'd'
    },
    {
        qusion: 'Which instrument is commonly used to show the direction of a magnetic field? / مقناطیسی میدان کی سمت معلوم کرنے کے لیے عام طور پر کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Thermometer / تھرمامیٹر',
        b: 'Magnetic compass / مقناطیسی قطب نما',
        c: 'Barometer / بیرومیٹر',
        d: 'Ammeter / ایمیٹر',
        ans: 'b'
    },
    {
        qusion: 'Outside a bar magnet, in which direction do magnetic field lines run? / سلاخ نما مقناطیس کے باہر مقناطیسی میدان کی لکیریں کس سمت میں ہوتی ہیں؟',
        a: 'From south to north / جنوبی قطب سے شمالی قطب کی طرف',
        b: 'From the centre outward only / صرف مرکز سے باہر کی طرف',
        c: 'From north to south / شمالی قطب سے جنوبی قطب کی طرف',
        d: 'In no definite direction / کسی مقررہ سمت میں نہیں',
        ans: 'c'
    },
    {
        qusion: 'What do closely spaced magnetic field lines indicate? / مقناطیسی میدان کی قریب قریب لکیریں کیا ظاہر کرتی ہیں؟',
        a: 'A stronger magnetic field / زیادہ طاقتور مقناطیسی میدان',
        b: 'A weaker magnetic field / کمزور مقناطیسی میدان',
        c: 'No magnetic field / مقناطیسی میدان کی عدم موجودگی',
        d: 'A higher temperature / زیادہ درجہ حرارت',
        ans: 'a'
    },
    {
        qusion: 'Why can two magnetic field lines never cross each other? / مقناطیسی میدان کی دو لکیریں ایک دوسرے کو کیوں نہیں کاٹ سکتیں؟',
        a: 'They are always straight / وہ ہمیشہ سیدھی ہوتی ہیں',
        b: 'They have no direction / ان کی کوئی سمت نہیں ہوتی',
        c: 'They exist only inside magnets / وہ صرف مقناطیس کے اندر ہوتی ہیں',
        d: 'The field cannot have two directions at one point / ایک نقطے پر میدان کی دو سمتیں نہیں ہو سکتیں',
        ans: 'd'
    },
    {
        qusion: 'What is the shape of the magnetic field around a straight current-carrying wire? / رو بردار سیدھی تار کے گرد مقناطیسی میدان کی شکل کیا ہوتی ہے؟',
        a: 'Straight parallel lines / متوازی سیدھی لکیریں',
        b: 'Concentric circles / ہم مرکز دائرے',
        c: 'Random zigzag lines / بے ترتیب ٹیڑھی میڑھی لکیریں',
        d: 'A single square / ایک مربع',
        ans: 'b'
    },
    {
        qusion: 'What happens to a compass needle near a current-carrying wire? / رو بردار تار کے قریب قطب نما کی سوئی کے ساتھ کیا ہوتا ہے؟',
        a: 'It always melts / وہ ہمیشہ پگھل جاتی ہے',
        b: 'It loses its mass / اس کی کمیت ختم ہو جاتی ہے',
        c: 'It deflects / وہ اپنی سمت سے ہٹ جاتی ہے',
        d: 'It stops being magnetic permanently / وہ ہمیشہ کے لیے غیر مقناطیسی ہو جاتی ہے',
        ans: 'c'
    },
    {
        qusion: 'Which scientist demonstrated the magnetic effect of electric current using a compass? / کس سائنس دان نے قطب نما کی مدد سے برقی رو کا مقناطیسی اثر ظاہر کیا؟',
        a: 'Hans Christian Oersted / ہانس کرسچن اورسٹڈ',
        b: 'Isaac Newton / آئزک نیوٹن',
        c: 'Galileo Galilei / گیلیلیو گیلیلی',
        d: 'Albert Einstein / البرٹ آئن سٹائن',
        ans: 'a'
    },
    {
        qusion: 'What is an electromagnet? / برقی مقناطیس کیا ہے؟',
        a: 'A permanent magnet made only of wood / صرف لکڑی سے بنا مستقل مقناطیس',
        b: 'A magnet that works without any magnetic field / ایسا مقناطیس جس میں کوئی مقناطیسی میدان نہ ہو',
        c: 'A magnet that cannot be switched off / ایسا مقناطیس جسے بند نہ کیا جا سکے',
        d: 'A magnet produced by electric current / برقی رو سے پیدا ہونے والا مقناطیس',
        ans: 'd'
    },
    {
        qusion: 'What happens to an electromagnet when the electric current is switched off? / برقی رو بند کرنے پر برقی مقناطیس کے ساتھ کیا ہوتا ہے؟',
        a: 'Its strength always doubles / اس کی طاقت ہمیشہ دوگنی ہو جاتی ہے',
        b: 'Its magnetic effect usually disappears / اس کا مقناطیسی اثر عموماً ختم ہو جاتا ہے',
        c: 'It becomes a permanent magnet in every case / یہ ہر صورت میں مستقل مقناطیس بن جاتا ہے',
        d: 'It changes into plastic / یہ پلاسٹک میں تبدیل ہو جاتا ہے',
        ans: 'b'
    },
    {
        qusion: 'Which core is commonly used to make a strong electromagnet? / طاقتور برقی مقناطیس بنانے کے لیے عام طور پر کون سا کور استعمال ہوتا ہے؟',
        a: 'Wooden core / لکڑی کا کور',
        b: 'Plastic core / پلاسٹک کا کور',
        c: 'Soft iron core / نرم لوہے کا کور',
        d: 'Glass core / شیشے کا کور',
        ans: 'c'
    },
    {
        qusion: 'How can the strength of an electromagnet be increased? / برقی مقناطیس کی طاقت کیسے بڑھائی جا سکتی ہے؟',
        a: 'By increasing the current through its coil / اس کی کنڈلی میں برقی رو بڑھا کر',
        b: 'By removing all the turns of the coil / کنڈلی کے تمام چکر ختم کر کے',
        c: 'By replacing the iron core with wood / لوہے کے کور کی جگہ لکڑی لگا کر',
        d: 'By disconnecting the battery / بیٹری منقطع کر کے',
        ans: 'a'
    },
    {
        qusion: 'What is the function of a relay? / ریلے کا کام کیا ہے؟',
        a: 'To measure temperature / درجہ حرارت ناپنا',
        b: 'To measure mass / کمیت ناپنا',
        c: 'To produce light without energy / توانائی کے بغیر روشنی پیدا کرنا',
        d: 'To use an electrical signal to control a circuit / برقی اشارے سے سرکٹ کو کنٹرول کرنا',
        ans: 'd'
    },
    {
        qusion: 'Which device uses an electromagnet to lift scrap iron? / کون سا آلہ کباڑ کے لوہے کو اٹھانے کے لیے برقی مقناطیس استعمال کرتا ہے؟',
        a: 'Thermometer / تھرمامیٹر',
        b: 'Magnetic crane / مقناطیسی کرین',
        c: 'Barometer / بیرومیٹر',
        d: 'Stopwatch / اسٹاپ واچ',
        ans: 'b'
    },
    {
        qusion: 'What is the main function of a loudspeaker? / لاؤڈ اسپیکر کا بنیادی کام کیا ہے؟',
        a: 'To convert sound into mass / آواز کو کمیت میں تبدیل کرنا',
        b: 'To measure electric charge only / صرف برقی بار ناپنا',
        c: 'To convert electrical signals into sound / برقی اشاروں کو آواز میں تبدیل کرنا',
        d: 'To measure atmospheric pressure / فضائی دباؤ ناپنا',
        ans: 'c'
    },
    {
        qusion: 'What happens when a bar magnet is broken into two pieces? / جب سلاخ نما مقناطیس کو دو حصوں میں توڑا جائے تو کیا ہوتا ہے؟',
        a: 'Each piece has a north and a south pole / ہر حصے میں شمالی اور جنوبی قطب ہوتا ہے',
        b: 'One piece has only a north pole / ایک حصے میں صرف شمالی قطب ہوتا ہے',
        c: 'One piece has only a south pole / ایک حصے میں صرف جنوبی قطب ہوتا ہے',
        d: 'Both pieces become non-magnetic immediately / دونوں حصے فوراً غیر مقناطیسی ہو جاتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'Which of the following is a magnetic material? / درج ذیل میں سے کون سا مقناطیسی مادہ ہے؟',
        a: 'Paper / کاغذ',
        b: 'Rubber / ربڑ',
        c: 'Dry wood / خشک لکڑی',
        d: 'Nickel / نکل',
        ans: 'd'
    },
    {
        qusion: 'What is the purpose of magnetic shielding? / مقناطیسی حفاظتی تہہ کا مقصد کیا ہے؟',
        a: 'To increase an object’s mass / جسم کی کمیت بڑھانا',
        b: 'To reduce the effect of an external magnetic field in a protected region / محفوظ حصے میں بیرونی مقناطیسی میدان کا اثر کم کرنا',
        c: 'To produce sound waves / صوتی لہریں پیدا کرنا',
        d: 'To increase the temperature of a magnet / مقناطیس کا درجہ حرارت بڑھانا',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a practical application of electromagnets? / درج ذیل میں سے برقی مقناطیس کا عملی استعمال کون سا ہے؟',
        a: 'A wooden ruler / لکڑی کا پیمانہ',
        b: 'An ordinary glass cup / عام شیشے کا کپ',
        c: 'An electric bell / برقی گھنٹی',
        d: 'A plastic bottle / پلاسٹک کی بوتل',
        ans: 'c'
    }
];

// Chapter 9: Nature of Science
// باب 9: سائنس کی نوعیت
const chapter9Questions = [
    {
        qusion: 'What is science? / سائنس کیا ہے؟',
        a: 'The systematic study of the natural world / قدرتی دنیا کا منظم مطالعہ',
        b: 'The study of imaginary events only / صرف خیالی واقعات کا مطالعہ',
        c: 'The study of stories only / صرف کہانیوں کا مطالعہ',
        d: 'The collection of guesses without evidence / بغیر ثبوت کے اندازوں کا مجموعہ',
        ans: 'a'
    },
    {
        qusion: 'What is the main goal of scientific investigation? / سائنسی تحقیق کا بنیادی مقصد کیا ہے؟',
        a: 'To prove every personal opinion correct / ہر ذاتی رائے کو درست ثابت کرنا',
        b: 'To understand natural phenomena using evidence / شواہد کی مدد سے قدرتی مظاہر کو سمجھنا',
        c: 'To avoid asking questions / سوالات کرنے سے گریز کرنا',
        d: 'To accept every claim without testing / ہر دعوے کو جانچ کے بغیر قبول کرنا',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is an important part of scientific work? / درج ذیل میں سے کون سا سائنسی کام کا اہم حصہ ہے؟',
        a: 'Guessing without observation / مشاہدے کے بغیر اندازہ لگانا',
        b: 'Ignoring results / نتائج کو نظر انداز کرنا',
        c: 'Observation and experimentation / مشاہدہ اور تجربہ',
        d: 'Rejecting all evidence / تمام شواہد کو رد کرنا',
        ans: 'c'
    },
    {
        qusion: 'What is a scientific observation? / سائنسی مشاہدہ کیا ہے؟',
        a: 'A personal wish / ذاتی خواہش',
        b: 'An unsupported belief / بے ثبوت یقین',
        c: 'A random opinion / بے ترتیب رائے',
        d: 'Information gathered using senses or instruments / حواس یا آلات کے ذریعے حاصل کردہ معلومات',
        ans: 'd'
    },
    {
        qusion: 'What is a hypothesis? / مفروضہ کیا ہے؟',
        a: 'A testable proposed explanation / ایک مجوزہ وضاحت جسے جانچا جا سکے',
        b: 'A conclusion that can never change / ایسا نتیجہ جو کبھی تبدیل نہ ہو',
        c: 'A scientific instrument / سائنسی آلہ',
        d: 'A measurement unit / پیمائش کی اکائی',
        ans: 'a'
    },
    {
        qusion: 'Why is a hypothesis tested? / مفروضے کو کیوں جانچا جاتا ہے؟',
        a: 'To make it impossible to question / اسے ناقابلِ سوال بنانے کے لیے',
        b: 'To compare its predictions with evidence / اس کی پیش گوئیوں کا شواہد سے موازنہ کرنے کے لیے',
        c: 'To avoid collecting data / معلومات جمع کرنے سے بچنے کے لیے',
        d: 'To guarantee that it is always correct / یہ یقینی بنانے کے لیے کہ وہ ہمیشہ درست ہے',
        ans: 'b'
    },
    {
        qusion: 'What is an experiment? / تجربہ کیا ہے؟',
        a: 'A story about nature / قدرت کے بارے میں ایک کہانی',
        b: 'An unsupported statement / بے ثبوت بیان',
        c: 'A planned test to investigate a question / کسی سوال کی تحقیق کے لیے منظم جانچ',
        d: 'A guess that cannot be checked / ایسا اندازہ جسے جانچا نہ جا سکے',
        ans: 'c'
    },
    {
        qusion: 'What is data in scientific research? / سائنسی تحقیق میں ڈیٹا کیا ہے؟',
        a: 'Only personal feelings / صرف ذاتی احساسات',
        b: 'Only fictional information / صرف فرضی معلومات',
        c: 'An untested conclusion / غیر جانچا ہوا نتیجہ',
        d: 'Information collected during an investigation / تحقیق کے دوران جمع کی گئی معلومات',
        ans: 'd'
    },
    {
        qusion: 'Why should scientific experiments be repeatable? / سائنسی تجربات کو دہرانا کیوں ممکن ہونا چاہیے؟',
        a: 'To check whether results are consistent / یہ جانچنے کے لیے کہ نتائج یکساں ہیں یا نہیں',
        b: 'To change results intentionally / نتائج کو جان بوجھ کر بدلنے کے لیے',
        c: 'To avoid recording observations / مشاہدات لکھنے سے بچنے کے لیے',
        d: 'To prevent other scientists from testing them / دوسرے سائنس دانوں کو جانچ سے روکنے کے لیے',
        ans: 'a'
    },
    {
        qusion: 'What is a scientific theory? / سائنسی نظریہ کیا ہے؟',
        a: 'A random guess without evidence / بغیر ثبوت کے بے ترتیب اندازہ',
        b: 'A well-supported explanation of natural phenomena / قدرتی مظاہر کی شواہد سے مضبوط تائید شدہ وضاحت',
        c: 'A personal opinion only / صرف ذاتی رائے',
        d: 'A rule that cannot be questioned / ایسا اصول جس پر سوال نہیں کیا جا سکتا',
        ans: 'b'
    },
    {
        qusion: 'What does a scientific law generally describe? / سائنسی قانون عموماً کیا بیان کرتا ہے؟',
        a: 'A person’s preferences / کسی شخص کی پسند',
        b: 'An imaginary event / ایک خیالی واقعہ',
        c: 'A consistent pattern or relationship in nature / قدرت میں مستقل نمونے یا تعلق کو',
        d: 'A prediction without observations / مشاہدات کے بغیر پیش گوئی',
        ans: 'c'
    },
    {
        qusion: 'How does a scientific theory differ from a scientific law? / سائنسی نظریہ سائنسی قانون سے کیسے مختلف ہے؟',
        a: 'A theory is always a guess / نظریہ ہمیشہ ایک اندازہ ہوتا ہے',
        b: 'A law is always an opinion / قانون ہمیشہ ایک رائے ہوتا ہے',
        c: 'They have exactly the same purpose / دونوں کا مقصد بالکل ایک جیسا ہے',
        d: 'A theory explains phenomena, while a law describes a pattern or relationship / نظریہ مظاہر کی وضاحت کرتا ہے جبکہ قانون کسی نمونے یا تعلق کو بیان کرتا ہے',
        ans: 'd'
    },
    {
        qusion: 'What is the role of evidence in science? / سائنس میں شواہد کا کیا کردار ہے؟',
        a: 'They help evaluate scientific claims / وہ سائنسی دعووں کو جانچنے میں مدد دیتے ہیں',
        b: 'They are unnecessary in every investigation / ہر تحقیق میں ان کی ضرورت نہیں ہوتی',
        c: 'They must always be ignored / انہیں ہمیشہ نظر انداز کرنا چاہیے',
        d: 'They replace all observations / وہ تمام مشاہدات کی جگہ لے لیتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'What is a controlled experiment designed to do? / کنٹرول شدہ تجربہ کس مقصد کے لیے بنایا جاتا ہے؟',
        a: 'Change every factor at once / تمام عوامل کو ایک ساتھ تبدیل کرنا',
        b: 'Study the effect of a factor while controlling other relevant factors / دوسرے متعلقہ عوامل کو قابو میں رکھتے ہوئے ایک عامل کا اثر جانچنا',
        c: 'Avoid measuring anything / کسی چیز کی پیمائش نہ کرنا',
        d: 'Guarantee the expected result / متوقع نتیجے کی ضمانت دینا',
        ans: 'b'
    },
    {
        qusion: 'What is an independent variable? / آزاد متغیر کیا ہے؟',
        a: 'The factor that is measured as the outcome / وہ عامل جسے نتیجے کے طور پر ناپا جاتا ہے',
        b: 'A factor that is never recorded / ایسا عامل جسے کبھی درج نہ کیا جائے',
        c: 'The factor deliberately changed by the investigator / وہ عامل جسے محقق جان بوجھ کر تبدیل کرتا ہے',
        d: 'A result that cannot change / ایسا نتیجہ جو تبدیل نہیں ہو سکتا',
        ans: 'c'
    },
    {
        qusion: 'What is a dependent variable? / تابع متغیر کیا ہے؟',
        a: 'The factor deliberately kept unchanged / وہ عامل جسے جان بوجھ کر مستقل رکھا جائے',
        b: 'The equipment used in an experiment / تجربے میں استعمال ہونے والا سامان',
        c: 'The investigator’s personal opinion / محقق کی ذاتی رائے',
        d: 'The factor measured to determine the effect of a change / وہ عامل جسے تبدیلی کا اثر معلوم کرنے کے لیے ناپا جاتا ہے',
        ans: 'd'
    },
    {
        qusion: 'Why do scientists use models? / سائنس دان ماڈل کیوں استعمال کرتے ہیں؟',
        a: 'To represent and understand complex systems or phenomena / پیچیدہ نظاموں یا مظاہر کی نمائندگی اور تفہیم کے لیے',
        b: 'To replace all real-world evidence / تمام حقیقی شواہد کی جگہ لینے کے لیے',
        c: 'To prove that nature never changes / یہ ثابت کرنے کے لیے کہ قدرت کبھی تبدیل نہیں ہوتی',
        d: 'To avoid explaining ideas / خیالات کی وضاحت سے بچنے کے لیے',
        ans: 'a'
    },
    {
        qusion: 'What is the SI unit of length? / لمبائی کی بین الاقوامی اکائی کیا ہے؟',
        a: 'Kilogram / کلوگرام',
        b: 'Metre / میٹر',
        c: 'Second / سیکنڈ',
        d: 'Kelvin / کیلون',
        ans: 'b'
    },
    {
        qusion: 'Why are measurements important in scientific investigations? / سائنسی تحقیقات میں پیمائشیں کیوں اہم ہیں؟',
        a: 'They remove the need for observations / وہ مشاہدات کی ضرورت ختم کر دیتی ہیں',
        b: 'They make every result exact without uncertainty / وہ ہر نتیجے کو غیر یقینی کے بغیر بالکل درست بنا دیتی ہیں',
        c: 'They provide quantitative information for comparison / وہ موازنے کے لیے مقداری معلومات فراہم کرتی ہیں',
        d: 'They guarantee that a hypothesis is true / وہ مفروضے کے درست ہونے کی ضمانت دیتی ہیں',
        ans: 'c'
    },
    {
        qusion: 'What is measurement uncertainty? / پیمائش میں غیر یقینی سے کیا مراد ہے؟',
        a: 'A deliberate change in the answer / جواب میں جان بوجھ کر تبدیلی',
        b: 'Proof that the instrument is useless / اس بات کا ثبوت کہ آلہ بے کار ہے',
        c: 'The mass of the measuring instrument / پیمائش کرنے والے آلے کی کمیت',
        d: 'The range of doubt associated with a measured value / ناپی گئی قدر کے ساتھ وابستہ غیر یقینی کی حد',
        ans: 'd'
    },
    {
        qusion: 'Why should scientists communicate their findings? / سائنس دانوں کو اپنے نتائج دوسروں تک کیوں پہنچانے چاہییں؟',
        a: 'So others can examine, evaluate and build on the work / تاکہ دوسرے اس کام کا جائزہ لے سکیں، اسے جانچ سکیں اور اس پر مزید کام کر سکیں',
        b: 'So that no one can question their results / تاکہ کوئی ان کے نتائج پر سوال نہ کر سکے',
        c: 'To keep all evidence secret / تمام شواہد خفیہ رکھنے کے لیے',
        d: 'To prevent scientific progress / سائنسی ترقی روکنے کے لیے',
        ans: 'a'
    },
    {
        qusion: 'What is peer review? / ہم مرتبہ ماہرین کا جائزہ کیا ہے؟',
        a: 'A student marking their own test / طالب علم کا اپنا ٹیسٹ خود جانچنا',
        b: 'Evaluation of scientific work by other experts in the field / متعلقہ شعبے کے دوسرے ماہرین کی جانب سے سائنسی کام کا جائزہ',
        c: 'Accepting a claim without reading it / دعوے کو پڑھے بغیر قبول کرنا',
        d: 'Repeating a measurement without recording it / ریکارڈ کیے بغیر پیمائش دہرانا',
        ans: 'b'
    },
    {
        qusion: 'What should a scientist do if new reliable evidence contradicts an earlier explanation? / اگر نئے قابلِ اعتماد شواہد سابقہ وضاحت کے خلاف ہوں تو سائنس دان کو کیا کرنا چاہیے؟',
        a: 'Hide the new evidence / نئے شواہد چھپا دینے چاہییں',
        b: 'Ignore all new observations / تمام نئے مشاہدات نظر انداز کرنے چاہییں',
        c: 'Re-evaluate and revise the explanation if needed / وضاحت کا دوبارہ جائزہ لے کر ضرورت پڑنے پر اسے بہتر بنانا چاہیے',
        d: 'Change the evidence to fit the explanation / وضاحت کے مطابق شواہد تبدیل کرنے چاہییں',
        ans: 'c'
    },
    {
        qusion: 'What is scientific skepticism? / سائنسی تنقیدی شک سے کیا مراد ہے؟',
        a: 'Rejecting every scientific idea automatically / ہر سائنسی خیال کو خودکار طور پر رد کرنا',
        b: 'Accepting every claim immediately / ہر دعوے کو فوراً قبول کرنا',
        c: 'Avoiding experiments / تجربات سے گریز کرنا',
        d: 'Examining claims critically and asking for sufficient evidence / دعووں کا تنقیدی جائزہ لینا اور کافی شواہد طلب کرنا',
        ans: 'd'
    },
    {
        qusion: 'Which quality is important for a responsible scientist? / ایک ذمہ دار سائنس دان کے لیے کون سی خوبی اہم ہے؟',
        a: 'Honesty in recording and reporting results / نتائج کو درج کرنے اور بیان کرنے میں دیانت داری',
        b: 'Changing results to gain attention / توجہ حاصل کرنے کے لیے نتائج تبدیل کرنا',
        c: 'Ignoring safety precautions / حفاظتی تدابیر کو نظر انداز کرنا',
        d: 'Hiding mistakes from everyone / اپنی غلطیاں سب سے چھپانا',
        ans: 'a'
    },
    {
        qusion: 'Why are safety precautions necessary during experiments? / تجربات کے دوران حفاظتی تدابیر کیوں ضروری ہیں؟',
        a: 'To make experiments more confusing / تجربات کو زیادہ پیچیدہ بنانے کے لیے',
        b: 'To reduce the risk of injury and damage / چوٹ اور نقصان کے خطرے کو کم کرنے کے لیے',
        c: 'To eliminate the need for instructions / ہدایات کی ضرورت ختم کرنے کے لیے',
        d: 'To ensure that all results are identical / یہ یقینی بنانے کے لیے کہ تمام نتائج یکساں ہوں',
        ans: 'b'
    }
];
// *****************************************************************************************************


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
    '7': chapter7Questions, '8': chapter8Questions, '9': chapter9Questions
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
                subject: "Physics",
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
            <a class="btn" href="physics chapters.html">Choose a chapter</a>
        </div>`;
} else {
    loadQuiz();
}