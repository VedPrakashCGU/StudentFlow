export const aptitudeQuestions = [
  {
    id: "apt_3_1",
    text: "The marked price of wallet was 40% less than the suggested retail price. Imran purchased the wallet for half the marked price. What percent less than the suggested retail price did Imran pay?",
    options: ["50", "70", "40", "20"],
    correctAnswer: 1,
    score: 2,
    explanation: "Let Suggested Retail Price = Rs. 100.\nMarked Price = 100 - 40% of 100 = Rs. 60.\nImran purchased it for half of Marked Price = 60 / 2 = Rs. 30.\nAmount paid (30) is 70% less than Suggested Retail Price (100)."
  },
  {
    id: "apt_3_2",
    text: "Find the length of the train given that it can pass two bridges of length 800 m and 400 m in 100 seconds and 60 seconds respectively.",
    options: ["200 m", "220 m", "160 m", "80 m"],
    correctAnswer: 0,
    score: 2,
    explanation: "Let train length be L and speed be S.\nL + 800 = 100S\nL + 400 = 60S\nSubtracting equations: 400 = 40S => S = 10 m/s.\nL + 400 = 60(10) => L = 200 m."
  },
  {
    id: "apt_3_3",
    text: "Length of a rectangle is decreased by 10% and the breadth is increased by 20%. Find the change in area.",
    options: ["8 % increase", "8 % decrease", "10 % decrease", "10 % increase"],
    correctAnswer: 0,
    score: 2,
    explanation: "Let original length = 10 and original breadth = 10. Original Area = 10 * 10 = 100.\nNew length = 9, New breadth = 12.\nNew Area = 9 * 12 = 108.\nChange in Area = (108 - 100)/100 * 100 = 8% increase."
  },
  {
    id: "apt_3_4",
    text: "Out of 7 numbers the average of first 4 number is 4 and the average of the last 4 number is also 4. Given that the average of 7 numbers is 3. Find the 4th number.",
    options: ["13", "11", "4", "9"],
    correctAnswer: 1,
    score: 2,
    explanation: "Sum of all 7 numbers = 7 * 3 = 21.\nSum of first 4 numbers = 4 * 4 = 16.\nSum of last 4 numbers = 4 * 4 = 16.\n4th number = (Sum of first 4 + Sum of last 4) - Sum of all 7 = (16 + 16) - 21 = 11."
  },
  {
    id: "apt_3_5",
    text: "Find the number of ways in which the word DETAIL can be arranges such that the vowel occurs together.",
    options: ["216", "241", "144", "150"],
    correctAnswer: 2,
    score: 2,
    explanation: "Word DETAIL has 6 letters: Vowels are E, A, I (3 vowels), Consonants are D, T, L (3 consonants).\nTreating 3 vowels as a single block, we have 3 consonants + 1 block = 4 blocks.\nThese 4 blocks can be arranged in 4! = 24 ways.\nWithin the vowel block, the 3 vowels can be arranged in 3! = 6 ways.\nTotal arrangements = 24 * 6 = 144."
  },
  {
    id: "apt_3_6",
    text: "The difference between the simple and compound interest on a certain sum of money at 5% rate of interest per annum for 2 years is Rs. 15. Then the sum is :",
    options: ["5500", "6000", "6500", "7000"],
    correctAnswer: 1,
    score: 2,
    explanation: "Difference = P * (R/100)^2\n15 = P * (5/100)^2\n15 = P / 400\nP = Rs. 6000."
  },
  {
    id: "apt_3_7",
    text: "Amit works twice as fast as his friend Kajal. If they are working together they can finish the work in 12 days. Find how long will it take Amit alone to complete the work?",
    options: ["36 days", "20 days", "18 days", "24 days"],
    correctAnswer: 2,
    score: 2,
    explanation: "Amit's rate = 2x, Kajal's rate = x. Combined rate = 3x.\nCombined time = 1 / 3x = 12 days => x = 1/36.\nAmit alone time = 1 / 2x = 18 days."
  },
  {
    id: "apt_3_8",
    text: "Given the ratio of radius of a cylinder to that of a cone is 1:2. Both have the same height. Find the ratio of their volume.",
    options: ["1:2", "2:3", "1:4", "3:4"],
    correctAnswer: 3,
    score: 2,
    explanation: "Volume of cylinder = pi * r1^2 * h. Volume of cone = 1/3 * pi * r2^2 * h.\nGiven r1/r2 = 1/2 => r2 = 2r1.\nRatio = (pi * r1^2 * h) / (1/3 * pi * 4r1^2 * h) = 1 / (4/3) = 3:4."
  },
  {
    id: "apt_3_9",
    text: "The following table shows the distribution of marks obtained by 50 students in a test. Find the arithmetic mean of the marks using the given intervals.\nMarks: 0-10 (f=5), 10-20 (f=8), 20-30 (f=12), 30-40 (f=10), 40-50 (f=7), 50-60 (f=8)",
    options: ["25", "31", "30", "32"],
    correctAnswer: 1,
    score: 2,
    explanation: "Arithmetic Mean = Sum(Frequency × Midpoint) / Total Frequency.\nMidpoints: 5, 15, 25, 35, 45, 55.\nSum = (5*5)+(8*15)+(12*25)+(10*35)+(7*45)+(8*55) = 1550.\nArithmetic Mean = 1550 / 50 = 31."
  },
  {
    id: "apt_3_10",
    text: "The following frequency distribution represents the ages (in years) of a group of people. Find the median age.\nAge 10-20 (f=5), 20-30 (f=8), 30-40 (f=12), 40-50 (f=6), 50-60 (f=4)",
    options: ["30", "33.75", "28", "35.5"],
    correctAnswer: 1,
    score: 2,
    explanation: "Total Frequency N = 35. Median point N/2 = 17.5.\nCumulative frequencies: 5, 13, 25, 31, 35. Median class is 30-40.\nMedian = L + ((N/2 - CF_prev) / f) * h = 30 + ((17.5 - 13) / 12) * 10 = 33.75."
  },
  {
    id: "apt_3_11",
    text: "If each value in a dataset is increased by 5, what happens to the standard deviation?",
    options: ["Remains the same", "Becomes zero", "Decreases by 5", "Increases by 5"],
    correctAnswer: 0,
    score: 2,
    explanation: "Standard deviation measures data dispersion relative to the mean. Increasing every data point by a constant value does not alter their mutual differences, so standard deviation remains the same."
  },
  {
    id: "apt_3_12",
    text: "What is the probability of drawing a King or a Heart from a standard deck of 52 cards?",
    options: ["4/13", "17/52", "14/52", "1/13"],
    correctAnswer: 0,
    score: 2,
    explanation: "P(King or Heart) = P(King) + P(Heart) - P(King of Hearts) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13."
  },
  {
    id: "apt_3_13",
    text: "Simplify the following expression:\nb - [b - (a + b) - {b - (b - a + b)} + 2a]",
    options: ["b", "-b", "b - a", "0"],
    correctAnswer: 3,
    score: 2,
    explanation: "Simplifying nested parentheses:\n1. {b - (b - a + b)} = {b - (2b - a)} = a - b.\n2. b - (a + b) = -a.\n3. Inside brackets: [-a - (a - b) + 2a] = [-2a + b + 2a] = b.\n4. Final: b - [b] = 0."
  },
  {
    id: "apt_3_14",
    text: "The successive increase in the price of a good is 10% and 20%. If the increased price is Rs 33. Find the original price of the good.",
    options: ["27", "32", "25", "30"],
    correctAnswer: 2,
    score: 2,
    explanation: "Let original price be P.\nIncreased price = P * 1.1 * 1.2 = 1.32P = 33.\nP = 33 / 1.32 = Rs. 25."
  },
  {
    id: "apt_3_15",
    text: "The given number 2068965 is not completely divisible by which of the following numbers?",
    options: ["9", "15", "23", "25"],
    correctAnswer: 3,
    score: 2,
    explanation: "A number is divisible by 25 only if its last two digits are 00, 25, 50, or 75. 2068965 ends in 65, so it is not divisible by 25. Checking others: sum of digits = 36 (divisible by 9 and 3); ends in 5, so divisible by 15; 2068965 / 23 = 89955 (fully divisible)."
  },
  {
    id: "apt_3_16",
    text: "If a is 60% of b, what percent of a is b?",
    options: ["166.67", "200", "75", "66.67"],
    correctAnswer: 0,
    score: 2,
    explanation: "a = 0.6b => b = a / 0.6 = (10/6)a = 1.6667a = 166.67% of a."
  },
  {
    id: "apt_3_17",
    text: "Which of the following options represents the correct sequence in descending order?",
    options: [
      "7/8, 15/16, 31/32, 23/24",
      "7/8, 31/32, 15/16, 23/24",
      "31/32, 23/24, 15/16, 7/8",
      "7/8, 15/16, 23/24, 31/32"
    ],
    correctAnswer: 2,
    score: 2,
    explanation: "Converting to decimals:\n31/32 = 0.96875\n23/24 = 0.95833\n15/16 = 0.9375\n7/8 = 0.875\nThus, 31/32 > 23/24 > 15/16 > 7/8."
  },
  {
    id: "apt_3_18",
    text: "Solve by approximation: sqrt(7321) * 35.999",
    options: ["3410", "2930", "3204", "3060"],
    correctAnswer: 3,
    score: 2,
    explanation: "sqrt(7321) is approx sqrt(7396) = 86 (or approx 85.5).\n35.999 is approx 36.\n85.5 * 36 = 3078. The closest option is 3060."
  },
  {
    id: "apt_3_19",
    text: "Ravi got six alarm clocks which he set to alarm at intervals of 8, 12, 6, 2, 12, and 10 seconds respectively. Now Ravi wonders how many times they alarm together in 30 minutes.",
    options: ["16", "8", "20", "10"],
    correctAnswer: 0,
    score: 2,
    explanation: "LCM(8, 12, 6, 2, 12, 10) = 120 seconds = 2 minutes.\nNumber of overlaps in 30 minutes = 30 / 2 = 15.\nIncluding the starting alarm at t=0, they alarm together 15 + 1 = 16 times."
  },
  {
    id: "apt_3_20",
    text: "Consider the population of 5 villages (A: 13%, B: 25%, C: 25%, D: 22%, E: 15%) in 2019. If the population of illiterates in village C is 11,250 and village C has 45% illiterates, what is the population of village A?",
    options: ["15000", "22000", "13000", "25000"],
    correctAnswer: 2,
    score: 2,
    explanation: "Let total population = P. Village C population = 0.25P.\nIlliterates in C = 45% of 0.25P = 0.1125P = 11,250 => P = 100,000.\nVillage A population = 13% of 100,000 = 13,000."
  }
];


