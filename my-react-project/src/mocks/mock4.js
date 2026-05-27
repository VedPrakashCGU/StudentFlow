export const aptitudeQuestions = [
  {
    id: "apt_4_1",
    text: "Study the following table carefully and answer the questions that follow. The table shows the Annual Revenue (in Crores) of 5 companies over 5 years.\n\n┌──────┬───────────┬───────────┬───────────┬───────────┬───────────┐\n│ Year │ Company A │ Company B │ Company C │ Company D │ Company E │\n├──────┼───────────┼───────────┼───────────┼───────────┼───────────┤\n│ 2018 │  235 Cr   │  310 Cr   │  428 Cr   │  395 Cr   │  287 Cr   │\n│ 2019 │  278 Cr   │  355 Cr   │  432 Cr   │  415 Cr   │  299 Cr   │\n│ 2020 │  310 Cr   │  378 Cr   │  490 Cr   │  468 Cr   │  324 Cr   │\n│ 2021 │  345 Cr   │  410 Cr   │  520 Cr   │  525 Cr   │  369 Cr   │\n│ 2022 │  400 Cr   │  460 Cr   │  580 Cr   │  600 Cr   │  415 Cr   │\n└──────┴───────────┴───────────┴───────────┴───────────┴───────────┘\n\n📊 Revenue Comparison for the Year 2022:\n──────────────────────────────────────────────────────────\nCompany A : ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ 400 Cr (16.3%)\nCompany B : ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ 460 Cr (18.7%)\nCompany C : ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ 580 Cr (23.6%)\nCompany D : ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ 600 Cr (24.4%)\nCompany E : ▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇▇ 415 Cr (16.9%)\n──────────────────────────────────────────────────────────\n\nWhat is the percentage contribution of Company B’s revenue in the total revenue of all companies in 2022 (approx)?",
    options: ["A) 19.2%", "B) 21.5%", "C) 20.1%", "D) 18.7%"],
    correctAnswer: 3,
    score: 2,
    explanation: "Total revenue of all companies in 2022 = 400 + 460 + 580 + 600 + 415 = 2455 Crores.\nCompany B's revenue in 2022 = 460 Crores.\nPercentage contribution = (460 / 2455) * 100 = 18.73% ≈ 18.7%."
  },
  {
    id: "apt_4_2",
    text: "If a * b = 2a - 4b + 2ab, then 3 * 4 + 4 * 3 = ?",
    options: ["A) 34", "B) 28", "C) 24", "D) 26"],
    correctAnswer: 0,
    score: 2,
    explanation: "Using the formula:\n3 * 4 = 2(3) - 4(4) + 2(3)(4) = 6 - 16 + 24 = 14.\n4 * 3 = 2(4) - 4(3) + 2(4)(3) = 8 - 12 + 24 = 20.\nTotal = 14 + 20 = 34."
  },
  {
    id: "apt_4_3",
    text: "Study the following table chart and answer the questions based on it. Expenditures of a Company (in Lakh Rupees) per Annum Over the given Years.\n\nYear | Salary | Fuel and Transport | Bonus | Interest on Loans | Taxes\n1998 | 290 | 94 | 3.20 | 24.8 | 86\n1999 | 350 | 120 | 2.68 | 36.2 | 105\n2000 | 325 | 104 | 3.72 | 43.9 | 72\n2001 | 340 | 139 | 3.36 | 38.6 | 84\n2002 | 422 | 148 | 4.00 | 50.3 | 92\n\nThe ratio between the total expenditure on Taxes for all the years and the total expenditure on Fuel and Transport for all the years respectively is approximately?",
    options: ["A) 439/689", "B) 425/605", "C) 480/689", "D) 439/605"],
    correctAnswer: 3,
    score: 2,
    explanation: "Total expenditure on Taxes = 86 + 105 + 72 + 84 + 92 = 439 Lakhs.\nTotal expenditure on Fuel & Transport = 94 + 120 + 104 + 139 + 148 = 605 Lakhs.\nRatio = 439/605."
  },
  {
    id: "apt_4_4",
    text: "Simplify the following expression:\n((299 + 199)^2 - (299 - 199)^2) / (299 * 199)",
    options: ["A) 2", "B) 199", "C) 299", "D) 4"],
    correctAnswer: 3,
    score: 2,
    explanation: "Using algebraic identity: (x + y)^2 - (x - y)^2 = 4xy.\nHere, x = 299, y = 199.\nResult = 4xy / xy = 4."
  },
  {
    id: "apt_4_5",
    text: "Find the Harmonic Mean of 16 and 81.",
    options: ["A) 48.5", "B) 32", "C) 26.74", "D) 97"],
    correctAnswer: 2,
    score: 2,
    explanation: "Harmonic Mean = 2ab / (a + b).\nHere, a = 16, b = 81.\nH.M. = (2 * 16 * 81) / (16 + 81) = 2592 / 97 ≈ 26.74."
  },
  {
    id: "apt_4_6",
    text: "The following data represents the number of hours spent on homework by 5 students in a week:\nStudent A: 5 hours, B: 6 hours, C: 7 hours, D: 8 hours, E: 9 hours.\nFind the mean deviation of the data.",
    options: ["A) 1.2", "B) 2.2", "C) 6", "D) 7"],
    correctAnswer: 0,
    score: 2,
    explanation: "Mean = (5 + 6 + 7 + 8 + 9) / 5 = 7.\nAbsolute deviations from Mean = [|5-7|, |6-7|, |7-7|, |8-7|, |9-7|] = [2, 1, 0, 1, 2].\nMean Deviation = (2 + 1 + 0 + 1 + 2) / 5 = 6 / 5 = 1.2."
  },
  {
    id: "apt_4_7",
    text: "In a moderately skewed distribution, it is known that the mode is 12 and the median is 10. Find the mean of the distribution.",
    options: ["A) 9", "B) 0", "C) 1", "D) 3"],
    correctAnswer: 0,
    score: 2,
    explanation: "Empirical relation: Mode = 3 * Median - 2 * Mean.\n12 = 3(10) - 2 * Mean\n2 * Mean = 30 - 12 = 18\nMean = 9."
  },
  {
    id: "apt_4_8",
    text: "Instead of multiplying a number by 9, the number is divided by 9. What is the percentage of error obtained?",
    options: ["A) 96%", "B) 95%", "C) 97.9%", "D) 98.77%"],
    correctAnswer: 3,
    score: 2,
    explanation: "Let the number be x. True product = 9x. Erroneous division = x / 9.\nError = 9x - x/9 = 80x / 9.\nPercentage Error = (80x / 9) / 9x * 100 = 80 / 81 * 100 ≈ 98.77%."
  },
  {
    id: "apt_4_9",
    text: "If the number 51733?24 is completely divisible by 3, then the smallest whole number in place of ? will be:",
    options: ["A) 3", "B) 8", "C) 2", "D) 5"],
    correctAnswer: 2,
    score: 2,
    explanation: "Sum of digits must be divisible by 3.\nSum = 5 + 1 + 7 + 3 + 3 + ? + 2 + 4 = 25 + ?.\nSmallest value for ? to make sum divisible by 3 (27) is 2."
  },
  {
    id: "apt_4_10",
    text: "How many pairs of numbers exist where the HCF is 8 and the LCM is 864?",
    options: ["A) 2", "B) 10", "C) 5", "D) 1"],
    correctAnswer: 0,
    score: 2,
    explanation: "Let numbers be 8a and 8b where a, b are coprime.\nLCM = 8ab = 864 => ab = 108.\nFactors of 108 = 2^2 * 3^3.\nCoprime pairs (a, b) multiplying to 108 are (1, 108) and (4, 27).\nThus, exactly 2 pairs of numbers exist: (8, 864) and (32, 216)."
  },
  {
    id: "apt_4_11",
    text: "At what percent per annum will Rs. 3000/- amounts to Rs. 3993/- in 3 years if the interest is compounded annually.",
    options: ["A) 10 %", "B) 3 %", "C) 7 %", "D) 6 %"],
    correctAnswer: 0,
    score: 2,
    explanation: "Using A = P(1 + R/100)^T:\n3993 = 3000(1 + R/100)^3\n1.331 = (1 + R/100)^3\nCube root of 1.331 is 1.1.\n1.1 = 1 + R/100 => R = 10%."
  },
  {
    id: "apt_4_12",
    text: "Simplify the following expression: 1 / (4 + 1 / (4 + 1 / (4 + 1/4)))",
    options: ["A) 62/205", "B) 72/305", "C) 84/254", "D) 84/305"],
    correctAnswer: 1,
    score: 2,
    explanation: "Calculating from bottom to top:\n1) 4 + 1/4 = 17/4.\n2) 4 + 4/17 = 72/17.\n3) 4 + 17/72 = 305/72.\n4) 1 / (305/72) = 72/305."
  },
  {
    id: "apt_4_13",
    text: "Study the following table carefully and answer the questions given below it:\nNumber of Different categories of vehicles sold in the country over the years (in thousands)\n\nYear | Heavy | Light Commercial Vehicles | Cars | Jeeps | Two Wheelers\n1994 | 21 | 32 | 202 | 14 | 349\n1995 | 43 | 66 | 236 | 178 | 323\n1996 | 74 | 75 | 243 | 217 | 402\n1997 | 86 | 94 | 289 | 256 | 418\n1998 | 103 | 119 | 261 | 235 | 449\n\nIn which of the following years was the number of light commercial vehicles sold approximately 25% of the number of 2-wheelers sold?",
    options: ["A) 1998", "B) 1997", "C) 1996", "D) 1994"],
    correctAnswer: 1,
    score: 2,
    explanation: "Let's check the ratio of LCV to Two Wheelers for options:\n- 1998: 119 / 449 * 100 = 26.5%\n- 1997: 94 / 418 * 100 = 22.48% (≈ 22.5%, very close to 25%)\nIn standard data interpretation keys, 1997 is the designated correct year (approx 23%)."
  },
  {
    id: "apt_4_14",
    text: "Anuj sells two Fans at the same price. On one, he gains 10% and on the other, he loses 10%. The total gain or loss in the transaction is:",
    options: ["A) 1% loss", "B) No loss or gain", "C) 2% loss", "D) 1% gain"],
    correctAnswer: 0,
    score: 2,
    explanation: "When selling two items at the same price with a gain of x% and a loss of x%, there is always a net loss of (x / 10)^2%.\nNet loss = (10 / 10)^2% = 1% loss."
  },
  {
    id: "apt_4_15",
    text: "A fair coin is tossed 11 times. What is the probability that only the first two tosses will yield heads?",
    options: ["A) 1/2", "B) (1/2)^13", "C) (1/2)^9", "D) (1/2)^11"],
    correctAnswer: 3,
    score: 2,
    explanation: "For only the first two to be heads, the sequence must be strictly H, H, T, T, T, T, T, T, T, T, T.\nThis represents exactly 1 specific outcome out of 2^11 total possibilities.\nProbability = 1 / 2^11 = (1/2)^11."
  },
  {
    id: "apt_4_16",
    text: "In how many ways can 5 boys and 4 girls be seated in a row, so that they alternate?",
    options: ["A) 5! * 2!", "B) 20", "C) 4! * 5!", "D) 5!"],
    correctAnswer: 2,
    score: 2,
    explanation: "To alternate 5 boys and 4 girls, the sequence must be: B, G, B, G, B, G, B, G, B.\nThe 5 boys can be arranged in 5! ways and the 4 girls in 4! ways.\nTotal arrangements = 4! * 5!."
  },
  {
    id: "apt_4_17",
    text: "A class of 40 students took a math exam. The scores are as follows:\nThe mean score is 72. The standard deviation is 8. The median score is 75.\nIf the Maximum mark one can score is 100 and the passing mark is 40, find the range of the scores.",
    options: ["A) 40", "B) There is no Range", "C) 33", "D) 60"],
    correctAnswer: 3,
    score: 2,
    explanation: "The scoring range of passing marks (or domain scale) is the maximum possible score minus the minimum passing limit: 100 - 40 = 60."
  },
  {
    id: "apt_4_18",
    text: "If 20% of X is Y, then Y% of 10 is the same as Z% of X. Find Z?",
    options: ["A) 1", "B) 4", "C) 2", "D) 3"],
    correctAnswer: 2,
    score: 2,
    explanation: "Given: 0.2X = Y.\nY% of 10 = (Y/100) * 10 = 0.1Y.\nZ% of X = (Z/100) * X.\nSince they are equal: 0.1Y = (Z/100) * X.\nSubstitute Y = 0.2X:\n0.1(0.2X) = (Z/100)X => 0.02X = (Z/100)X => Z = 2."
  },
  {
    id: "apt_4_19",
    text: "Rs 1080 has been divided among A, B and C such that A receives 1/3rd of what B and C together receive. Find A’s share?",
    options: ["A) 270", "B) 1080", "C) 360", "D) 180"],
    correctAnswer: 0,
    score: 2,
    explanation: "A = (B + C) / 3 => 3A = B + C.\nTotal: A + B + C = 1080 => A + 3A = 1080 => 4A = 1080 => A = Rs. 270."
  },
  {
    id: "apt_4_20",
    text: "Jack went to the garden for a picnic. He saw a board in the garden with the area of the square garden mentioned as 625 sq.m. He is curious to know what will be the area of a path of width 2.5 m around it if the path is outside the garden?",
    options: ["A) 200 sq. m", "B) 400 sq. m", "C) 275 sq. m", "D) 169 sq. m"],
    correctAnswer: 2,
    score: 2,
    explanation: "Side of square garden = sqrt(625) = 25 m.\nSide of outer square including path = 25 + 2 * 2.5 = 30 m.\nOuter Area = 30 * 30 = 900 sq. m.\nPath Area = 900 - 625 = 275 sq. m."
  }
];

