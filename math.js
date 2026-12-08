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
        qusion: 'Which rational number has a terminating decimal expansion? / درج ذیل میں سے کس ناطق عدد کا اعشاریائی روپ ختم ہونے والا (terminating) ہے؟',
        a: '1/3',
        b: '3/8',
        c: '2/7',
        d: '5/6',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is irrational? / درج ذیل میں سے کون سا عدد غیر ناطق ہے؟',
        a: '0.25',
        b: '√16',
        c: '√7',
        d: '22/7',
        ans: 'c'
    },
    {
        qusion: 'The recurring decimal 0.666… in the form p/q is: / recurring اعشاریہ 0.666… کا p/q روپ ہے:',
        a: '1/6',
        b: '4/9',
        c: '3/5',
        d: '2/3',
        ans: 'd'
    },
    {
        qusion: 'A right triangle has perpendicular sides 2 and 1 units. Its hypotenuse, used to locate √5 on the number line, is: / ایک قائمہ مثلث کے عمودی اضلاع 2 اور 1 اکائی ہیں۔ اس کا وتر (جو عددی خط پر √5 دکھانے کے لیے استعمال ہوتا ہے) ہے:',
        a: '√3',
        b: '3',
        c: '√5',
        d: '5',
        ans: 'c'
    },
    {
        qusion: 'a(b + c) = ab + ac illustrates which property? / a(b + c) = ab + ac کون سی خاصیت ظاہر کرتی ہے؟',
        a: 'Closure / خاصیت بندش',
        b: 'Commutative / خاصیت مبادلہ',
        c: 'Associative / خاصیت تلازم',
        d: 'Distributive / خاصیت تقسیمی',
        ans: 'd'
    },
    {
        qusion: 'The additive inverse of −5/7 is: / −5/7 کا جمعی معکوس ہے:',
        a: '5/7',
        b: '7/5',
        c: '−5/7',
        d: '−7/5',
        ans: 'a'
    },
    {
        qusion: 'If a > b and c < 0, then: / اگر a > b اور c < 0 ہو تو:',
        a: 'ac > bc',
        b: 'ac < bc',
        c: 'ac = bc',
        d: 'a/c > b/c',
        ans: 'b'
    },
    {
        qusion: '√12 in simplest form is: / √12 کی سادہ ترین شکل ہے:',
        a: '3√2',
        b: '4√3',
        c: '2√3',
        d: '6',
        ans: 'c'
    },
    {
        qusion: '(√3 + √2)(√3 − √2) = ? / (√3 + √2)(√3 − √2) = ؟',
        a: '1',
        b: '√6',
        c: '5',
        d: '2√3',
        ans: 'a'
    },
    {
        qusion: 'Rationalizing 1/(√3 − 1) gives: / 1/(√3 − 1) کے نسب نما کو ناطق بنانے پر حاصل ہوتا ہے:',
        a: '(√3 − 1)/2',
        b: '(√3 + 1)/2',
        c: '√3 + 1',
        d: '(√3 + 1)/4',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is a rational number? / درج ذیل میں سے کون سا عدد ناطق ہے؟',
        a: 'π',
        b: '√2',
        c: '√9',
        d: '√5',
        ans: 'c'
    },
    {
        qusion: 'The decimal expansion of an irrational number is: / غیر ناطق عدد کا اعشاریائی پھیلاؤ ہوتا ہے:',
        a: 'Terminating / ختم ہونے والا',
        b: 'Non-terminating and recurring / غیر اختتامی اور دہرانے والا',
        c: 'Non-terminating and non-recurring / غیر اختتامی اور غیر دہرانے والا',
        d: 'Always finite / ہمیشہ محدود',
        ans: 'c'
    },
    {
        qusion: 'The multiplicative inverse of 3/4 is: / 3/4 کا ضربی معکوس ہے:',
        a: '−3/4',
        b: '4/3',
        c: '−4/3',
        d: '1',
        ans: 'b'
    },
    {
        qusion: '√50 in simplest form is: / √50 کی سادہ ترین شکل ہے:',
        a: '5√2',
        b: '2√5',
        c: '10√5',
        d: '25√2',
        ans: 'a'
    },
    {
        qusion: 'The conjugate of 2 + √3 is: / 2 + √3 کا مزدوج (conjugate) ہے:',
        a: '−2 + √3',
        b: '2 − √3',
        c: '−2 − √3',
        d: '2√3',
        ans: 'b'
    },
    {
        qusion: 'Which number lies between 2 and 3 on the number line? / عددی خط پر 2 اور 3 کے درمیان کون سا عدد واقع ہے؟',
        a: '√3',
        b: '√5',
        c: '√10',
        d: '√15',
        ans: 'b'
    }
];

const chapter2Questions = [
    {
        qusion: 'The scientific notation of 45,000 is: / 45,000 کا سائنسی اندراج ہے:',
        a: '4.5 × 10³',
        b: '4.5 × 10⁵',
        c: '4.5 × 10⁴',
        d: '4.5 × 10²',
        ans: 'c'
    },
    {
        qusion: 'The scientific notation of 0.00032 is: / 0.00032 کا سائنسی اندراج ہے:',
        a: '3.2 × 10⁻³',
        b: '3.2 × 10⁻⁴',
        c: '3.2 × 10⁴',
        d: '3.2 × 10⁻⁵',
        ans: 'b'
    },
    {
        qusion: 'Write 6.7 × 10³ in ordinary notation: / 6.7 × 10³ کو عام اندراج میں لکھیں:',
        a: '670',
        b: '67000',
        c: '0.0067',
        d: '6700',
        ans: 'd'
    },
    {
        qusion: 'The logarithmic form of 2⁴ = 16 is: / 2⁴ = 16 کی لوگارتھمی شکل ہے:',
        a: 'log₁₆ 2 = 4',
        b: 'log₂ 16 = 4',
        c: 'log₄ 2 = 16',
        d: 'log₂ 4 = 16',
        ans: 'b'
    },
    {
        qusion: 'The value of log₃ 81 is: / log₃ 81 کی قیمت ہے:',
        a: '2',
        b: '3',
        c: '4',
        d: '27',
        ans: 'c'
    },
    {
        qusion: 'The value of logₐ 1 (a > 0, a ≠ 1) is: / logₐ 1 (a > 0, a ≠ 1) کی قیمت ہے:',
        a: '0',
        b: '1',
        c: 'a',
        d: 'Undefined / غیر معین',
        ans: 'a'
    },
    {
        qusion: 'logₐ(mn) is equal to: / logₐ(mn) برابر ہے:',
        a: 'logₐ m · logₐ n',
        b: 'logₐ m + logₐ n',
        c: 'logₐ m − logₐ n',
        d: 'n logₐ m',
        ans: 'b'
    },
    {
        qusion: 'The value of log 50 − log 5 (base 10) is: / log 50 − log 5 (بنیاد 10) کی قیمت ہے:',
        a: '0',
        b: '1',
        c: '10',
        d: '45',
        ans: 'b'
    },
    {
        qusion: 'log 8 can be written as: / log 8 کو اس طرح لکھا جا سکتا ہے:',
        a: '2 log 2',
        b: '3 log 2',
        c: '8 log 2',
        d: '(log 2)³',
        ans: 'b'
    },
    {
        qusion: 'The value of log 0.01 (base 10) is: / log 0.01 (بنیاد 10) کی قیمت ہے:',
        a: '2',
        b: '1/2',
        c: '−2',
        d: '−1/2',
        ans: 'c'
    },
    {
        qusion: 'The characteristic of log 4500 is: / log 4500 کا کریکٹرسٹک (characteristic) ہے:',
        a: '2',
        b: '3',
        c: '4',
        d: '5',
        ans: 'b'
    },
    {
        qusion: 'The characteristic of log 0.0045 is: / log 0.0045 کا کریکٹرسٹک (characteristic) ہے:',
        a: '3',
        b: '2',
        c: '−2',
        d: '−3 (3̄)',
        ans: 'd'
    },
    {
        qusion: 'The base of the common logarithm is: / عام لوگارتھم کی بنیاد ہے:',
        a: '2',
        b: 'e',
        c: '10',
        d: '100',
        ans: 'c'
    },
    {
        qusion: 'The base of the natural logarithm is: / قدرتی لوگارتھم کی بنیاد ہے:',
        a: '10',
        b: 'e',
        c: '2',
        d: 'π',
        ans: 'b'
    },
    {
        qusion: 'If log x = 2 (base 10), then x = ? / اگر log x = 2 (بنیاد 10) ہو تو x = ؟',
        a: '2',
        b: '20',
        c: '100',
        d: '0.01',
        ans: 'c'
    },
    {
        qusion: 'If log 2 = 0.3010, then log 20 = ? / اگر log 2 = 0.3010 ہو تو log 20 = ؟',
        a: '0.6020',
        b: '1.3010',
        c: '3.010',
        d: '0.3010',
        ans: 'b'
    }
];