export const verbalQuestions = [
  {
    id: "verb_3_1",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\nPrabal and Ishan came in the bus to ………. the computer set.",
    options: ["mend", "alter", "burned", "clear"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Mend' means to repair or fix something that is broken or damaged, which fits the context of fixing a computer set."
  },
  {
    id: "verb_3_2",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\nThe trolley was ………. difficult for her to lift.",
    options: ["much", "too", "to", "very"],
    correctAnswer: 1,
    score: 1,
    explanation: "The adverb 'too' is used before adjectives to mean 'more than is good, necessary, or possible' and is commonly paired with 'to + verb' (too difficult to lift)."
  },
  {
    id: "verb_3_3",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\nAll these general knowledge books are very useful ………. to our school library.",
    options: ["for students", "discovery", "invention", "addition"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Addition' means something added to something else to improve or expand it, which fits perfectly when adding books to a library."
  },
  {
    id: "verb_3_4",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\nSavita and Deepak fell ………… bike.",
    options: ["in", "from", "off", "on"],
    correctAnswer: 2,
    score: 1,
    explanation: "The correct preposition/adverb combination here is 'fell off', which means falling down from something one is riding."
  },
  {
    id: "verb_3_5",
    text: "Which part of the given sentence has an error?\n\nMy daughter must (a)/ remind me to collect (b)/ his school dress from the tailor shop. (c)/ No error (d)",
    options: ["C", "D", "B", "A"],
    correctAnswer: 0,
    score: 1,
    explanation: "The error is in part (c). The possessive pronoun 'his' refers to 'daughter', so it should be replaced with 'her'."
  },
  {
    id: "verb_3_6",
    text: "Which part of the given sentence has an error?\n\nManish can get (a)/ all the information he want (b)/ in this science textbook. (c)/ No error (d)",
    options: ["C", "D", "B", "A"],
    correctAnswer: 2,
    score: 1,
    explanation: "The error is in part (b). Since 'he' is a singular subject, the verb must be 'wants' (subject-verb agreement), not 'want'."
  },
  {
    id: "verb_3_7",
    text: "Which part of the given sentence has an error?\n\nWill you please buy (a)/ some notebooks for prince (b)/ if you go to the Stationery shop. (c)/ No error (d)",
    options: ["C", "D", "B", "A"],
    correctAnswer: 2,
    score: 1,
    explanation: "The error is in part (b). The proper noun 'Prince' should be capitalized."
  },
  {
    id: "verb_3_8",
    text: "Which part of the given sentence has an error?\n\nMrs Manali Rajput (a)/ is not visiting her sister’s home (b)/ for the last two years. (c)/ No error (d)",
    options: ["C", "D", "B", "A"],
    correctAnswer: 2,
    score: 1,
    explanation: "The error is in part (b). Present continuous tense 'is not visiting' is incorrect here. Since the sentence specifies a duration ('for the last two years'), it should use present perfect tense ('has not visited')."
  },
  {
    id: "verb_3_9",
    text: "Write synonym of DEFRAY?",
    options: ["Repair", "Progress", "Ruin", "Spend"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Defray' means to provide money to pay for a cost or expense; to spend or pay."
  },
  {
    id: "verb_3_10",
    text: "Write synonym of ECCENTRIC?",
    options: ["Keen", "Serious", "Shine", "Strange"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Eccentric' means unconventional and slightly strange; odd or unusual."
  },
  {
    id: "verb_3_11",
    text: "Write synonym of CREDULOUS?",
    options: ["Gullible", "Skeptical", "Shrewd", "Wise"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Credulous' means having or showing too great a readiness to believe things; gullible."
  },
  {
    id: "verb_3_12",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\nCall a spade a spade",
    options: ["talking frankly", "to create hindrance", "playing smartly", "to make no effort"],
    correctAnswer: 0,
    score: 1,
    explanation: "To 'call a spade a spade' means to speak frankly, directly, and truthfully about something, even if it is unpleasant."
  },
  {
    id: "verb_3_13",
    text: "Write synonym of CROOK?",
    options: ["Risky", "Shadow", "Bend", "Slice"],
    correctAnswer: 2,
    score: 1,
    explanation: "As a verb, 'crook' means to bend, hook, or curve something."
  },
  {
    id: "verb_3_14",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\nRound the bend",
    options: ["Being Dumb", "Being Lazy", "Being Smart", "Being Crazy"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Round the bend' is an informal idiom meaning crazy, insane, or mentally unstable."
  },
  {
    id: "verb_3_15",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\nForty winks",
    options: ["Playing with children", "Disastrous Moment", "Drunken Person", "A short nap"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Forty winks' is an informal idiom referring to a short sleep or nap, especially during the day."
  },
  {
    id: "verb_3_16",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\nAgainst the clock",
    options: ["Argue", "Ease", "Rush", "Angry"],
    correctAnswer: 2,
    score: 1,
    explanation: "Doing something 'against the clock' means working extremely fast in order to finish before a specific time limit or deadline; to rush."
  },
  {
    id: "verb_3_17",
    text: "Choose the synonym for the word 'Ubiquitous.'",
    options: ["Rare", "Pervasive", "Abundant", "Scarce"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Ubiquitous' means present, appearing, or found everywhere. 'Pervasive' is the closest synonym."
  },
  {
    id: "verb_3_18",
    text: "Write antonym of GLUT?",
    options: ["Hard", "Soft", "Dull", "Starve"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Glut' means an excessively abundant supply of something (to overfeed or saturate). The antonym is to 'Starve' (scarcity)."
  },
  {
    id: "verb_3_19",
    text: "Write antonym of FRAGILE?",
    options: ["Casual", "Tough", "Astonishing", "Weak"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Fragile' means easily broken, shattered, or damaged. The antonym is 'Tough' or durable."
  },
  {
    id: "verb_3_20",
    text: "Write antonym of HIDEOUS?",
    options: ["Dull", "Encourage", "Attractive", "To Hide somewhere"],
    correctAnswer: 2,
    score: 1,
    explanation: "'Hideous' means extremely ugly or offensive. The antonym is 'Attractive'."
  },
  {
    id: "verb_3_21",
    text: "Write antonym of IMPAIR?",
    options: ["Dwarf", "Restore", "Incapable", "Curve"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Impair' means to weaken, damage, or worsen. The antonym is to 'Restore' or repair."
  },
  {
    id: "verb_3_22",
    text: "Write antonym of IMPULSIVE?",
    options: ["Deliberate", "Frequent", "Allowable", "Shocking"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Impulsive' means acting without forethought or planning. The antonym is 'Deliberate'."
  },
  {
    id: "verb_3_23",
    text: "Write synonym of CAPTIVATE?",
    options: ["Charm", "Pure", "Defamation", "Originate"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Captivate' means to attract and hold the interest and attention of; charm."
  },
  {
    id: "verb_3_24",
    text: "Write synonym of ADHERE?",
    options: ["Moderate", "Observe", "Aware", "Decrease"],
    correctAnswer: 1,
    score: 1,
    explanation: "To 'adhere' to something (like a rule or protocol) means to follow, obey, or observe it closely."
  },
  {
    id: "verb_3_25",
    text: "Write antonym of ENORMOUS?",
    options: ["Tough", "Diminutive", "Very Much", "Cease"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Enormous' means extremely large. 'Diminutive' means unusually or extremely small, making it the perfect antonym."
  }
]

export const codingQuestions = [
  {
    "id": "code_3_1",
    "text": "Nth Fibonacci Number",
    "score": 10,
    "description": "Write a program to calculate the N-th Fibonacci number. The sequence is defined as F(0) = 0, F(1) = 1, and F(N) = F(N-1) + F(N-2) for N > 1. Return/print the final value.",
    "inputFormat": "A single integer N.",
    "outputFormat": "The N-th Fibonacci number.",
    "example": "Input: N = 5\nOutput: 5\n\nInput: N = 10\nOutput: 55",
    "templates": {
      "python": "def solve(n):\n    # Write your Python code here\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n\n# Test call\nprint(solve(5))\n",
      "cpp": "#include <iostream>\nusing namespace std;\n\nint solve(int n) {\n    // Write your C++ code here\n    if (n <= 1) return n;\n    int a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}\n\nint main() {\n    cout << solve(5) << endl;\n    return 0;\n}\n",
      "java": "import java.util.*;\n\npublic class Solution {\n    public static int solve(int n) {\n        // Write your Java code here\n        if (n <= 1) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; i++) {\n            int temp = a + b;\n            a = b;\n            b = temp;\n        }\n        return b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solve(5));\n    }\n}\n"
    }
  },
  {
    "id": "code_3_2",
    "text": "Anagram Check",
    "score": 10,
    "description": "Given two strings s1 and s2, check if they are anagrams of each other. Two strings are anagrams if they contain the same characters in any order (e.g. 'listen' and 'silent'). Return true or false.",
    "inputFormat": "Two strings s1 and s2 on separate lines.",
    "outputFormat": "true or false.",
    "example": "Input: s1 = \"listen\", s2 = \"silent\"\nOutput: true\n\nInput: s1 = \"hello\", s2 = \"world\"\nOutput: false",
    "templates": {
      "python": "def solve(s1, s2):\n    # Write your Python code here\n    return sorted(s1) == sorted(s2)\n\n# Test call\nprint(solve(\"listen\", \"silent\"))\n",
      "cpp": "#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nbool solve(string s1, string s2) {\n    // Write your C++ code here\n    sort(s1.begin(), s1.end());\n    sort(s2.begin(), s2.end());\n    return s1 == s2;\n}\n\nint main() {\n    cout << (solve(\"listen\", \"silent\") ? \"true\" : \"false\") << endl;\n    return 0;\n}\n",
      "java": "import java.util.*;\n\npublic class Solution {\n    public static boolean solve(String s1, String s2) {\n        // Write your Java code here\n        char[] arr1 = s1.toCharArray();\n        char[] arr2 = s2.toCharArray();\n        Arrays.sort(arr1);\n        Arrays.sort(arr2);\n        return Arrays.equals(arr1, arr2);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solve(\"listen\", \"silent\") ? \"true\" : \"false\");\n    }\n}\n"
    }
  }
];
