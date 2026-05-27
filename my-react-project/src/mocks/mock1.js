export const aptitudeQuestions = [
  {
    id: 'apt_1_1',
    text: "A alone can do a piece of work in 6 days and B alone in 8 days. A and B undertook to do it for Rs. 3200. With the help of C, they completed the work in 3 days. How much is to be paid to C?",
    options: ["600", "800", "375", "400"],
    correctAnswer: 3, // 400
    score: 2,
    explanation: "Work done by A in 3 days = 3 * (1/6) = 1/2.\nWork done by B in 3 days = 3 * (1/8) = 3/8.\nWork done by C in 3 days = 1 - (1/2 + 3/8) = 1/8.\nTherefore, C's share = 1/8 * Rs. 3200 = Rs. 400."
  },
  {
    id: 'apt_1_2',
    text: "The difference between two numbers is 1365. When the large number is divided by the smaller one, the quotient is 6 and the remainder is 15. What is the smaller number?",
    options: ["270", "360", "240", "295"],
    correctAnswer: 0, // 270
    score: 2,
    explanation: "Let the smaller number be x. Then, the larger number is (x + 1365).\nUsing Dividend = Divisor × Quotient + Remainder:\nx + 1365 = 6x + 15\n5x = 1350\nx = 270.\nThus, the smaller number is 270."
  },
  {
    id: 'apt_1_3',
    text: "There are Six phones which start ringing together. They ring at intervals of 2, 4, 6, 8, 10 and 12 seconds respectively. In 30 minutes, how many times do they ring together?",
    options: ["15", "16", "10", "4"],
    correctAnswer: 1, // 16
    score: 2,
    explanation: "The phones ring together at intervals equal to the LCM of 2, 4, 6, 8, 10, 12.\nLCM(2, 4, 6, 8, 10, 12) = 120 seconds = 2 minutes.\nIn 30 minutes, they ring together = (30 / 2) = 15 times.\nIncluding the starting ring at t=0, they ring together 15 + 1 = 16 times."
  },
  {
    id: 'apt_1_4',
    text: "There are two jars A and B. They both contain milk and water in the ratio 2 : 3 and 1 : 2 respectively. These are mixed in the ratio 1 : 3. What is the ratio of milk and water in the new mixture?",
    options: ["7 : 13", "23 : 37", "11 : 57", "1 : 3"],
    correctAnswer: 0, // 7 : 13
    score: 2,
    explanation: "Let's take 1 unit of A and 3 units of B.\nMilk in Jar A = 2/5, Water in Jar A = 3/5.\nMilk in Jar B = 1/3, Water in Jar B = 2/3.\nTotal Milk = 1*(2/5) + 3*(1/3) = 7/5.\nTotal Water = 1*(3/5) + 3*(2/3) = 13/5.\nNew Ratio = 7 : 13."
  },
  {
    id: 'apt_1_5',
    text: "A number is first decreased by 10% and then increased by 10%. The number so obtained is 100 less than the original number. What is the original number?",
    options: ["1000", "10000", "10100", "10900"],
    correctAnswer: 1, // 10000
    score: 2,
    explanation: "Let the original number be x.\nAfter 10% decrease: 0.9x.\nAfter 10% increase: 1.1 * 0.9x = 0.99x.\nDifference = x - 0.99x = 0.01x = 100.\nx = 10000."
  },
  {
    id: 'apt_1_6',
    text: "A group needs to be formed of 5 boys and 2 girls from a total number of 7 boys and 3 girls. In how many ways can the group be formed?",
    options: ["126", "90", "45", "63"],
    correctAnswer: 3, // 63
    score: 2,
    explanation: "Number of ways = (Ways to choose 5 boys from 7) × (Ways to choose 2 girls from 3)\n= 7C5 × 3C2 = 7C2 × 3C1\n= (7 * 6 / 2) * 3 = 21 * 3 = 63."
  },
  {
    id: 'apt_1_7',
    text: "A car takes 100 minutes to cover a certain distance at a speed of 60 km/hr when moving forward. If the car rides backwards with a speed of 10 km/hr, he covers the same distance in?",
    options: ["600 minutes", "500 minutes", "15 hour", "12 hour"],
    correctAnswer: 0, // 600 minutes
    score: 2,
    explanation: "Distance = Speed × Time = 60 km/hr × (100 / 60) hr = 100 km.\nNew Speed = 10 km/hr.\nTime taken = Distance / Speed = 100 km / 10 km/hr = 10 hours = 600 minutes."
  },
  {
    id: 'apt_1_8',
    text: "In every 30 minutes, the time of a watch increases by 5 minutes. After showing the correct time at 4 am, what time will the watch show after 5 hours?",
    options: ["09:00 am", "09:50 pm", "10:00 am", "09:50 am"],
    correctAnswer: 3, // 09:50 am
    score: 2,
    explanation: "In 5 hours, there are 10 intervals of 30 minutes.\nWatch gain = 10 × 5 = 50 minutes.\nActual time = 4 am + 5 hours = 9:00 am.\nWatch time = 9:00 am + 50 mins = 9:50 am."
  },
  {
    id: 'apt_1_9',
    text: "The sum of the fifth and seventh term of an A.P is 8. Find the sum of the first 11 terms of the progression.",
    options: ["42", "46", "44", "18"],
    correctAnswer: 2, // 44
    score: 2,
    explanation: "Fifth term = a + 4d, Seventh term = a + 6d.\nSum = 2a + 10d = 8.\nSum of first 11 terms = 11/2 × [2a + 10d] = 11/2 × 8 = 44."
  },
  {
    id: 'apt_1_10',
    text: "In a triangle PQR, ∠P = 90°, PO is drawn perpendicular to QR. Then ∠QPO is equal to:",
    options: ["∠PRQ", "∠Q - ∠QPO", "∠QPR", "∠POR"],
    correctAnswer: 0, // ∠PRQ
    score: 2,
    explanation: "In △PQR, ∠P = 90°, so ∠Q + ∠R = 90° => ∠R = 90° - ∠Q.\nIn △POQ (perpendicular at O), ∠QPO + ∠Q = 90° => ∠QPO = 90° - ∠Q.\nTherefore, ∠QPO = ∠R = ∠PRQ."
  },
  {
    id: 'apt_1_11',
    text: "Suppose today is Tuesday, what day of the week will it be 65 days from now?",
    options: ["Friday", "Thursday", "Wednesday", "Sunday"],
    correctAnswer: 1, // Thursday
    score: 2,
    explanation: "Number of odd days = 65 % 7 = 2.\n2 days after Tuesday is Thursday."
  },
  {
    id: 'apt_1_12',
    text: "In an examination, there are 5 MCQ's and each question has 4 choices. The number of ways in which a student can fail to get all answers correct is?",
    options: ["1012", "954", "1023", "1024"],
    correctAnswer: 2, // 1023
    score: 2,
    explanation: "Total ways to answer = 4^5 = 1024.\nNumber of ways to get all correct = 1.\nWays to fail to get all correct = 1024 - 1 = 1023."
  },
  {
    id: 'apt_1_13',
    text: "The length of the bridge, which a train 130 metres long and travelling at 45 km/hr can cross in 30 seconds, is:",
    options: ["200", "250", "245", "225"],
    correctAnswer: 2, // 245
    score: 2,
    explanation: "Speed = 45 × 5/18 = 12.5 m/s.\nTotal distance crossed in 30s = 12.5 * 30 = 375 m.\nBridge length = Total distance - Train length = 375 - 130 = 245 metres."
  },
  {
    id: 'apt_1_14',
    text: "In an examination, 80% of candidates passed in History and 85% of candidates passed in Geography. If 73% of candidates passed in both these subjects, then what per cent of candidates failed in both the subjects?",
    options: ["2", "7", "8", "15"],
    correctAnswer: 2, // 8
    score: 2,
    explanation: "Candidates passed in at least one subject = 80% + 85% - 73% = 92%.\nCandidates failed in both = 100% - 92% = 8%."
  },
  {
    id: 'apt_1_15',
    text: "Consider the following statements:\n1. If x and y are composite numbers, then x + y is always composite.\n2. There does not exist a natural number which is neither prime nor composite.\nWhich of the above statements is/are correct?",
    options: ["Neither 1 and 2", "2", "Both 1 and 2", "1"],
    correctAnswer: 0, // Neither 1 and 2
    score: 2,
    explanation: "Statement 1 counterexample: 4 + 9 = 13 (prime). False.\nStatement 2 counterexample: 1 is neither prime nor composite. False.\nHence, neither statement is correct."
  }
]