const chapter3Questions = [
    {
        qusion: 'How many elements are in the set of prime numbers less than 10? / 10 سے کم مفرد اعداد کے سیٹ میں کتنے عناصر ہیں؟',
        a: '3',
        b: '4',
        c: '5',
        d: '6',
        ans: 'b'
    },
    {
        qusion: 'If A = {1, 2, 3} and B = {3, 4, 5}, then A ∪ B = ? / اگر A = {1, 2, 3} اور B = {3, 4, 5} ہو تو A ∪ B = ؟',
        a: '{3}',
        b: '{1, 2, 4, 5}',
        c: '{1, 2, 3, 4, 5}',
        d: '{2, 3, 4}',
        ans: 'c'
    },
    {
        qusion: 'If A = {1, 2, 3} and B = {3, 4, 5}, then A ∩ B = ? / اگر A = {1, 2, 3} اور B = {3, 4, 5} ہو تو A ∩ B = ؟',
        a: '{1, 2, 3, 4, 5}',
        b: '{1, 2}',
        c: '{4, 5}',
        d: '{3}',
        ans: 'd'
    },
    {
        qusion: 'If A = {1, 2, 3} and B = {3, 4, 5}, then A − B = ? / اگر A = {1, 2, 3} اور B = {3, 4, 5} ہو تو A − B = ؟',
        a: '{3}',
        b: '{4, 5}',
        c: '{1, 2}',
        d: '{1, 2, 3}',
        ans: 'c'
    },
    {
        qusion: 'The number of subsets of a set having 3 elements is: / تین عناصر والے سیٹ کے ذیلی سیٹوں کی تعداد ہے:',
        a: '3',
        b: '6',
        c: '8',
        d: '9',
        ans: 'c'
    },
    {
        qusion: 'If U = {1, 2, 3, 4, 5, 6} and A = {2, 4, 6}, then A′ (complement of A) = ? / اگر U = {1, 2, 3, 4, 5, 6} اور A = {2, 4, 6} ہو تو A′ (A کا متمم) = ؟',
        a: '{2, 4, 6}',
        b: '{1, 3, 5}',
        c: '{1, 2, 3}',
        d: '{1, 3, 5, 6}',
        ans: 'b'
    },
    {
        qusion: 'Which of the following is the null (empty) set? / درج ذیل میں سے کون سا خالی سیٹ (null set) ہے؟',
        a: '{0}',
        b: '{1}',
        c: '{x | x ∈ N, 1 < x < 2}',
        d: '{∅}',
        ans: 'c'
    },
    {
        qusion: 'If n(A) = 5, n(B) = 4 and n(A ∩ B) = 2, then n(A ∪ B) = ? / اگر n(A) = 5، n(B) = 4 اور n(A ∩ B) = 2 ہو تو n(A ∪ B) = ؟',
        a: '9',
        b: '11',
        c: '3',
        d: '7',
        ans: 'd'
    },
    {
        qusion: 'For any sets A, B and C, A ∩ (B ∪ C) is equal to: / کسی بھی سیٹ A، B اور C کے لیے A ∩ (B ∪ C) برابر ہے:',
        a: '(A ∩ B) ∪ (A ∩ C)',
        b: '(A ∪ B) ∩ (A ∪ C)',
        c: '(A ∩ B) ∩ C',
        d: 'A ∪ B ∪ C',
        ans: 'a'
    },
    {
        qusion: 'If n(A) = 2 and n(B) = 3, then n(A × B) = ? / اگر n(A) = 2 اور n(B) = 3 ہو تو n(A × B) = ؟',
        a: '5',
        b: '6',
        c: '8',
        d: '9',
        ans: 'b'
    },
    {
        qusion: 'The domain of the relation {(1, 2), (3, 4), (5, 6)} is: / تعلق (relation) {(1, 2), (3, 4), (5, 6)} کا دائرہ کار (domain) ہے:',
        a: '{2, 4, 6}',
        b: '{1, 2, 3, 4, 5, 6}',
        c: '{1, 3, 5}',
        d: '{1, 2, 3}',
        ans: 'c'
    },
    {
        qusion: 'The range of the relation {(1, 2), (3, 4), (5, 6)} is: / تعلق (relation) {(1, 2), (3, 4), (5, 6)} کا سلسلہ (range) ہے:',
        a: '{2, 4, 6}',
        b: '{1, 3, 5}',
        c: '{1, 2, 3, 4, 5, 6}',
        d: '{1, 2, 3}',
        ans: 'a'
    },
    {
        qusion: 'Which of the following relations is a function? / درج ذیل میں سے کون سا تعلق تفاعل (function) ہے؟',
        a: '{(1, 2), (1, 3)}',
        b: '{(1, 1), (1, 2), (2, 3)}',
        c: '{(2, 3), (2, 4)}',
        d: '{(1, 2), (2, 2), (3, 2)}',
        ans: 'd'
    },
    {
        qusion: 'If f(x) = 2x + 3, then f(2) = ? / اگر f(x) = 2x + 3 ہو تو f(2) = ؟',
        a: '5',
        b: '9',
        c: '7',
        d: '4',
        ans: 'c'
    },
    {
        qusion: 'If f(x) = x², then f(−3) = ? / اگر f(x) = x² ہو تو f(−3) = ؟',
        a: '−9',
        b: '6',
        c: '−6',
        d: '9',
        ans: 'd'
    },
    {
        qusion: 'The graph of the function f(x) = x² is a: / تفاعل f(x) = x² کا گراف ہوتا ہے:',
        a: 'Straight line / سیدھی لکیر',
        b: 'Parabola / قطع مکافی',
        c: 'Circle / دائرہ',
        d: 'Hyperbola / قطع زائد',
        ans: 'b'
    }
];


const chapter4Questions = [
    {
        qusion: 'Factorize x² + 5x + 6. / x² + 5x + 6 کے عوامل معلوم کریں۔',
        a: '(x + 1)(x + 6)',
        b: '(x + 2)(x + 3)',
        c: '(x - 2)(x - 3)',
        d: '(x + 5)(x + 1)',
        ans: 'b'
    },
    {
        qusion: 'Factorize x² - 9. / x² - 9 کے عوامل معلوم کریں۔',
        a: '(x - 3)(x + 3)',
        b: '(x - 9)(x + 1)',
        c: '(x - 3)²',
        d: '(x + 9)(x - 1)',
        ans: 'a'
    },
    {
        qusion: 'Factorize x² + 7x + 12. / x² + 7x + 12 کے عوامل ہیں:',
        a: '(x + 2)(x + 6)',
        b: '(x - 3)(x - 4)',
        c: '(x + 3)(x + 4)',
        d: '(x + 1)(x + 12)',
        ans: 'c'
    },
    {
        qusion: 'Factorize 4x² - 25. / 4x² - 25 کے عوامل معلوم کریں۔',
        a: '(2x - 5)(2x + 5)',
        b: '(4x - 5)(x + 5)',
        c: '(2x - 5)²',
        d: '(4x + 5)(x - 5)',
        ans: 'a'
    },
    {
        qusion: 'Factorize x² - 10x + 25. / x² - 10x + 25 کے عوامل ہیں:',
        a: '(x + 5)²',
        b: '(x - 5)(x + 5)',
        c: '(x - 10)(x + 5)',
        d: '(x - 5)²',
        ans: 'd'
    },
    {
        qusion: 'Simplify 3x + 5x - 2x. / 3x + 5x - 2x کو سادہ کریں۔',
        a: '6x',
        b: '10x',
        c: '8x',
        d: '6x²',
        ans: 'a'
    },
    {
        qusion: 'Simplify 2a(3a + 4). / 2a(3a + 4) کو پھیلائیں۔',
        a: '6a² + 4',
        b: '6a² + 8a',
        c: '5a² + 8a',
        d: '6a + 8',
        ans: 'b'
    },
    {
        qusion: 'Expand (x + 3)². / (x + 3)² کو پھیلائیں۔',
        a: 'x² + 9',
        b: 'x² + 3x + 9',
        c: 'x² + 6x + 9',
        d: 'x² + 6',
        ans: 'c'
    },
    {
        qusion: 'Expand (a - b)². / (a - b)² کو پھیلائیں۔',
        a: 'a² - b²',
        b: 'a² + 2ab + b²',
        c: 'a² - ab + b²',
        d: 'a² - 2ab + b²',
        ans: 'd'
    },
    {
        qusion: 'Simplify (x² × x³). / (x² × x³) کو سادہ کریں۔',
        a: 'x⁵',
        b: 'x⁶',
        c: 'x',
        d: 'x⁹',
        ans: 'a'
    },
    {
        qusion: 'Simplify x⁷ / x³, where x ≠ 0. / اگر x ≠ 0 ہو تو x⁷ / x³ کو سادہ کریں۔',
        a: 'x²',
        b: 'x⁴',
        c: 'x¹⁰',
        d: 'x³',
        ans: 'b'
    },
    {
        qusion: 'Factorize 3x² + 6x. / 3x² + 6x کے عوامل معلوم کریں۔',
        a: '3x(x + 2)',
        b: '3(x² + 2)',
        c: 'x(3x + 6x)',
        d: '6x(x + 3)',
        ans: 'a'
    },
    {
        qusion: 'Factorize x² - 4x. / x² - 4x کے عوامل ہیں:',
        a: '(x - 4)(x + 1)',
        b: 'x(x + 4)',
        c: 'x(x - 4)',
        d: '(x - 2)²',
        ans: 'c'
    },
    {
        qusion: 'Simplify (x + 2) + (3x - 5). / (x + 2) + (3x - 5) کو سادہ کریں۔',
        a: '4x + 7',
        b: '2x - 3',
        c: '4x - 3',
        d: '4x + 3',
        ans: 'c'
    },
    {
        qusion: 'Factorize x² - 16. / x² - 16 کے عوامل معلوم کریں۔',
        a: '(x - 8)(x + 2)',
        b: '(x - 4)(x + 4)',
        c: '(x - 4)²',
        d: '(x + 16)(x - 1)',
        ans: 'b'
    },
    {
        qusion: 'If a = 2 and b = 3, find a² + 2ab + b². / اگر a = 2 اور b = 3 ہو تو a² + 2ab + b² معلوم کریں۔',
        a: '13',
        b: '25',
        c: '36',
        d: '49',
        ans: 'c'
    }
];


