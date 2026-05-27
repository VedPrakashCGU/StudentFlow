export const aptitudeQuestions = [
  {
    id: 'apt_2_1',
    text: "The marked price of a wallet was 40% less than the suggested retail price. Imran purchased the wallet for half the marked price. What percent less than the suggested retail price did Imran pay?",
    options: ["50", "40", "70", "20"],
    correctAnswer: 2, // 70
    score: 2,
    explanation: "Let Suggested Retail Price = Rs. 100.\nMarked Price = 100 - 40% of 100 = Rs. 60.\nImran purchased it for half of Marked Price = 60 / 2 = Rs. 30.\nAmount paid (30) is 70% less than Suggested Retail Price (100)."
  },
  {
    id: 'apt_2_2',
    text: "Find the length of the train given that it can pass two bridges of length 800 m and 400 m in 100 seconds and 60 seconds respectively.",
    options: ["200 m", "160 m", "220 m", "80 m"],
    correctAnswer: 0, // 200 m
    score: 2,
    explanation: "Let train length be L and speed be S.\nL + 800 = 100S\nL + 400 = 60S\nSubtracting equations: 400 = 40S => S = 10 m/s.\nL + 400 = 60(10) => L = 200 m."
  },
  {
    id: 'apt_2_3',
    text: "Out of 7 numbers the average of first 4 number is 4 and the average of the last 4 number is also 4. Given that the average of 7 numbers is 3. Find the 4th number.",
    options: ["13", "4", "11", "9"],
    correctAnswer: 2, // 11
    score: 2,
    explanation: "Sum of all 7 numbers = 7 * 3 = 21.\nSum of first 4 numbers = 4 * 4 = 16.\nSum of last 4 numbers = 4 * 4 = 16.\n4th number = (Sum of first 4 + Sum of last 4) - Sum of all 7 = (16 + 16) - 21 = 11."
  },
  {
    id: 'apt_2_4',
    text: "The difference between the simple and compound interest on a certain sum of money at 5% rate of interest per annum for 2 years is Rs. 15. Then the sum is :",
    options: ["5500", "6500", "6000", "7000"],
    correctAnswer: 2, // 6000
    score: 2,
    explanation: "Difference = P * (R/100)^2\n15 = P * (5/100)^2\n15 = P / 400\nP = Rs. 6000."
  },
  {
    id: 'apt_2_5',
    text: "Amit work twice as fast as his friend Kajal. If they are working together they can finish the work in 12 days. Find how long will it take Amit alone to complete the work?",
    options: ["36 days", "18 days", "20 days", "24 days"],
    correctAnswer: 1, // 18 days
    score: 2,
    explanation: "Amit's rate = 2x, Kajal's rate = x.\nCombined rate = 3x.\nCombined time = 1 / 3x = 12 days => x = 1/36.\nAmit alone time = 1 / 2x = 18 days."
  },
  {
    id: 'apt_2_6',
    text: "The following table shows the distribution of marks obtained by 50 students in a test. Find the arithmetic mean of the marks using the given intervals.\nMarks: 0-10 (f=5), 10-20 (f=8), 20-30 (f=12), 30-40 (f=10), 40-50 (f=7), 50-60 (f=8)",
    options: ["25", "30", "31", "32"],
    correctAnswer: 2, // 31
    score: 2,
    explanation: "Arithmetic Mean = Sum(Frequency × Midpoint) / Total Frequency.\nMidpoints: 5, 15, 25, 35, 45, 55.\nSum = (5*5)+(8*15)+(12*25)+(10*35)+(7*45)+(8*55) = 25+120+300+350+315+440 = 1550.\nArithmetic Mean = 1550 / 50 = 31."
  },
  {
    id: 'apt_2_7',
    text: "The successive increase in the price of a good is 10% and 20%. If the increased price is Rs 33. Find the original price of the good.",
    options: ["27", "25", "32", "30"],
    correctAnswer: 1, // 25
    score: 2,
    explanation: "Let original price be P.\nIncreased price = P × 1.10 × 1.20 = 1.32P = 33.\nP = 33 / 1.32 = Rs. 25."
  },
  {
    id: 'apt_2_8',
    text: "Given the ratio of radius of a cylinder to that of a cone is 1:2. Both have the same height. Find the ratio of their volume.",
    options: ["1:2", "1:4", "2:3", "3:4"],
    correctAnswer: 3, // 3:4
    score: 2,
    explanation: "Volume of cylinder = pi * r1^2 * h. Volume of cone = 1/3 * pi * r2^2 * h.\nGiven r1/r2 = 1/2 => r2 = 2r1.\nRatio = (pi * r1^2 * h) / (1/3 * pi * 4r1^2 * h) = 1 / (4/3) = 3:4."
  },
  {
    id: 'apt_2_9',
    text: "Ravi got six alarm clocks which he set to alarm at intervals of 8, 12, 6, 2, 12, and 10 seconds respectively. Now Ravi wonders how many times they alarm together in 30 minutes.",
    options: ["16", "20", "8", "10"],
    correctAnswer: 0, // 16
    score: 2,
    explanation: "They alarm together at intervals equal to the LCM(8, 12, 6, 2, 12, 10) = 120 seconds = 2 minutes.\nIn 30 minutes, they ring together = 30 / 2 = 15 times.\nIncluding the starting alarm at t=0, they alarm together 15 + 1 = 16 times."
  },
  {
    id: 'apt_2_10',
    text: "Two numbers are in the ratio of 5:7. If their LCM is 105, what is the difference between their squares ?",
    options: ["72", "210", "840", "216"],
    correctAnswer: 3, // 216
    score: 2,
    explanation: "Let numbers be 5x and 7x. LCM = 35x = 105 => x = 3.\nNumbers are 15 and 21.\nDifference of squares = 21^2 - 15^2 = 441 - 225 = 216."
  },
  {
    id: 'apt_2_11',
    text: "A bookseller gains a profit of 10% after selling a book at the price of Rs 27.50. If it is sold at the price of Rs 25.75, find out the percentage of loss or profit on the book.",
    options: ["Profit 5%", "Loss 4%", "Loss 2%", "Profit 3%"],
    correctAnswer: 3, // Profit 3%
    score: 2,
    explanation: "Selling Price = Rs. 27.50, Profit = 10%.\nCost Price = 27.50 / 1.1 = Rs. 25.\nNew Selling Price = Rs. 25.75.\nProfit = 25.75 - 25 = Rs. 0.75.\nProfit % = (0.75 / 25) * 100 = 3%."
  },
  {
    id: 'apt_2_12',
    text: "Ram age was half of Shyam’s age, 10 years ago. If the ratio of their present ages is 3:5, what is the sum of their ages at present?",
    options: ["70", "50", "80", "30"],
    correctAnswer: 2, // 80
    score: 2,
    explanation: "Present ages: 3x and 5x.\n10 years ago: 3x - 10 = 1/2 * (5x - 10) => 6x - 20 = 5x - 10 => x = 10.\nPresent ages are 30 and 50. Sum = 80."
  },
  {
    id: 'apt_2_13',
    text: "The ages of A and B differ by 16 years. 6 years ago, the elder one was 3 times as old as the younger one. What is present ages of the elder person?",
    options: ["25", "20", "30", "35"],
    correctAnswer: 2, // 30
    score: 2,
    explanation: "Let elder be e and younger be y.\ne - y = 16 => e = y + 16.\n6 years ago: e - 6 = 3(y - 6) => y + 10 = 3y - 18 => 2y = 28 => y = 14.\nPresent age of elder = 14 + 16 = 30."
  },
  {
    id: 'apt_2_14',
    text: "James deposits a sum of Rs 800 that will amount to Rs 920 in 3 years. However, the bank decides to increase the interest rate by 4%. What amount will he receive now?",
    options: ["Rs 1025", "Rs 1016", "Rs 1102", "Rs 1015"],
    correctAnswer: 1, // Rs 1016
    score: 2,
    explanation: "Extra interest earned = Principal × Rate Increase × Time = 800 × 4% × 3 = Rs. 96.\nNew Amount = 920 + 96 = Rs. 1016."
  },
  {
    id: 'apt_2_15',
    text: "After lending out an amount of Rs. 9600 at a rate of 9/2 % per annum for a 1 year and 9 months, what was the S.I earned ?",
    options: ["765", "756", "625", "677"],
    correctAnswer: 1, // 756
    score: 2,
    explanation: "P = 9600, R = 4.5%, T = 1 + 9/12 = 1.75 years = 7/4 years.\nSI = (P × R × T) / 100 = (9600 × 4.5 × 7/4) / 100 = 24 × 4.5 × 7 = 756."
  },
  {
    id: 'apt_2_16',
    text: "There are two types of sugar. One is priced at Rs 62 per kg and the other is priced at Rs 72 per kg. If the two types are mixed together, the price of new mixture will be Rs 64.50 per kg. Find the ratio of the two types of sugar in this new mixture.",
    options: ["6:7", "3:1", "3:2", "2:5"],
    correctAnswer: 1, // 3:1
    score: 2,
    explanation: "By Alligation: Cheaper(62), Dearer(72), Mean(64.50).\nRatio Cheaper : Dearer = (72 - 64.50) : (64.50 - 62) = 7.5 : 2.5 = 3 : 1."
  },
  {
    id: 'apt_2_17',
    text: "Two solutions S1 and S2 contain whisky and soda in the ratio 2 : 5 and 6 : 7 respectively. In what ratio these solutions be mixed to get a new solution S3, containing whisky and soda in the ratio 5 : 8 ?",
    options: ["23:6", "21:5", "6:23", "7:9"],
    correctAnswer: 3, // 7:9
    score: 2,
    explanation: "Whisky in S1 = 2/7, Whisky in S2 = 6/13, Whisky in S3 = 5/13.\nBy Alligation: (6/13 - 5/13) : (5/13 - 2/7) = 1/13 : 9/91 = 7/91 : 9/91 = 7 : 9."
  },
  {
    id: 'apt_2_18',
    text: "Three people A, B and C working individually can finish a job in 10, 12 and 20 days respectively. They decided to work together but after 2 days, A left the work and after another one day, B also left work. If they got two lacs collectively for the entire work, find the difference of the highest and lowest share.",
    options: ["10000", "60000", "20000", "70000"],
    correctAnswer: 3, // 70000
    score: 2,
    explanation: "Work done by A (2 days) = 2/10 = 20%.\nWork done by B (3 days) = 3/12 = 25%.\nWork done by C (remaining) = 100% - 20% - 25% = 55%.\nShares: A=40,000, B=50,000, C=110,000.\nDifference (C - A) = 110,000 - 40,000 = Rs. 70,000."
  },
  {
    id: 'apt_2_19',
    text: "A alone and B alone can do a work in respectively 18 and 8 days more than both working together. Find the number of days required if both work together.",
    options: ["16", "8", "36", "12"],
    correctAnswer: 3, // 12
    score: 2,
    explanation: "Standard algebraic result: Time taken together x = sqrt(a * b)Extra days: a = 18, b = 8.\nx = sqrt(18 * 8) = sqrt(144) = 12 days."
  },
  {
    id: 'apt_2_20',
    text: "Two pipes X and Y attached to a swimming pool can fill the pool in 20 minutes and 30 minutes respectively working alone. Both were opened together but due to malfunctioning of motor of pipe X, it had to be shut down after two minutes but Y continued to work till the swimming pool was filled completely. Find the total time taken to fill the pool.",
    options: ["25", "22", "20", "27"],
    correctAnswer: 3, // 27
    score: 2,
    explanation: "Rate X = 1/20, Rate Y = 1/30.\nIn 2 minutes, X fills 2/20 = 1/10.\nLet Y fill for t minutes total: t/30 = 9/10 => t = 27 minutes."
  }
]