export const verbalQuestions = [
  {
    id: 'verb_1_1',
    text: "Change the voice in this particular sentence.\nCan those happy moments be ever forgotten by me?",
    options: [
      "Could I ever forget those happy moments?",
      "Shall I ever forget those happy moments?",
      "Can I ever forget those happy moments?",
      "Will I ever forget those happy moments?"
    ],
    correctAnswer: 2, // Can I ever forget those happy moments?
    score: 1,
    explanation: "The passive sentence starts with 'Can' and ends with 'by me'. In active voice, this becomes: 'Can I ever forget those happy moments?'"
  },
  {
    id: 'verb_1_2',
    text: "Convert the Direct Speech to Indirect Speech.\nThe receptionist said to Umesh, \"Please be seated and wait for your turn.\"",
    options: [
      "The receptionist requested Umesh that be seated and wait for his turn.",
      "The receptionist requested Umesh to be seated and to wait for his own.",
      "The receptionist told Umesh to please be seated and wait for his turn.",
      "The receptionist requested Umesh that he should be seated and wait for his turn."
    ],
    correctAnswer: 3, 
    score: 1,
    explanation: "Option D is grammatically correct as it maintains the structure of indirect speech request using a subordinate 'that' clause."
  },
  {
    id: 'verb_1_3',
    text: "Complete the following sentence.\nThe teacher advised Ritu to give more attention . . . . . . . . her studies.",
    options: ["of", "at", "for", "to"],
    correctAnswer: 3, // to
    score: 1,
    explanation: "The correct preposition to use after the noun 'attention' in this context is 'to'."
  },
  {
    id: 'verb_1_4',
    text: "Complete the following sentence.\nHe felt no ...... as he plunged the knife into her back.",
    options: ["morals", "conscience", "qualms", "scruple"],
    correctAnswer: 2, // qualms
    score: 1,
    explanation: "The noun 'qualms' means an uneasy feeling of doubt, worry, or fear, especially about one's own conduct, which fits the sentence context perfectly."
  },
  {
    id: 'verb_1_5',
    text: "Complete the following sentence.\nHis behaviour is so unpredictable that he ......",
    options: [
      "always insists on getting the work completed on time",
      "always finds it difficult to keep his word",
      "is seldom trusted by others",
      "never depends upon others for getting his work done",
      "seldom trusts others as far as the work schedule is concerned"
    ],
    correctAnswer: 2, // is seldom trusted by others
    score: 1,
    explanation: "If someone's behavior is unpredictable, they are rarely trusted. 'Seldom' means rarely, making 'is seldom trusted by others' the logical completion."
  },
  {
    id: 'verb_1_6',
    text: "Find out whether there is any grammatical error in the below sentence.\nTheir only demand (A) / for additional wages were (B) / considered sympathetically (C) / by the progressive management. (D) / No error (E)",
    options: ["E", "B", "C", "D", "A"],
    correctAnswer: 1, // B
    score: 1,
    explanation: "The subject 'Their only demand' is singular, so the verb should be singular 'was' instead of the plural 'were'."
  },
  {
    id: 'verb_1_7',
    text: "Improve the part of the sentence in bold.\nEvidently **very much people** are involved in the new scheme implementation.",
    options: ["No improvement", "very many people", "very more people", "very such people"],
    correctAnswer: 1, // very many people
    score: 1,
    explanation: "'People' is a countable noun, so 'many' should be used instead of 'much'."
  },
  {
    id: 'verb_1_8',
    text: "Improve the part of the sentence in bold.\n**If I would have realised** the nature of the job earlier, I would not have accepted it.",
    options: ["No correction required", "If I have had", "Had I been", "In case I would have", "Had I"],
    correctAnswer: 4, // Had I
    score: 1,
    explanation: "This is a third conditional sentence. The standard form is 'If I had realised' or 'Had I realised' (replacing the bold part with 'Had I')."
  },
  {
    id: 'verb_1_9',
    text: "In the questions below, the first and the sixth sentence are given. The middle four sentences in each have been jumbled up. These are jumbled (P, Q, R, S). Find out the proper order.\n\nS1: It is regrettable that there is widespread corruption in the country at all levels.\nP : So there is hardly anything that the government can do about it now.\nQ : And there are graft and other malpractices too.\nR : The impression that corruption is a universal phenomenon persists and the people not cooperate in checking this evil.\nS : Recently several offenders were brought to book, but they were not given deterrent punishment.\nS6: This is indeed a tragedy of great magnitude.",
    options: ["RSQP", "SQRP", "QSRP", "PQSR"],
    correctAnswer: 2, // QSRP
    score: 1,
    explanation: "The coherent sequence starts with Q (detailing the corruption), then S (failed corrections), R (public impressions), and P (governmental inability), forming QSRP."
  },
  {
    id: 'verb_1_10',
    text: "Passage Completion: His talk used to be full of wit and humour. He liked reading. He was a ...(1)... reader and would pore over books...",
    options: ["enthusiastic", "voracious", "fervent", "anxious"],
    correctAnswer: 1, // voracious
    score: 1,
    explanation: "A standard collocation for someone who reads extensively is a 'voracious reader'."
  },
  {
    id: 'verb_1_11',
    text: "Choose the correct meaning of the boldened phrase.\nDishonesty is **at a premium** in almost all spheres of public life.",
    options: ["practised openly", "encouraged", "prevalent", "valued highly"],
    correctAnswer: 3, // valued highly
    score: 1,
    explanation: "'At a premium' means highly valued, sought after, or treated as having high worth."
  },
  {
    id: 'verb_1_12',
    text: "Passage Completion: ...pore over books ...(2)... a wide range of interest as...",
    options: ["barring", "containing", "covering", "including"],
    correctAnswer: 2, // covering
    score: 1,
    explanation: "The correct preposition/gerund here is 'covering' a wide range of interest."
  },
  {
    id: 'verb_1_13',
    text: "Passage Completion: ...as ...(3)... he got them.",
    options: ["firmly", "soon", "quickly", "urgently"],
    correctAnswer: 1, // soon
    score: 1,
    explanation: "The phrase 'as soon as' completes the temporal subordinating conjunction."
  },
  {
    id: 'verb_1_14',
    text: "Passage Completion: ...He had ...(4)... a standing order to two bookshops...",
    options: ["intimated", "proclaimed", "given", "offered"],
    correctAnswer: 2, // given
    score: 1,
    explanation: "One 'gives' a standing order to a business or store."
  },
  {
    id: 'verb_1_15',
    text: "Passage Completion: ...standing order to two bookshops ...(5)... city.",
    options: ["in", "inside", "at", "within"],
    correctAnswer: 0, // in
    score: 1,
    explanation: "The standard preposition is 'in' (in the city / in city)."
  }
]