const chapter5Questions = [
    {
        qusion: 'Solve 2x + 3 = 11. / 2x + 3 = 11 حل کریں۔',
        a: '3',
        b: '4',
        c: '5',
        d: '7',
        ans: 'b'
    },
    {
        qusion: 'Solve 3x - 5 = 10. / 3x - 5 = 10 حل کریں۔',
        a: '3',
        b: '4',
        c: '5',
        d: '6',
        ans: 'c'
    },
    {
        qusion: 'Solve 5x = 35. / 5x = 35 حل کریں۔',
        a: '5',
        b: '6',
        c: '7',
        d: '8',
        ans: 'c'
    },
    {
        qusion: 'Solve x/4 = 3. / x/4 = 3 حل کریں۔',
        a: '7',
        b: '12',
        c: '4',
        d: '9',
        ans: 'b'
    },
    {
        qusion: 'Solve 2(x + 3) = 14. / 2(x + 3) = 14 حل کریں۔',
        a: '2',
        b: '3',
        c: '4',
        d: '5',
        ans: 'c'
    },
    {
        qusion: 'Solve 4x + 1 = 2x + 9. / 4x + 1 = 2x + 9 حل کریں۔',
        a: '2',
        b: '3',
        c: '4',
        d: '5',
        ans: 'c'
    },
    {
        qusion: 'If x + 7 = 12, then x = ? / اگر x + 7 = 12 ہو تو x = ؟',
        a: '3',
        b: '4',
        c: '5',
        d: '6',
        ans: 'c'
    },
    {
        qusion: 'Solve 3x + 2 < 11. / 3x + 2 < 11 حل کریں۔',
        a: 'x < 3',
        b: 'x > 3',
        c: 'x < 5',
        d: 'x > 5',
        ans: 'a'
    },
    {
        qusion: 'Solve x - 4 > 2. / x - 4 > 2 حل کریں۔',
        a: 'x > 2',
        b: 'x > 6',
        c: 'x < 6',
        d: 'x < 2',
        ans: 'b'
    },
    {
        qusion: 'Solve 2x ≤ 10. / 2x ≤ 10 حل کریں۔',
        a: 'x ≥ 5',
        b: 'x < 5',
        c: 'x ≤ 5',
        d: 'x > 5',
        ans: 'c'
    },
    {
        qusion: 'Solve −2x > 8. / −2x > 8 حل کریں۔',
        a: 'x > −4',
        b: 'x < −4',
        c: 'x > 4',
        d: 'x < 4',
        ans: 'b'
    },
    {
        qusion: 'Which symbol means “less than or equal to”? / کون سی علامت “چھوٹا یا برابر” ظاہر کرتی ہے؟',
        a: '≥',
        b: '>',
        c: '≤',
        d: '<',
        ans: 'c'
    },
    {
        qusion: 'Which of these is a linear equation in one variable? / درج ذیل میں سے ایک متغیر میں خطی مساوات کون سی ہے؟',
        a: 'x² + 2 = 6',
        b: '3x + 2 = 8',
        c: 'xy = 10',
        d: '1/x = 2',
        ans: 'b'
    },
    {
        qusion: 'If 2x = 18, then x = ? / اگر 2x = 18 ہو تو x = ؟',
        a: '6',
        b: '8',
        c: '9',
        d: '12',
        ans: 'c'
    },
    {
        qusion: 'Solve 7x - 14 = 0. / 7x - 14 = 0 حل کریں۔',
        a: '1',
        b: '2',
        c: '3',
        d: '4',
        ans: 'b'
    },
    {
        qusion: 'If 2x + 1 ≥ 7, then: / اگر 2x + 1 ≥ 7 ہو تو:',
        a: 'x ≥ 3',
        b: 'x ≤ 3',
        c: 'x > 4',
        d: 'x < 3',
        ans: 'a'
    }
];


const chapter6Questions = [
    {
        qusion: 'In a right-angled triangle, sin θ is equal to: / قائمہ مثلث میں sin θ برابر ہے:',
        a: 'Base / قاعدہ ÷ وتر',
        b: 'Perpendicular / عمود ÷ وتر',
        c: 'وتر ÷ عمود',
        d: 'عمود ÷ قاعدہ',
        ans: 'b'
    },
    {
        qusion: 'In a right-angled triangle, cos θ is equal to: / قائمہ مثلث میں cos θ برابر ہے:',
        a: 'Perpendicular / وتر',
        b: 'Base / وتر',
        c: 'Perpendicular / Base',
        d: 'وتر / قاعدہ',
        ans: 'b'
    },
    {
        qusion: 'In a right-angled triangle, tan θ is equal to: / قائمہ مثلث میں tan θ برابر ہے:',
        a: 'Perpendicular / Base',
        b: 'Base / Perpendicular',
        c: 'Perpendicular / Hypotenuse',
        d: 'Hypotenuse / Base',
        ans: 'a'
    },
    {
        qusion: 'The value of sin 30° is: / sin 30° کی قیمت ہے:',
        a: '1',
        b: '√3/2',
        c: '1/2',
        d: '0',
        ans: 'c'
    },
    {
        qusion: 'The value of cos 60° is: / cos 60° کی قیمت ہے:',
        a: '√3/2',
        b: '1/2',
        c: '1',
        d: '0',
        ans: 'b'
    },
    {
        qusion: 'The value of tan 45° is: / tan 45° کی قیمت ہے:',
        a: '0',
        b: '√3',
        c: '1/2',
        d: '1',
        ans: 'd'
    },
    {
        qusion: 'The value of sin 90° is: / sin 90° کی قیمت ہے:',
        a: '0',
        b: '1/2',
        c: '1',
        d: '√3/2',
        ans: 'c'
    },
    {
        qusion: 'The value of cos 0° is: / cos 0° کی قیمت ہے:',
        a: '1',
        b: '0',
        c: '1/2',
        d: 'Undefined / غیر معین',
        ans: 'a'
    },
    {
        qusion: 'Which identity is correct? / کون سی شناخت درست ہے؟',
        a: 'sin θ + cos θ = 1',
        b: 'sin² θ + cos² θ = 1',
        c: 'tan θ = sin θ × cos θ',
        d: 'sin θ = cos θ for every angle',
        ans: 'b'
    },
    {
        qusion: 'tan θ is equal to: / tan θ برابر ہے:',
        a: 'cos θ / sin θ',
        b: '1 / sin θ',
        c: 'sin θ / cos θ',
        d: '1 / cos θ',
        ans: 'c'
    },
    {
        qusion: 'If the perpendicular is 3 and the hypotenuse is 5, then sin θ is: / اگر عمود 3 اور وتر 5 ہو تو sin θ ہے:',
        a: '3/5',
        b: '4/5',
        c: '5/3',
        d: '3/4',
        ans: 'a'
    },
    {
        qusion: 'If the base is 4 and the hypotenuse is 5, then cos θ is: / اگر قاعدہ 4 اور وتر 5 ہو تو cos θ ہے:',
        a: '3/5',
        b: '4/5',
        c: '5/4',
        d: '4/3',
        ans: 'b'
    },
    {
        qusion: 'The value of tan 30° is: / tan 30° کی قیمت ہے:',
        a: '√3',
        b: '1',
        c: '√3/3',
        d: '0',
        ans: 'c'
    },
    {
        qusion: 'The value of cos 30° is: / cos 30° کی قیمت ہے:',
        a: '1/2',
        b: '1',
        c: '√3/2',
        d: '√3',
        ans: 'c'
    },
    {
        qusion: 'The reciprocal of sin θ is: / sin θ کا معکوس ہے:',
        a: 'sec θ',
        b: 'cot θ',
        c: 'tan θ',
        d: 'cosec θ',
        ans: 'd'
    },
    {
        qusion: 'The reciprocal of cos θ is: / cos θ کا معکوس ہے:',
        a: 'sec θ',
        b: 'cosec θ',
        c: 'cot θ',
        d: 'tan θ',
        ans: 'a'
    }
];


