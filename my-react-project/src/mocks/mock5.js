export const aptitudeQuestions = [
  {
    "id": "apt_5_1",
    "text": "A shopkeeper bought an item at a 30% discount on its marked price and sold it at a 26% profit on its marked price. What is his actual percentage profit?",
    "options": [
      "70%",
      "75%",
      "80%",
      "85%"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Let Marked Price = Rs. 100.\nCost Price (CP) = 100 - 30% of 100 = Rs. 70.\nSelling Price (SP) = 100 + 26% of 100 = Rs. 126.\nProfit = SP - CP = 126 - 70 = Rs. 56.\nProfit Percentage = (Profit / CP) * 100 = (56 / 70) * 100 = 80%."
  },
  {
    "id": "apt_5_2",
    "text": "Two pipes A and B can fill a tank in 30 and 60 minutes respectively. If both pipes are opened together, how long will it take to fill the tank?",
    "options": [
      "18 minutes",
      "22 minutes",
      "20 minutes",
      "25 minutes"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Work done by Pipe A in 1 min = 1/30.\nWork done by Pipe B in 1 min = 1/60.\nTotal work done by both in 1 min = 1/30 + 1/60 = (90)/1800.\nThus, it will take 20 minutes (rounded) to fill the tank together."
  },
  {
    "id": "apt_5_3",
    "text": "What is the probability of getting a sum of 11 from two throws of a dice?",
    "options": [
      "1/12",
      "1/18",
      "1/9",
      "1/36"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Total possible outcomes when two dice are thrown = 6 * 6 = 36.\nFavorable outcomes for getting a sum of 11 are 2 matching combinations.\nProbability = 1/18."
  },
  {
    "id": "apt_5_4",
    "text": "In a group of 150 people, 90 speak Hindi, 60 speak English, and 30 speak both languages. How many people speak neither of the two languages?",
    "options": [
      "25",
      "30",
      "35",
      "40"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Let H be the set of Hindi speakers and E be the set of English speakers.\nn(H) = 90, n(E) = 60, n(H ∩ E) = 30.\nNumber of people speaking Hindi or English or both, n(H ∪ E) = n(H) + n(E) - n(H ∩ E) = 90 + 60 - 30 = 120.\nTotal number of people = 150.\nNumber of people speaking neither = Total - n(H ∪ E) = 150 - 120 = 30."
  },
  {
    "id": "apt_5_5",
    "text": "The average weight of 5 persons increases by 4 kg when a new person comes in place of one of them weighing 55 kg. What is the weight of the new person?",
    "options": [
      "70 kg",
      "75 kg",
      "80 kg",
      "85 kg"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Total weight increase = 5 * 4 kg = 20 kg.\nWeight of the replaced person = 55 kg.\nWeight of the new person = Weight of replaced person + Total weight increase = 55 + 20 = 75 kg."
  }
];

export const verbalQuestions = [
  {
    "id": "verb_5_1",
    "text": "Select the correct word to fill in the blank:\nThe manager was ________ in his praise, calling the team's achievement 'satisfactory' but nothing extraordinary.",
    "options": [
      "effusive",
      "temperate",
      "hostile",
      "critical"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "The sentence contrasts the praise with calling it 'satisfactory but nothing extraordinary'. 'Temperate' means moderate or showing self-restraint, which fits perfectly here."
  },
  {
    "id": "verb_5_2",
    "text": "Identify the error in the sentence:\n'None of the students have completed their assignments before the deadline.'",
    "options": [
      "None of the",
      "have completed",
      "their assignments",
      "No error"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "In formal grammar, 'None' is singular and takes a singular verb. Therefore, 'have completed' should be replaced by 'has completed'."
  },
  {
    "id": "verb_5_3",
    "text": "Find the synonym of the word: Prudent",
    "options": [
      "Reckless",
      "Wise",
      "Indiscreet",
      "Impulsive"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "Prudent means showing care and thought for the future; acting with wisdom. 'Wise' is the correct synonym."
  },
  {
    "id": "verb_5_4",
    "text": "Rearrange the following parts to form a coherent sentence:\nP: in his research findings\nQ: the scientist demonstrated\nR: that climate change\nS: is accelerating rapidly",
    "options": [
      "QPRS",
      "PRQS",
      "QRSP",
      "QPSR"
    ],
    "correctAnswer": 3,
    "score": 1,
    "explanation": "'The scientist demonstrated (Q) in his research findings (P) that climate change (R) is accelerating rapidly (S)'. This forms: QPSR."
  },
  {
    "id": "verb_5_5",
    "text": "Choose the option that correctly describes the meaning of the idiom: 'Bite the bullet'",
    "options": [
      "To start a fight",
      "To face a difficult situation with courage",
      "To eat something hard",
      "To make a mistake"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "The idiom 'bite the bullet' means to endure a painful or otherwise difficult situation that is seen as unavoidable."
  }
];

export const codingQuestions = [
  {
    "id": "code_5_1",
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
    "id": "code_5_2",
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