export const codingQuestions = [
  {
    id: 'code_1',
    text: 'Nth Fibonacci Number',
    score: 10,
    description: 'Write a program to calculate the N-th Fibonacci number. The sequence is defined as F(0) = 0, F(1) = 1, and F(N) = F(N-1) + F(N-2) for N > 1. Return/print the final value.',
    inputFormat: 'A single integer N.',
    outputFormat: 'The N-th Fibonacci number.',
    example: 'Input: N = 5\nOutput: 5\n\nInput: N = 10\nOutput: 55',
    templates: {
      python: `def solve(n):
    # Write your Python code here
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

# Test call
print(solve(5))
`,
      cpp: `#include <iostream>
using namespace std;

int solve(int n) {
    // Write your C++ code here
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

int main() {
    cout << solve(5) << endl;
    return 0;
}
`,
      java: `import java.util.*;

public class Solution {
    public static int solve(int n) {
        // Write your Java code here
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }

    public static void main(String[] args) {
        System.out.println(solve(5));
    }
}
`
    }
  },
  {
    id: 'code_2',
    text: 'Anagram Check',
    score: 10,
    description: "Given two strings s1 and s2, check if they are anagrams of each other. Two strings are anagrams if they contain the same characters in any order (e.g. 'listen' and 'silent'). Return true or false.",
    inputFormat: 'Two strings s1 and s2 on separate lines.',
    outputFormat: 'true or false.',
    example: 'Input: s1 = "listen", s2 = "silent"\nOutput: true\n\nInput: s1 = "hello", s2 = "world"\nOutput: false',
    templates: {
      python: `def solve(s1, s2):
    # Write your Python code here
    return sorted(s1) == sorted(s2)

# Test call
print(solve("listen", "silent"))
`,
      cpp: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

bool solve(string s1, string s2) {
    // Write your C++ code here
    sort(s1.begin(), s1.end());
    sort(s2.begin(), s2.end());
    return s1 == s2;
}

int main() {
    cout << (solve("listen", "silent") ? "true" : "false") << endl;
    return 0;
}
`,
      java: `import java.util.*;

public class Solution {
    public static boolean solve(String s1, String s2) {
        // Write your Java code here
        char[] arr1 = s1.toCharArray();
        char[] arr2 = s2.toCharArray();
        Arrays.sort(arr1);
        Arrays.sort(arr2);
        return Arrays.equals(arr1, arr2);
    }

    public static void main(String[] args) {
        System.out.println(solve("listen", "silent") ? "true" : "false");
    }
}
`
    }
  }
]