const chapter7Questions = [
    {
        qusion: 'The coordinates of the origin are: / مبدا کے مختصات ہیں:',
        a: '(1, 1)',
        b: '(0, 0)',
        c: '(0, 1)',
        d: '(1, 0)',
        ans: 'b'
    },
    {
        qusion: 'The horizontal axis is called the: / افقی محور کو کہتے ہیں:',
        a: 'Y-axis / محور صادات',
        b: 'Origin / مبدا',
        c: 'X-axis / محور فواصل',
        d: 'Quadrant / ربع',
        ans: 'c'
    },
    {
        qusion: 'The vertical axis is called the: / عمودی محور کو کہتے ہیں:',
        a: 'X-axis / محور فواصل',
        b: 'Y-axis / محور صادات',
        c: 'Origin / مبدا',
        d: 'Coordinate plane / مختصاتی سطح',
        ans: 'b'
    },
    {
        qusion: 'In which quadrant are both coordinates positive? / کس ربع میں دونوں مختصات مثبت ہوتے ہیں؟',
        a: 'First quadrant / پہلا ربع',
        b: 'Second quadrant / دوسرا ربع',
        c: 'Third quadrant / تیسرا ربع',
        d: 'Fourth quadrant / چوتھا ربع',
        ans: 'a'
    },
    {
        qusion: 'The point (−3, 4) lies in which quadrant? / نقطہ (−3, 4) کس ربع میں ہے؟',
        a: 'First / پہلا',
        b: 'Second / دوسرا',
        c: 'Third / تیسرا',
        d: 'Fourth / چوتھا',
        ans: 'b'
    },
    {
        qusion: 'The point (−2, −5) lies in which quadrant? / نقطہ (−2, −5) کس ربع میں ہے؟',
        a: 'First / پہلا',
        b: 'Second / دوسرا',
        c: 'Third / تیسرا',
        d: 'Fourth / چوتھا',
        ans: 'c'
    },
    {
        qusion: 'The point (4, −2) lies in which quadrant? / نقطہ (4, −2) کس ربع میں ہے؟',
        a: 'First / پہلا',
        b: 'Second / دوسرا',
        c: 'Third / تیسرا',
        d: 'Fourth / چوتھا',
        ans: 'd'
    },
    {
        qusion: 'A point on the X-axis has its: / محور X پر واقع نقطے کا:',
        a: 'x-coordinate always zero / x مختص ہمیشہ صفر ہوتا ہے',
        b: 'y-coordinate always zero / y مختص ہمیشہ صفر ہوتا ہے',
        c: 'both coordinates zero / دونوں مختص صفر ہوتے ہیں',
        d: 'coordinates always equal / مختص ہمیشہ برابر ہوتے ہیں',
        ans: 'b'
    },
    {
        qusion: 'A point on the Y-axis has its: / محور Y پر واقع نقطے کا:',
        a: 'x-coordinate always zero / x مختص ہمیشہ صفر ہوتا ہے',
        b: 'y-coordinate always zero / y مختص ہمیشہ صفر ہوتا ہے',
        c: 'both coordinates positive / دونوں مختص مثبت ہوتے ہیں',
        d: 'coordinates always equal / مختص ہمیشہ برابر ہوتے ہیں',
        ans: 'a'
    },
    {
        qusion: 'The abscissa of the point (5, −2) is: / نقطہ (5, −2) کا فاصلہ نما (abscissa) ہے:',
        a: '−2',
        b: '5',
        c: '3',
        d: '7',
        ans: 'b'
    },
    {
        qusion: 'The ordinate of the point (5, −2) is: / نقطہ (5, −2) کا صادی نما (ordinate) ہے:',
        a: '5',
        b: '2',
        c: '−2',
        d: '−5',
        ans: 'c'
    },
    {
        qusion: 'Which point lies on the X-axis? / کون سا نقطہ محور X پر واقع ہے؟',
        a: '(0, 4)',
        b: '(3, 0)',
        c: '(2, 2)',
        d: '(−1, 5)',
        ans: 'b'
    },
    {
        qusion: 'Which point lies on the Y-axis? / کون سا نقطہ محور Y پر واقع ہے؟',
        a: '(4, 0)',
        b: '(2, 3)',
        c: '(0, −6)',
        d: '(−2, 1)',
        ans: 'c'
    },
    {
        qusion: 'The distance between (0, 0) and (3, 4) is: / (0, 0) اور (3, 4) کے درمیان فاصلہ ہے:',
        a: '3 units / 3 اکائیاں',
        b: '4 units / 4 اکائیاں',
        c: '5 units / 5 اکائیاں',
        d: '7 units / 7 اکائیاں',
        ans: 'c'
    },
    {
        qusion: 'The midpoint of (2, 4) and (6, 8) is: / (2, 4) اور (6, 8) کا وسطی نقطہ ہے:',
        a: '(4, 6)',
        b: '(8, 12)',
        c: '(2, 2)',
        d: '(3, 4)',
        ans: 'a'
    },
    {
        qusion: 'The reflection of (3, 2) across the X-axis is: / نقطہ (3, 2) کا محور X کے لحاظ سے عکس ہے:',
        a: '(−3, 2)',
        b: '(3, −2)',
        c: '(−3, −2)',
        d: '(2, 3)',
        ans: 'b'
    }
];