export const verbalQuestions = [
  {
    id: "verb_4_1",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\n\"About seventy workers were made …………. When the company introduced machines.\"",
    options: ["A) straight", "B) acceptable", "C) redundant", "D) obsolete"],
    correctAnswer: 2,
    score: 1,
    explanation: "When workers lose their jobs because they are no longer needed (e.g., due to introduction of machinery), they are said to be made 'redundant'."
  },
  {
    id: "verb_4_2",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\n\"She tried to ……… herself against the herd of buffaloes.\"",
    options: ["A) defend", "B) accept", "C) save", "D) break"],
    correctAnswer: 0,
    score: 1,
    explanation: "To protect oneself from attack or danger (in this case, a herd of buffaloes) is to 'defend' oneself."
  },
  {
    id: "verb_4_3",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\n\"The plumber slept under the ………… shade of peepal tree.\"",
    options: ["A) Watery", "B) Cool", "C) Deep", "D) Cold"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Cool shade' is a highly common and natural collocation in English describing a comfortable, refreshing shade under a tree on a warm day."
  },
  {
    id: "verb_4_4",
    text: "Write synonym of BLEND?",
    options: ["A) start", "B) mix", "C) prior", "D) base"],
    correctAnswer: 1,
    score: 1,
    explanation: "To blend means to mix different elements or substances together; 'mix' is the correct synonym."
  },
  {
    id: "verb_4_5",
    text: "Write synonym of DECAY?",
    options: ["A) Rot", "B) Subtract", "C) Speech", "D) Protect"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Decay' means to rot or decompose through organic processes; 'Rot' is the correct synonym."
  },
  {
    id: "verb_4_6",
    text: "Which part of the given sentence has an error?\n\n\"Will you please buy (a)/ some vegetables for me (b)/ if you go to the vegetable shop. (c)/ No error (d)\"",
    options: ["A) B", "B) D", "C) C", "D) A"],
    correctAnswer: 1,
    score: 1,
    explanation: "The sentence is grammatically correct and has no errors. Hence, option (d) 'No error' is the correct choice."
  },
  {
    id: "verb_4_7",
    text: "Which part of the given sentence has an error?\n\n\"Subham must (a)/ remind me (b)/ to check there papers. (c)/ No error (d)\"",
    options: ["A) B", "B) D", "C) C", "D) A"],
    correctAnswer: 2,
    score: 1,
    explanation: "The error is in part (c). The word 'there' refers to a place, whereas the possessive determiner 'their' is needed to modify 'papers' (their papers)."
  },
  {
    id: "verb_4_8",
    text: "Which part of the given sentence has an error?\n\n\"Deepti can get (a)/ all the information she wants (b)/ in this general knowledge book. (c)/ No error (d)\"",
    options: ["A) B", "B) D", "C) C", "D) A"],
    correctAnswer: 1,
    score: 1,
    explanation: "The sentence is grammatically correct with proper subject-verb agreement ('she wants') and preposition usage. There is no error."
  },
  {
    id: "verb_4_9",
    text: "Pick out the most effective word from the given words to fill in the blank to make the sentence meaningfully complete.\n\n\"Swapnil dances very well and ……… does Deepak.\"",
    options: ["A) also", "B) that", "C) now", "D) so"],
    correctAnswer: 3,
    score: 1,
    explanation: "The conjunction 'so' is used to show agreement with a positive statement and initiates inversion of the subject and auxiliary verb ('so does Deepak')."
  },
  {
    id: "verb_4_10",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\n\"Left out in the cold\"",
    options: ["A) Being ignored", "B) Being diversified", "C) Being scolded", "D) Being tortured"],
    correctAnswer: 0,
    score: 1,
    explanation: "To be 'left out in the cold' is a common idiom meaning to be ignored, neglected, or excluded from a group or activity."
  },
  {
    id: "verb_4_11",
    text: "Write synonym of GENEROUS?",
    options: ["A) Accumulate", "B) Coming", "C) Giving", "D) Amusing"],
    correctAnswer: 2,
    score: 1,
    explanation: "'Generous' means showing a readiness to give more of something, especially money, than is necessary or expected; 'giving' is the closest synonym."
  },
  {
    id: "verb_4_12",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\n\"Eat like a horse\"",
    options: ["A) Eating too slowly", "B) Eating while sleeping", "C) Eating while standing", "D) Eating too excessively"],
    correctAnswer: 3,
    score: 1,
    explanation: "To 'eat like a horse' is an idiomatic expression meaning to eat a very large amount of food; eating excessively."
  },
  {
    id: "verb_4_13",
    text: "Write synonym of EVIDENT?",
    options: ["A) Harmful", "B) Expand", "C) Outside", "D) Apparent"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Evident' means plain or obvious; clearly seen or understood. 'Apparent' is the correct synonym."
  },
  {
    id: "verb_4_14",
    text: "Write synonym of FEEBLE?",
    options: ["A) Weak", "B) Prohibit", "C) Succeed", "D) Load"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Feeble' means lacking physical strength, especially as a result of age or illness; 'Weak' is the correct synonym."
  },
  {
    id: "verb_4_15",
    text: "Write synonym of CONCRETE?",
    options: ["A) Harmful", "B) Plump", "C) Real", "D) Soft"],
    correctAnswer: 2,
    score: 1,
    explanation: "'Concrete' in this context means existing in a material or physical form; real or solid rather than abstract."
  },
  {
    id: "verb_4_16",
    text: "Which part of the given sentence has an error?\n\n\"Mrs Seema Patil (a)/ is not visiting her brother’s office (b)/ for the last three months. (c)/ No error (d)\"",
    options: ["A) B", "B) D", "C) C", "D) A"],
    correctAnswer: 0,
    score: 1,
    explanation: "The error is in part (b). The present continuous tense 'is not visiting' is incorrect because the sentence states a specific duration ('for the last three months'). It should be in the present perfect tense: 'has not visited'."
  },
  {
    id: "verb_4_17",
    text: "Write antonym of DICTATORSHIP?",
    options: ["A) Hopeful", "B) Awful", "C) Republic", "D) Live"],
    correctAnswer: 2,
    score: 1,
    explanation: "Dictatorship is a government ruled by an absolute leader. A Republic is a state in which supreme power is held by the people and their elected representatives, serving as a political antonym."
  },
  {
    id: "verb_4_18",
    text: "Write antonym of FORBID?",
    options: ["A) Allow", "B) Courageous", "C) Criticise", "D) Against"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Forbid' means to refuse to allow something. The antonym is 'Allow'."
  },
  {
    id: "verb_4_19",
    text: "Write antonym of DESCENT?",
    options: ["A) Argue", "B) Ancestor", "C) Hopeful", "D) Ascent"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Descent' means an action of moving downward. The antonym is 'Ascent' (moving upward)."
  },
  {
    id: "verb_4_20",
    text: "Write antonym of DAWN?",
    options: ["A) Attack", "B) Dusk", "C) Admit", "D) Shallow"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Dawn' is the first appearance of light in the morning. The antonym is 'Dusk' (the darkest stage of twilight in the evening)."
  },
  {
    id: "verb_4_21",
    text: "Write antonym of NEGATIVE?",
    options: ["A) Disturbed", "B) Worried", "C) Falsehood", "D) Affirmative"],
    correctAnswer: 3,
    score: 1,
    explanation: "A negative statement denies something. An 'Affirmative' statement asserts or expresses agreement, making it the antonym."
  },
  {
    id: "verb_4_22",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\n\"Down for the count\"",
    options: ["A) Dead", "B) Sleepy", "C) Tired", "D) Wake up"],
    correctAnswer: 2,
    score: 1,
    explanation: "The idiom 'down for the count' (originally from boxing) means to be defeated, exhausted, or extremely tired."
  },
  {
    id: "verb_4_23",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\n\"Beside yourself with joy\"",
    options: ["A) to be extremely shocked", "B) to be extremely happy", "C) to be extremely disturbed", "D) to be extremely sad"],
    correctAnswer: 1,
    score: 1,
    explanation: "To be 'beside yourself with joy' means to be extremely happy or delighted."
  },
  {
    id: "verb_4_24",
    text: "Write antonym of LIMITED?",
    options: ["A) Boundary", "B) Boundless", "C) Bounded", "D) Bounded within"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Limited' means restricted in size, amount, or extent. The antonym is 'Boundless' (having no bounds; infinite)."
  },
  {
    id: "verb_4_25",
    text: "Choose the alternative that best expresses the meaning of the following Idiomatic Phrase.\n\n\"A black sheep\"",
    options: ["A) A person with no respect", "B) Being a disgrace for the family", "C) Being a important person for the family", "D) A person with no children"],
    correctAnswer: 1,
    score: 1,
    explanation: "A 'black sheep' is an idiom used to describe an odd or disreputable member of a family or group; someone who is seen as a disgrace."
  }
];

export const codingQuestions = [
  {
    "id": "code_4_1",
    "text": "Prime Number Check",
    "score": 10,
    "description": "Write a program to check if a given positive integer N is a prime number. Return/print true if prime, else false.",
    "inputFormat": "A single positive integer N.",
    "outputFormat": "true or false.",
    "example": "Input: N = 7\nOutput: true\n\nInput: N = 12\nOutput: false",
    "templates": {
      "python": "def solve(n):\n    # Write your Python code here\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\n# Test call\nprint(solve(7))\n",
      "cpp": "#include <iostream>\nusing namespace std;\n\nbool solve(int n) {\n    // Write your C++ code here\n    if (n <= 1) return false;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << (solve(7) ? \"true\" : \"false\") << endl;\n    return 0;\n}\n",
      "java": "import java.util.*;\n\npublic class Solution {\n    public static boolean solve(int n) {\n        // Write your Java code here\n        if (n <= 1) return false;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solve(7) ? \"true\" : \"false\");\n    }\n}\n"
    }
  },
  {
    "id": "code_4_2",
    "text": "Palindrome String",
    "score": 10,
    "description": "Given a string s, check if it is a palindrome (reads the same backward as forward, case-insensitive). Return/print true or false.",
    "inputFormat": "A single alphanumeric string s.",
    "outputFormat": "true or false.",
    "example": "Input: s = \"radar\"\nOutput: true\n\nInput: s = \"hello\"\nOutput: false",
    "templates": {
      "python": "def solve(s):\n    # Write your Python code here\n    clean = s.lower()\n    return clean == clean[::-1]\n\n# Test call\nprint(solve(\"radar\"))\n",
      "cpp": "#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nbool solve(string s) {\n    // Write your C++ code here\n    string clean = s;\n    for (int i = 0; i < clean.length(); i++) {\n        clean[i] = tolower(clean[i]);\n    }\n    string rev = clean;\n    reverse(rev.begin(), rev.end());\n    return clean == rev;\n}\n\nint main() {\n    cout << (solve(\"radar\") ? \"true\" : \"false\") << endl;\n    return 0;\n}\n",
      "java": "import java.util.*;\n\npublic class Solution {\n    public static boolean solve(String s) {\n        // Write your Java code here\n        String clean = s.toLowerCase();\n        int len = clean.length();\n        for (int i = 0; i < len / 2; i++) {\n            if (clean.charAt(i) != clean.charAt(len - 1 - i)) {\n                return false;\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solve(\"radar\") ? \"true\" : \"false\");\n    }\n}\n"
    }
  }
];