export const verbalQuestions = [
  {
    id: 'verb_2_1',
    text: "The lions in the Gir forest are protected as they come under …………… species.",
    options: ["emamoured", "engendered", "endangered", "dangerous"],
    correctAnswer: 2,
    score: 1,
    explanation: "Species that are at risk of extinction are called endangered species. The lions in Gir forest are protected because they are an endangered species."
  },
  {
    id: 'verb_2_2',
    text: "He has good ........... over the famous world languages.",
    options: ["hold", "expertise", "command", "authority"],
    correctAnswer: 2,
    score: 1,
    explanation: "The correct expression is 'to have a good command over a language', which means to have a good knowledge of it or to speak/write it well."
  },
  {
    id: 'verb_2_3',
    text: "Which part of the given sentence has an error? In case, there is no error, choose option (d).\nI have not gone through (a)/ the letter and so I am not aware (b)/ of its content. (c)/ No error (d)",
    options: ["C", "B", "D", "A"],
    correctAnswer: 0,
    score: 1,
    explanation: "The error is in part (c). The word 'content' should be pluralized to 'contents' when referring to the things that are written in a letter."
  },
  {
    id: 'verb_2_4',
    text: "Which part of the given sentence has an error? In case, there is no error, choose option (d).\nSheeps are economically useful (a)/ and so they are reared (b)/ in the hills. (c)/ No error (d)",
    options: ["C", "B", "D", "A"],
    correctAnswer: 3,
    score: 1,
    explanation: "The error is in part (a). The plural form of 'sheep' is 'sheep', not 'sheeps'."
  },
  {
    id: 'verb_2_5',
    text: "My father was too ……… to push open the heavy door.",
    options: ["feeble", "faint", "faltering", "timid"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Feeble' means lacking physical strength, especially as a result of age or illness, which fits the context of being unable to push open a heavy door."
  },
  {
    id: 'verb_2_6',
    text: "People, who have an ......... reputation are often avoided by the rest.",
    options: ["unsafe", "unsavory", "unsatisfied", "unsteady"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Unsavory' means disagreeable, offensive, or morally objectionable. An unsavory reputation makes others avoid a person."
  },
  {
    id: 'verb_2_7',
    text: "In the following items, which of the given words is closest in meaning to the words provided.\nIMPLY",
    options: ["Thick", "Stab", "Destroy", "Suggest"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Imply' means to strongly suggest the truth or existence of something not expressly stated."
  },
  {
    id: 'verb_2_8',
    text: "In the following items, which of the given words is closest in meaning to the words provided.\nSOLEMN",
    options: ["Speech", "Harmful", "Serious", "Amusing"],
    correctAnswer: 2,
    score: 1,
    explanation: "'Solemn' means formal and dignified; serious."
  },
  {
    id: 'verb_2_9',
    text: "Which part of the given sentence has an error? In case, there is no error, choose option (d).\nYou should always be (a)/ true with your words (b)/ if you are to succeed in life. (c)/ No error (d)",
    options: ["C", "B", "D", "A"],
    correctAnswer: 1,
    score: 1,
    explanation: "The correct idiom is 'true to one's word/words', so 'true with your words' should be 'true to your words' in part (b)."
  },
  {
    id: 'verb_2_10',
    text: "Which part of the given sentence has an error? In case, there is no error, choose option (d).\nI shall not attend the meeting (a)/ since I have many works to complete (b)/ within allotted time. (c)/ No error (d)",
    options: ["C", "B", "D", "A"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Work' is an uncountable noun. Therefore, 'many works' should be replaced by 'much work' or 'a lot of work to complete' in part (b)."
  },
  {
    id: 'verb_2_11',
    text: "Select the option which improves the underlined part of the sentences. In case, there is no improvement, choose option (d).\nOther countries <u>have eradicated</u> this disease ten years ago.",
    options: ["did eradicated", "had eradicated", "No Improvement", "eradicated"],
    correctAnswer: 3,
    score: 1,
    explanation: "The specific time reference 'ten years ago' requires the simple past tense ('eradicated') rather than present perfect tense."
  },
  {
    id: 'verb_2_12',
    text: "Select the option which improves the underlined part of the sentences. In case, there is no improvement, choose option (d).\nRealising the significance of technical education for developing our country, the government <u>laid aside</u> a large sum on it during the last plan-period.",
    options: ["laid out", "set aside", "No Improvement", "laid up"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Set aside' means to save or keep something, especially money or time, for a particular purpose."
  },
  {
    id: 'verb_2_13',
    text: "In the following items, which of the given words is closest in meaning to the words provided.\nBENEFICIAL",
    options: ["Playful", "Advantageous", "Ignoble", "Doleful"],
    correctAnswer: 1,
    score: 1,
    explanation: "Something beneficial is helpful or advantageous."
  },
  {
    id: 'verb_2_14',
    text: "In the following items, which of the given words is closest in meaning to the words provided.\nRAMBLE",
    options: ["Wander", "Confuse", "Wonder", "Knot"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Ramble' means to walk or wander for pleasure, or talk/write at length in a confused or inconsequential way."
  },
  {
    id: 'verb_2_15',
    text: "Select the option which improves the underlined part of the sentences.\nWe were <u>not</u> the wiser for all this effort to explain the case to us.",
    options: ["nevertheless", "neither", "No Improvement", "none"],
    correctAnswer: 3,
    score: 1,
    explanation: "The idiom is 'none the wiser', which means not understanding something even after it has been explained."
  },
  {
    id: 'verb_2_16',
    text: "Select the option which improves the underlined part of the sentences. In case, there is no improvement, choose option (d).\nIf I stood alone in defence of truth, and the whole world <u>is banded</u> against me and against truth, I would fight them all.",
    options: ["banded", "were banded", "No Improvement", "will be banded"],
    correctAnswer: 1,
    score: 1,
    explanation: "This is a hypothetical conditional clause (subjunctive mood). The verb in the conditional clause should be in the past subjunctive ('were banded') to match 'stood' and 'would fight'."
  },
  {
    id: 'verb_2_17',
    text: "Select the option which improves the underlined part of the sentences. In case, there is no improvement, choose option (d).\nDuring his long discourse, he did not <u>touch</u> that point.",
    options: ["touch of", "touch on", "No Improvement", "touch upon"],
    correctAnswer: 3,
    score: 1,
    explanation: "The phrasal verb 'touch upon' or 'touch on' means to mention or deal with a subject briefly."
  },
  {
    id: 'verb_2_18',
    text: "In this question, an idiomatic phrase is given followed by four alternatives. Choose the alternative that best expresses the meaning of the expression.\nMake no bones about",
    options: ["to make fuss about", "to admit something readily", "to create hindrance", "to make no effort"],
    correctAnswer: 1,
    score: 1,
    explanation: "To 'make no bones about' something means to be honest and open about it, admitting it readily without hesitation."
  },
  {
    id: 'verb_2_19',
    text: "The following item consists of a word in capital letters followed by four words. Select the antonym of the word as per the context.\nBRAWNY",
    options: ["Strong", "Weak", "Pale", "Swift"],
    correctAnswer: 1,
    score: 1,
    explanation: "'Brawny' means physically strong and muscular. The antonym is 'Weak'."
  },
  {
    id: 'verb_2_20',
    text: "The following item consists of a word in capital letters followed by four words. Select the antonym of the word as per the context.\nCONTINUE",
    options: ["Carry", "Argue", "Pause", "Curve"],
    correctAnswer: 2,
    score: 1,
    explanation: "'Continue' means to persist or carry on. The closest antonym among the options is 'Pause'."
  },
  {
    id: 'verb_2_21',
    text: "In this question, an idiomatic phrase is given followed by four alternatives. Choose the alternative that best expresses the meaning of the expression.\nBetween the devil and the sea",
    options: ["in a worst situation", "a Devil in the sea", "a compromising situation", "in a fix"],
    correctAnswer: 3,
    score: 1,
    explanation: "The idiom 'between the devil and the deep blue sea' means being in a difficult situation (in a fix) with two undesirable alternatives."
  },
  {
    id: 'verb_2_22',
    text: "In this question, an idiomatic phrase is given followed by four alternatives. Choose the alternative that best expresses the meaning of the expression.\nDevil’s advocate",
    options: ["discussion of an Advocate", "an advocate like a Devil", "holding an opinion against religion", "an advocate of a Devil"],
    correctAnswer: 2,
    score: 1,
    explanation: "In traditional competitive exams, 'Devil's advocate' is often defined with this religious distractor option, although in general English, it refers to presenting a contrary opinion for critical debate."
  },
  {
    id: 'verb_2_23',
    text: "In this question, an idiomatic phrase is given followed by four alternatives. Choose the alternative that best expresses the meaning of the expression.\nTurn out crabs",
    options: ["to bring up crabs", "to be successful", "to be victorious", "end in failure"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Turn out crabs' is an idiomatic expression (often used in rowing when a stroke goes wrong) meaning to end in failure."
  },
  {
    id: 'verb_2_24',
    text: "The following item consists of a word in capital letters followed by four words. Select the antonym of the word as per the context.\nFICKLE",
    options: ["Please", "Kind", "Finagle", "Steady"],
    correctAnswer: 3,
    score: 1,
    explanation: "'Fickle' means changing frequently, especially as regards one's loyalties or interests. The antonym is 'Steady'."
  },
  {
    id: 'verb_2_25',
    text: "The following item consists of a word in capital letters followed by four words. Select the antonym of the word as per the context.\nLABOUR",
    options: ["Rest", "Cat", "Strive", "Amuse"],
    correctAnswer: 0,
    score: 1,
    explanation: "'Labour' means work, especially physical work. The antonym is 'Rest'."
  }
]

export const codingQuestions = [
  {
    id: 'code_1_prime',
    text: 'Prime Number Check',
    score: 10,
    description: 'Write a program to check if a given positive integer N is a prime number. Return/print true if prime, else false.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'true or false.',
    example: 'Input: N = 7\nOutput: true\n\nInput: N = 12\nOutput: false',
    templates: {
      python: `def solve(n):
    # Write your Python code here
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

# Test call
print(solve(7))
`,
      cpp: `#include <iostream>
using namespace std;

bool solve(int n) {
    // Write your C++ code here
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    cout << (solve(7) ? "true" : "false") << endl;
    return 0;
}
`,
      java: `import java.util.*;

public class Solution {
    public static boolean solve(int n) {
        // Write your Java code here
        if (n <= 1) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(solve(7) ? "true" : "false");
    }
}
`
    }
  },
  {
    id: 'code_2_palin',
    text: 'Palindrome String',
    score: 10,
    description: 'Given a string s, check if it is a palindrome (reads the same backward as forward, case-insensitive). Return/print true or false.',
    inputFormat: 'A single alphanumeric string s.',
    outputFormat: 'true or false.',
    example: 'Input: s = "radar"\nOutput: true\n\nInput: s = "hello"\nOutput: false',
    templates: {
      python: `def solve(s):
    # Write your Python code here
    clean = s.lower()
    return clean == clean[::-1]

# Test call
print(solve("radar"))
`,
      cpp: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

bool solve(string s) {
    // Write your C++ code here
    string clean = s;
    for (int i = 0; i < clean.length(); i++) {
        clean[i] = tolower(clean[i]);
    }
    string rev = clean;
    reverse(rev.begin(), rev.end());
    return clean == rev;
}

int main() {
    cout << (solve("radar") ? "true" : "false") << endl;
    return 0;
}
`,
      java: `import java.util.*;

public class Solution {
    public static boolean solve(String s) {
        // Write your Java code here
        String clean = s.toLowerCase();
        int len = clean.length();
        for (int i = 0; i < len / 2; i++) {
            if (clean.charAt(i) != clean.charAt(len - 1 - i)) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(solve("radar") ? "true" : "false");
    }
}
`
    }
  }
]