const chapter8Questions = [
    {
        qusion: 'The formula for the distance between (x₁, y₁) and (x₂, y₂) is: / دو نقاط کے درمیان فاصلے کا فارمولا ہے:',
        a: '√[(x₂ − x₁)² + (y₂ − y₁)²]',
        b: '(x₁ + x₂) / 2',
        c: 'x₂ − x₁',
        d: 'y₂ − y₁',
        ans: 'a'
    },
    {
        qusion: 'The midpoint formula is: / وسطی نقطے کا فارمولا ہے:',
        a: '(x₂ − x₁, y₂ − y₁)',
        b: '((x₁ + x₂)/2, (y₁ + y₂)/2)',
        c: '(x₁ + x₂, y₁ + y₂)',
        d: '(x₁y₁, x₂y₂)',
        ans: 'b'
    },
    {
        qusion: 'The distance between (0, 0) and (6, 8) is: / (0, 0) اور (6, 8) کے درمیان فاصلہ ہے:',
        a: '6 units / 6 اکائیاں',
        b: '8 units / 8 اکائیاں',
        c: '10 units / 10 اکائیاں',
        d: '14 units / 14 اکائیاں',
        ans: 'c'
    },
    {
        qusion: 'The midpoint of (2, 6) and (8, 10) is: / (2, 6) اور (8, 10) کا وسطی نقطہ ہے:',
        a: '(5, 8)',
        b: '(10, 16)',
        c: '(3, 4)',
        d: '(6, 7)',
        ans: 'a'
    },
    {
        qusion: 'The distance between (1, 2) and (1, 7) is: / (1, 2) اور (1, 7) کے درمیان فاصلہ ہے:',
        a: '3 units / 3 اکائیاں',
        b: '5 units / 5 اکائیاں',
        c: '7 units / 7 اکائیاں',
        d: '9 units / 9 اکائیاں',
        ans: 'b'
    },
    {
        qusion: 'The distance between (2, 3) and (7, 3) is: / (2, 3) اور (7, 3) کے درمیان فاصلہ ہے:',
        a: '2 units / 2 اکائیاں',
        b: '3 units / 3 اکائیاں',
        c: '5 units / 5 اکائیاں',
        d: '10 units / 10 اکائیاں',
        ans: 'c'
    },
    {
        qusion: 'The midpoint of (0, 0) and (4, 6) is: / (0, 0) اور (4, 6) کا وسطی نقطہ ہے:',
        a: '(4, 6)',
        b: '(2, 3)',
        c: '(1, 3)',
        d: '(0, 3)',
        ans: 'b'
    },
    {
        qusion: 'If two points have the same x-coordinate, the line joining them is: / اگر دو نقاط کے x مختص برابر ہوں تو ان کو ملانے والی لکیر ہے:',
        a: 'Horizontal / افقی',
        b: 'Vertical / عمودی',
        c: 'Curved / خم دار',
        d: 'Circular / دائروی',
        ans: 'b'
    },
    {
        qusion: 'If two points have the same y-coordinate, the line joining them is: / اگر دو نقاط کے y مختص برابر ہوں تو ان کو ملانے والی لکیر ہے:',
        a: 'Vertical / عمودی',
        b: 'Horizontal / افقی',
        c: 'Circular / دائروی',
        d: 'Curved / خم دار',
        ans: 'b'
    },
    {
        qusion: 'The reflection of (−4, 3) across the Y-axis is: / نقطہ (−4, 3) کا محور Y کے لحاظ سے عکس ہے:',
        a: '(4, 3)',
        b: '(−4, −3)',
        c: '(4, −3)',
        d: '(3, −4)',
        ans: 'a'
    },
    {
        qusion: 'The reflection of (5, −2) across the X-axis is: / نقطہ (5, −2) کا محور X کے لحاظ سے عکس ہے:',
        a: '(−5, −2)',
        b: '(5, 2)',
        c: '(−5, 2)',
        d: '(2, 5)',
        ans: 'b'
    },
    {
        qusion: 'The point (−3, 0) lies on the: / نقطہ (−3, 0) واقع ہے:',
        a: 'X-axis / محور X',
        b: 'Y-axis / محور Y',
        c: 'First quadrant / پہلے ربع',
        d: 'Third quadrant / تیسرے ربع',
        ans: 'a'
    },
    {
        qusion: 'The point (0, 7) lies on the: / نقطہ (0, 7) واقع ہے:',
        a: 'X-axis / محور X',
        b: 'Y-axis / محور Y',
        c: 'Fourth quadrant / چوتھے ربع',
        d: 'Third quadrant / تیسرے ربع',
        ans: 'b'
    },
    {
        qusion: 'The distance between (−2, 0) and (3, 0) is: / (−2, 0) اور (3, 0) کے درمیان فاصلہ ہے:',
        a: '1 unit / 1 اکائی',
        b: '3 units / 3 اکائیاں',
        c: '5 units / 5 اکائیاں',
        d: '6 units / 6 اکائیاں',
        ans: 'c'
    },
    {
        qusion: 'The midpoint of (−2, 4) and (6, 4) is: / (−2, 4) اور (6, 4) کا وسطی نقطہ ہے:',
        a: '(2, 4)',
        b: '(4, 8)',
        c: '(−4, 4)',
        d: '(2, 0)',
        ans: 'a'
    },
    {
        qusion: 'The distance between (0, 0) and (5, 12) is: / (0, 0) اور (5, 12) کے درمیان فاصلہ ہے:',
        a: '12 units / 12 اکائیاں',
        b: '13 units / 13 اکائیاں',
        c: '17 units / 17 اکائیاں',
        d: '7 units / 7 اکائیاں',
        ans: 'b'
    }
];

const chapter9Questions = [
    {
        qusion: 'Similar figures have the same: / متشابہ اشکال کی شکل ہوتی ہے:',
        a: 'Shape only / صرف شکل ایک جیسی',
        b: 'Size only / صرف سائز ایک جیسا',
        c: 'Area always equal / رقبہ ہمیشہ برابر',
        d: 'Perimeter always equal / محیط ہمیشہ برابر',
        ans: 'a'
    },
    {
        qusion: 'In similar polygons, corresponding angles are: / متشابہ کثیر الاضلاع کے متناظر زاویے ہوتے ہیں:',
        a: 'Unequal / غیر مساوی',
        b: 'Equal / برابر',
        c: 'Always right angles / ہمیشہ قائمہ زاویے',
        d: 'Always obtuse / ہمیشہ منفرجہ',
        ans: 'b'
    },
    {
        qusion: 'In similar polygons, corresponding sides are: / متشابہ کثیر الاضلاع کے متناظر اضلاع ہوتے ہیں:',
        a: 'Equal in every case / ہر صورت برابر',
        b: 'Perpendicular / عموداً',
        c: 'Proportional / متناسب',
        d: 'Parallel in every case / ہر صورت متوازی',
        ans: 'c'
    },
    {
        qusion: 'If two triangles have equal corresponding angles, they are: / اگر دو مثلثوں کے متناظر زاویے برابر ہوں تو وہ ہیں:',
        a: 'Similar / متشابہ',
        b: 'Always congruent / ہمیشہ متطابق',
        c: 'Always equilateral / ہمیشہ متساوی الاضلاع',
        d: 'Not related / غیر متعلق',
        ans: 'a'
    },
    {
        qusion: 'If the sides of one triangle are 3, 4, 5 and the corresponding sides of another are 6, 8, 10, the triangles are: / اگر دو مثلثوں کے متناظر اضلاع 3، 4، 5 اور 6، 8، 10 ہوں تو مثلثیں ہیں:',
        a: 'Not similar / غیر متشابہ',
        b: 'Similar / متشابہ',
        c: 'Always congruent / ہمیشہ متطابق',
        d: 'Equilateral / متساوی الاضلاع',
        ans: 'b'
    },
    {
        qusion: 'The ratio of corresponding sides of two similar triangles is 2:3. If a side of the smaller triangle is 4 cm, the corresponding side of the larger triangle is: / دو متشابہ مثلثوں کے متناظر اضلاع کا تناسب 2:3 ہے۔ چھوٹی مثلث کا ضلع 4 سینٹی میٹر ہو تو بڑی مثلث کا متناظر ضلع ہے:',
        a: '5 cm',
        b: '6 cm',
        c: '8 cm',
        d: '12 cm',
        ans: 'b'
    },
    {
        qusion: 'If the corresponding sides of two similar figures are in the ratio 1:4, their perimeter ratio is: / دو متشابہ اشکال کے متناظر اضلاع کا تناسب 1:4 ہو تو محیط کا تناسب ہے:',
        a: '1:2',
        b: '1:4',
        c: '1:8',
        d: '1:16',
        ans: 'b'
    },
    {
        qusion: 'If two similar triangles have a corresponding side ratio of 2:5, the ratio of their areas is: / دو متشابہ مثلثوں کے متناظر اضلاع کا تناسب 2:5 ہو تو ان کے رقبوں کا تناسب ہے:',
        a: '2:5',
        b: '4:25',
        c: '4:10',
        d: '5:2',
        ans: 'b'
    },
    {
        qusion: 'Two triangles are similar by the AA criterion when: / AA معیار کے مطابق دو مثلثیں متشابہ ہوتی ہیں جب:',
        a: 'Two corresponding angles are equal / دو متناظر زاویے برابر ہوں',
        b: 'All sides are unequal / تمام اضلاع غیر برابر ہوں',
        c: 'Their areas are equal / ان کے رقبے برابر ہوں',
        d: 'Their perimeters are equal / ان کے محیط برابر ہوں',
        ans: 'a'
    },
    {
        qusion: 'If corresponding sides of two triangles are proportional, the triangles are similar by: / اگر دو مثلثوں کے متناظر اضلاع متناسب ہوں تو وہ کس معیار کے تحت متشابہ ہیں؟',
        a: 'AA',
        b: 'SSS',
        c: 'ASA only',
        d: 'RHS only',
        ans: 'b'
    },
    {
        qusion: 'A triangle has sides 5 cm, 7 cm, and 9 cm. A similar triangle has scale factor 2. Its corresponding sides are: / ایک مثلث کے اضلاع 5، 7، 9 سینٹی میٹر ہیں۔ دوسری متشابہ مثلث کا پیمانے کا عامل 2 ہے۔ اس کے متناظر اضلاع ہیں:',
        a: '5, 7, 9 cm',
        b: '7, 9, 11 cm',
        c: '10, 14, 18 cm',
        d: '2.5, 3.5, 4.5 cm',
        ans: 'c'
    },
    {
        qusion: 'If two similar figures have scale factor 3, the ratio of their corresponding sides is: / اگر دو متشابہ اشکال کا پیمانے کا عامل 3 ہو تو متناظر اضلاع کا تناسب ہے:',
        a: '1:3',
        b: '3:1',
        c: '1:9',
        d: '9:1',
        ans: 'b'
    },
    {
        qusion: 'If two similar triangles have equal corresponding sides, they are: / اگر دو متشابہ مثلثوں کے متناظر اضلاع برابر ہوں تو وہ ہیں:',
        a: 'Only similar / صرف متشابہ',
        b: 'Congruent / متطابق',
        c: 'Always right-angled / ہمیشہ قائمہ الزاویہ',
        d: 'Always obtuse / ہمیشہ منفرجہ',
        ans: 'b'
    },
    {
        qusion: 'A triangle with sides 6, 8, 10 is similar to a triangle with sides: / 6، 8، 10 اضلاع والی مثلث کس اضلاع والی مثلث کے متشابہ ہے؟',
        a: '3, 4, 5',
        b: '4, 5, 6',
        c: '6, 8, 12',
        d: '2, 3, 4',
        ans: 'a'
    },
    {
        qusion: 'If the ratio of corresponding sides of two similar triangles is 3:4, and a side of the first is 9 cm, the corresponding side of the second is: / دو متشابہ مثلثوں کے متناظر اضلاع کا تناسب 3:4 ہے۔ پہلی مثلث کا ضلع 9 سینٹی میٹر ہو تو دوسری مثلث کا متناظر ضلع ہے:',
        a: '10 cm',
        b: '12 cm',
        c: '15 cm',
        d: '18 cm',
        ans: 'b'
    },
    {
        qusion: 'Which statement is true for similar triangles? / متشابہ مثلثوں کے لیے کون سا بیان درست ہے؟',
        a: 'Their corresponding angles are equal / ان کے متناظر زاویے برابر ہوتے ہیں',
        b: 'Their areas must be equal / ان کے رقبے لازماً برابر ہوتے ہیں',
        c: 'Their sides must be equal / ان کے اضلاع لازماً برابر ہوتے ہیں',
        d: 'Their perimeters must be equal / ان کے محیط لازماً برابر ہوتے ہیں',
        ans: 'a'
    }
];

const chapter10Questions = [
    {
        qusion: 'A function is commonly represented by: / فنکشن کو عام طور پر کس طرح ظاہر کیا جاتا ہے؟',
        a: 'y = f(x)',
        b: 'x = y + z',
        c: 'x + y = 0',
        d: 'a = b',
        ans: 'a'
    },
    {
        qusion: 'In y = f(x), x is called: / y = f(x) میں x کو کیا کہتے ہیں؟',
        a: 'Dependent variable / تابع متغیر',
        b: 'Independent variable / آزاد متغیر',
        c: 'Constant / مستقل',
        d: 'Coefficient / عددی سر',
        ans: 'b'
    },
    {
        qusion: 'In y = f(x), y depends on: / y = f(x) میں y کس پر منحصر ہوتا ہے؟',
        a: 'x',
        b: '0',
        c: '1',
        d: 'None of these / ان میں سے کوئی نہیں',
        ans: 'a'
    },
    {
        qusion: 'The horizontal axis is called: / افقی محور کو کیا کہتے ہیں؟',
        a: 'Y-axis / محور واے',
        b: 'X-axis / محور ایکس',
        c: 'Origin / مبدا',
        d: 'Vertical axis / عمودی محور',
        ans: 'b'
    },
    {
        qusion: 'The vertical axis is called: / عمودی محور کو کیا کہتے ہیں؟',
        a: 'X-axis / محور ایکس',
        b: 'Y-axis / محور واے',
        c: 'Origin / مبدا',
        d: 'Horizontal axis / افقی محور',
        ans: 'b'
    },
    {
        qusion: 'The point where the x-axis and y-axis intersect is called: / جہاں x اور y محور ایک دوسرے کو کاٹتے ہیں اسے کیا کہتے ہیں؟',
        a: 'Vertex / راس',
        b: 'Origin / مبدا',
        c: 'Slope / ڈھلوان',
        d: 'Intercept / محور کاٹ',
        ans: 'b'
    },
    {
        qusion: 'The coordinates of the origin are: / مبدا کے محدد کیا ہیں؟',
        a: '(1, 1)',
        b: '(0, 1)',
        c: '(0, 0)',
        d: '(1, 0)',
        ans: 'c'
    },
    {
        qusion: 'An ordered pair is written as: / مرتب جوڑے کو کس طرح لکھا جاتا ہے؟',
        a: '(y, x)',
        b: '(x, y)',
        c: '(x + y)',
        d: '[x, y, z]',
        ans: 'b'
    },
    {
        qusion: 'The graph of a linear function is generally a: / خطی فنکشن کا گراف عام طور پر کیا ہوتا ہے؟',
        a: 'Circle / دائرہ',
        b: 'Straight line / سیدھی لکیر',
        c: 'Triangle / مثلث',
        d: 'Rectangle / مستطیل',
        ans: 'b'
    },
    {
        qusion: 'The graph of y = 2x is a: / y = 2x کا گراف کیا ہے؟',
        a: 'Straight line / سیدھی لکیر',
        b: 'Circle / دائرہ',
        c: 'Parabola / قطع مکافی',
        d: 'Curve only / صرف خم دار لکیر',
        ans: 'a'
    },
    {
        qusion: 'If y = x + 2 and x = 3, then y = ? / اگر y = x + 2 اور x = 3 ہو تو y کیا ہوگا؟',
        a: '3',
        b: '4',
        c: '5',
        d: '6',
        ans: 'c'
    },
    {
        qusion: 'If y = 2x, what is the value of y when x = 4? / اگر y = 2x ہو تو x = 4 پر y کی قیمت کیا ہوگی؟',
        a: '4',
        b: '6',
        c: '8',
        d: '10',
        ans: 'c'
    },
    {
        qusion: 'A graph is used to show the relationship between: / گراف کس کے درمیان تعلق ظاہر کرنے کے لیے استعمال ہوتا ہے؟',
        a: 'Variables / متغیرات',
        b: 'Letters only / صرف حروف',
        c: 'Words only / صرف الفاظ',
        d: 'Numbers without relation / بغیر تعلق کے اعداد',
        ans: 'a'
    },
    {
        qusion: 'The graph of y = 0 is the: / y = 0 کا گراف کون سا ہے؟',
        a: 'X-axis / محور ایکس',
        b: 'Y-axis / محور واے',
        c: 'A circle / دائرہ',
        d: 'A vertical line / عمودی لکیر',
        ans: 'a'
    },
    {
        qusion: 'A point on the y-axis has x-coordinate equal to: / y محور پر موجود نقطے کا x محدد کیا ہوتا ہے؟',
        a: '1',
        b: '0',
        c: '−1',
        d: 'Any number / کوئی بھی عدد',
        ans: 'b'
    },
    {
        qusion: 'A point on the x-axis has y-coordinate equal to: / x محور پر موجود نقطے کا y محدد کیا ہوتا ہے؟',
        a: '0',
        b: '1',
        c: '−1',
        d: 'Any number / کوئی بھی عدد',
        ans: 'a'
    }
];

const chapter11Questions = [
    {
        qusion: 'The plural of locus is: / Locus کی جمع کیا ہے؟',
        a: 'Loci / مقامات',
        b: 'Locuses',
        c: 'Locations',
        d: 'Lines',
        ans: 'a'
    },
    {
        qusion: 'A locus is a set of points satisfying a given: / مقامِ نقاط ایسے نقاط کا مجموعہ ہے جو کس شرط کو پورا کرتے ہیں؟',
        a: 'Condition / شرط',
        b: 'Equation only / صرف مساوات',
        c: 'Angle only / صرف زاویہ',
        d: 'Number / عدد',
        ans: 'a'
    },
    {
        qusion: 'The locus of points at a fixed distance from a fixed point is a: / ایک مقررہ نقطے سے مقررہ فاصلے پر موجود نقاط کا مقام کیا بناتا ہے؟',
        a: 'Straight line / سیدھی لکیر',
        b: 'Circle / دائرہ',
        c: 'Triangle / مثلث',
        d: 'Rectangle / مستطیل',
        ans: 'b'
    },
    {
        qusion: 'The fixed point at the centre of a circle is called: / دائرے کے مرکز میں موجود مقررہ نقطے کو کیا کہتے ہیں؟',
        a: 'Radius / نصف قطر',
        b: 'Chord / وتر',
        c: 'Centre / مرکز',
        d: 'Tangent / مماس',
        ans: 'c'
    },
    {
        qusion: 'The locus of points equidistant from two fixed points is the: / دو مقررہ نقاط سے برابر فاصلے پر موجود نقاط کا مقام کیا ہے؟',
        a: 'Angle bisector / منصف زاویہ',
        b: 'Perpendicular bisector of the line segment / قطعہ خط کا عمودی منصف',
        c: 'Circle / دائرہ',
        d: 'Parallel line / متوازی لکیر',
        ans: 'b'
    },
    {
        qusion: 'A perpendicular bisector divides a line segment into: / عمودی منصف ایک قطعہ خط کو کتنے برابر حصوں میں تقسیم کرتا ہے؟',
        a: 'Two equal parts / دو برابر حصوں میں',
        b: 'Three equal parts / تین برابر حصوں میں',
        c: 'Four equal parts / چار برابر حصوں میں',
        d: 'Unequal parts / غیر برابر حصوں میں',
        ans: 'a'
    },
    {
        qusion: 'A perpendicular bisector makes an angle of ____ with a line segment. / عمودی منصف قطعہ خط کے ساتھ کتنے درجے کا زاویہ بناتا ہے؟',
        a: '45°',
        b: '60°',
        c: '90°',
        d: '180°',
        ans: 'c'
    },
    {
        qusion: 'The locus of points equidistant from the two arms of an angle is its: / زاویے کے دونوں بازوؤں سے برابر فاصلے پر موجود نقاط کا مقام کیا ہے؟',
        a: 'Median / میڈین',
        b: 'Angle bisector / منصف زاویہ',
        c: 'Perpendicular line / عمودی لکیر',
        d: 'Tangent / مماس',
        ans: 'b'
    },
    {
        qusion: 'An angle bisector divides an angle into: / منصف زاویہ ایک زاویے کو کتنے برابر زاویوں میں تقسیم کرتا ہے؟',
        a: 'Two equal angles / دو برابر زاویوں میں',
        b: 'Three equal angles / تین برابر زاویوں میں',
        c: 'Four equal angles / چار برابر زاویوں میں',
        d: 'Two unequal angles / دو غیر برابر زاویوں میں',
        ans: 'a'
    },
    {
        qusion: 'Which instrument is used to draw a circle? / دائرہ بنانے کے لیے کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Ruler / پیمانہ',
        b: 'Compass / پرکار',
        c: 'Protractor / زاویہ پیما',
        d: 'Set square / گونیہ',
        ans: 'b'
    },
    {
        qusion: 'Which instrument is used to measure an angle? / زاویہ ناپنے کے لیے کون سا آلہ استعمال ہوتا ہے؟',
        a: 'Compass / پرکار',
        b: 'Ruler / پیمانہ',
        c: 'Protractor / زاویہ پیما',
        d: 'Divider / تقسیم کنندہ',
        ans: 'c'
    },
    {
        qusion: 'A line segment joining two points on a circle is called: / دائرے کے دو نقاط کو ملانے والے قطعہ خط کو کیا کہتے ہیں؟',
        a: 'Radius / نصف قطر',
        b: 'Chord / وتر',
        c: 'Diameter only / صرف قطر',
        d: 'Tangent / مماس',
        ans: 'b'
    },
    {
        qusion: 'The longest chord of a circle is its: / دائرے کا سب سے بڑا وتر کیا کہلاتا ہے؟',
        a: 'Radius / نصف قطر',
        b: 'Diameter / قطر',
        c: 'Arc / قوس',
        d: 'Tangent / مماس',
        ans: 'b'
    },
    {
        qusion: 'A tangent touches a circle at: / مماس دائرے کو کتنے نقطے پر چھوتا ہے؟',
        a: 'One point / ایک نقطے پر',
        b: 'Two points / دو نقطوں پر',
        c: 'Three points / تین نقطوں پر',
        d: 'No point / کسی نقطے پر نہیں',
        ans: 'a'
    },
    {
        qusion: 'The radius drawn to the point of contact of a tangent is: / مماس کے نقطہ تماس پر کھینچا گیا نصف قطر مماس کے ساتھ کیا بناتا ہے؟',
        a: 'Parallel / متوازی',
        b: 'Perpendicular / عمود',
        c: 'Equal / برابر',
        d: 'Acute angle / حادہ زاویہ',
        ans: 'b'
    },
    {
        qusion: 'Geometrical constructions are usually made using: / جیومیٹری کی تعمیرات عام طور پر کن آلات سے کی جاتی ہیں؟',
        a: 'Compass and ruler / پرکار اور پیمانہ',
        b: 'Calculator only / صرف کیلکولیٹر',
        c: 'Protractor only / صرف زاویہ پیما',
        d: 'Pen only / صرف قلم',
        ans: 'a'
    }
];

const chapter12Questions = [
    {
        qusion: 'Information handling involves collecting, organizing and analyzing: / معلوماتی معاملات میں کس چیز کو جمع، منظم اور تجزیہ کیا جاتا ہے؟',
        a: 'Data / مواد',
        b: 'Angles / زاویے',
        c: 'Lines / لکیریں',
        d: 'Shapes / اشکال',
        ans: 'a'
    },
    {
        qusion: 'Data that can take only specific separate values is called: / ایسا مواد جو صرف مخصوص الگ الگ قیمتیں لے سکتا ہے کیا کہلاتا ہے؟',
        a: 'Continuous data / مسلسل مواد',
        b: 'Discrete data / غیر مسلسل مواد',
        c: 'Grouped data / گروہی مواد',
        d: 'Random data / اتفاقی مواد',
        ans: 'b'
    },
    {
        qusion: 'Data that can take any value within an interval is called: / ایسا مواد جو ایک وقفے میں کوئی بھی قیمت لے سکتا ہے کیا کہلاتا ہے؟',
        a: 'Discrete data / غیر مسلسل مواد',
        b: 'Continuous data / مسلسل مواد',
        c: 'Ungrouped data / غیر گروہی مواد',
        d: 'Qualitative data / وصفی مواد',
        ans: 'b'
    },
    {
        qusion: 'Data arranged in its original list without grouping is called: / ایسا مواد جو گروہ بندی کے بغیر اپنی اصل فہرست میں ہو کیا کہلاتا ہے؟',
        a: 'Grouped data / گروہی مواد',
        b: 'Ungrouped data / غیر گروہی مواد',
        c: 'Continuous data / مسلسل مواد',
        d: 'Frequency data / تعددی مواد',
        ans: 'b'
    },
    {
        qusion: 'Data arranged into classes or groups is called: / ایسا مواد جسے جماعتوں یا گروہوں میں ترتیب دیا جائے کیا کہلاتا ہے؟',
        a: 'Ungrouped data / غیر گروہی مواد',
        b: 'Grouped data / گروہی مواد',
        c: 'Raw data / خام مواد',
        d: 'Discrete data / غیر مسلسل مواد',
        ans: 'b'
    },
    {
        qusion: 'The number of times a value occurs is called: / کسی قیمت کے ظاہر ہونے کی تعداد کو کیا کہتے ہیں؟',
        a: 'Mean / اوسط',
        b: 'Median / وسطانیہ',
        c: 'Frequency / تعدد',
        d: 'Range / پھیلاؤ',
        ans: 'c'
    },
    {
        qusion: 'A table showing values and their frequencies is called: / قیمتوں اور ان کے تعدد کو ظاہر کرنے والی جدول کیا کہلاتی ہے؟',
        a: 'Frequency distribution table / تعددی تقسیم کی جدول',
        b: 'Multiplication table / ضرب کی جدول',
        c: 'Addition table / جمع کی جدول',
        d: 'Value table / قیمتوں کی جدول',
        ans: 'a'
    },
    {
        qusion: 'The mean of a data set is calculated by: / مواد کا حسابی اوسط کیسے معلوم کیا جاتا ہے؟',
        a: 'Adding all values and dividing by their number / تمام قیمتوں کو جمع کرکے ان کی تعداد سے تقسیم کرنا',
        b: 'Multiplying all values / تمام قیمتوں کو ضرب دینا',
        c: 'Subtracting the smallest value / سب سے چھوٹی قیمت کو منفی کرنا',
        d: 'Choosing the largest value / سب سے بڑی قیمت منتخب کرنا',
        ans: 'a'
    },
    {
        qusion: 'The mean of 2, 4 and 6 is: / 2، 4 اور 6 کا اوسط کیا ہے؟',
        a: '2',
        b: '3',
        c: '4',
        d: '6',
        ans: 'c'
    },
    {
        qusion: 'The middle value of an ordered data set is called: / ترتیب دیے گئے مواد کی درمیانی قیمت کو کیا کہتے ہیں؟',
        a: 'Mean / اوسط',
        b: 'Median / وسطانیہ',
        c: 'Mode / منوال',
        d: 'Range / پھیلاؤ',
        ans: 'b'
    },
    {
        qusion: 'The value that occurs most frequently is called: / جو قیمت سب سے زیادہ مرتبہ آئے اسے کیا کہتے ہیں؟',
        a: 'Mean / اوسط',
        b: 'Median / وسطانیہ',
        c: 'Mode / منوال',
        d: 'Range / پھیلاؤ',
        ans: 'c'
    },
    {
        qusion: 'The range of data is the difference between: / مواد کا پھیلاؤ کن قیمتوں کا فرق ہوتا ہے؟',
        a: 'Mean and median / اوسط اور وسطانیہ',
        b: 'Largest and smallest values / سب سے بڑی اور سب سے چھوٹی قیمت',
        c: 'Two middle values / دو درمیانی قیمتیں',
        d: 'Frequencies only / صرف تعدد',
        ans: 'b'
    },
    {
        qusion: 'The range of 3, 5, 8 and 10 is: / 3، 5، 8 اور 10 کا پھیلاؤ کیا ہے؟',
        a: '5',
        b: '6',
        c: '7',
        d: '8',
        ans: 'c'
    },
    {
        qusion: 'A class interval is used in: / جماعتی وقفہ کس میں استعمال ہوتا ہے؟',
        a: 'Grouped data / گروہی مواد',
        b: 'Only individual numbers / صرف انفرادی اعداد',
        c: 'Geometry / جیومیٹری',
        d: 'Trigonometry / مثلثیات',
        ans: 'a'
    },
    {
        qusion: 'Tally marks are used to record: / گنتی کے نشانات کس چیز کو درج کرنے کے لیے استعمال ہوتے ہیں؟',
        a: 'Angles / زاویے',
        b: 'Frequency / تعدد',
        c: 'Length / لمبائی',
        d: 'Area / رقبہ',
        ans: 'b'
    },
    {
        qusion: 'Which measure represents the central value of data? / کون سا پیمانہ مواد کی مرکزی قیمت ظاہر کرتا ہے؟',
        a: 'Mean / اوسط',
        b: 'Median / وسطانیہ',
        c: 'Mode / منوال',
        d: 'All of these / یہ تمام',
        ans: 'd'
    }
];

const chapter13Questions = [
    {
        qusion: 'Probability is the measure of the likelihood of an: / احتمال کس چیز کے ہونے کے امکان کی پیمائش ہے؟',
        a: 'Event / واقعہ',
        b: 'Equation / مساوات',
        c: 'Angle / زاویہ',
        d: 'Line / لکیر',
        ans: 'a'
    },
    {
        qusion: 'The probability of an event is calculated by: / کسی واقعے کا احتمال کیسے معلوم کیا جاتا ہے؟',
        a: 'Favourable outcomes / Total outcomes / موافق نتائج ÷ کل نتائج',
        b: 'Total outcomes / Favourable outcomes / کل نتائج ÷ موافق نتائج',
        c: 'Favourable outcomes × Total outcomes / موافق نتائج × کل نتائج',
        d: 'Total outcomes + Favourable outcomes / کل نتائج + موافق نتائج',
        ans: 'a'
    },
    {
        qusion: 'The probability of an impossible event is: / ناممکن واقعے کا احتمال کیا ہوتا ہے؟',
        a: '0',
        b: '1',
        c: '1/2',
        d: '2',
        ans: 'a'
    },
    {
        qusion: 'The probability of a certain event is: / یقینی واقعے کا احتمال کیا ہوتا ہے؟',
        a: '0',
        b: '1',
        c: '1/2',
        d: '−1',
        ans: 'b'
    },
    {
        qusion: 'The probability of an event always lies between: / کسی واقعے کا احتمال ہمیشہ کن دو قیمتوں کے درمیان ہوتا ہے؟',
        a: '−1 and 1',
        b: '0 and 1',
        c: '1 and 2',
        d: '−2 and 2',
        ans: 'b'
    },
    {
        qusion: 'A single performance of an experiment is called: / تجربے کو ایک مرتبہ انجام دینے کو کیا کہتے ہیں؟',
        a: 'Trial / آزمائش',
        b: 'Event / واقعہ',
        c: 'Sample space / نمونہ فضا',
        d: 'Outcome set / نتائج کا مجموعہ',
        ans: 'a'
    },
    {
        qusion: 'The result of an experiment is called: / کسی تجربے کے نتیجے کو کیا کہتے ہیں؟',
        a: 'Trial / آزمائش',
        b: 'Outcome / نتیجہ',
        c: 'Probability / احتمال',
        d: 'Frequency / تعدد',
        ans: 'b'
    },
    {
        qusion: 'The set of all possible outcomes is called: / تمام ممکنہ نتائج کے مجموعے کو کیا کہتے ہیں؟',
        a: 'Event / واقعہ',
        b: 'Sample space / نمونہ فضا',
        c: 'Trial / آزمائش',
        d: 'Probability / احتمال',
        ans: 'b'
    },
    {
        qusion: 'When a fair coin is tossed, the possible outcomes are: / ایک منصفانہ سکہ اچھالنے پر ممکنہ نتائج کیا ہیں؟',
        a: 'Head and Tail / چت اور پٹ',
        b: '1 and 2',
        c: 'Only Head / صرف چت',
        d: 'Only Tail / صرف پٹ',
        ans: 'a'
    },
    {
        qusion: 'The probability of getting a head when tossing a fair coin is: / منصفانہ سکہ اچھالنے پر چت آنے کا احتمال کیا ہے؟',
        a: '0',
        b: '1',
        c: '1/2',
        d: '2',
        ans: 'c'
    },
    {
        qusion: 'A standard die has how many possible outcomes? / ایک عام پاسے کے کتنے ممکنہ نتائج ہوتے ہیں؟',
        a: '4',
        b: '5',
        c: '6',
        d: '8',
        ans: 'c'
    },
    {
        qusion: 'The probability of getting 4 when a fair die is rolled is: / منصفانہ پاسہ پھینکنے پر 4 آنے کا احتمال کیا ہے؟',
        a: '1/2',
        b: '1/3',
        c: '1/6',
        d: '1',
        ans: 'c'
    },
    {
        qusion: 'The probability of getting an even number on a fair die is: / منصفانہ پاسے پر جفت عدد آنے کا احتمال کیا ہے؟',
        a: '1/6',
        b: '1/3',
        c: '1/2',
        d: '1',
        ans: 'c'
    },
    {
        qusion: 'When a die is rolled, the probability of getting 7 is: / پاسہ پھینکنے پر 7 آنے کا احتمال کیا ہے؟',
        a: '0',
        b: '1/6',
        c: '1/2',
        d: '1',
        ans: 'a'
    },
    {
        qusion: 'If all outcomes are equally likely, the experiment is called: / اگر تمام نتائج کے امکانات برابر ہوں تو تجربہ کیا کہلاتا ہے؟',
        a: 'Fair experiment / منصفانہ تجربہ',
        b: 'Impossible experiment / ناممکن تجربہ',
        c: 'Certain event / یقینی واقعہ',
        d: 'Dependent event / منحصر واقعہ',
        ans: 'a'
    },
    {
        qusion: 'If P(A) = 0.7, then the probability of not A is: / اگر P(A) = 0.7 ہو تو A نہ ہونے کا احتمال کیا ہوگا؟',
        a: '0.7',
        b: '0.3',
        c: '1.7',
        d: '1',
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
                subject: "Math",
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
            <a class="btn" href="math chapters.html">Choose a chapter</a>
        </div>`;
} else {
    loadQuiz();
}