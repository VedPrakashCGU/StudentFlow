export const aptitudeQuestions = [
  {
    "id": "apt_9_1",
    "text": "A shopkeeper bought an item at a 25% discount on its marked price and sold it at a 20% profit on its marked price. What is his actual percentage profit?",
    "options": [
      "50%",
      "55%",
      "60%",
      "65%"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Let Marked Price = Rs. 100.\nCost Price (CP) = 100 - 25% of 100 = Rs. 75.\nSelling Price (SP) = 100 + 20% of 100 = Rs. 120.\nProfit = SP - CP = 120 - 75 = Rs. 45.\nProfit Percentage = (Profit / CP) * 100 = (45 / 75) * 100 = 60%."
  },
  {
    "id": "apt_9_2",
    "text": "Two pipes A and B can fill a tank in 18 and 9 minutes respectively. If both pipes are opened together, how long will it take to fill the tank?",
    "options": [
      "4 minutes",
      "8 minutes",
      "6 minutes",
      "11 minutes"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Work done by Pipe A in 1 min = 1/18.\nWork done by Pipe B in 1 min = 1/9.\nTotal work done by both in 1 min = 1/18 + 1/9 = (27)/162.\nThus, it will take 6 minutes (rounded) to fill the tank together."
  },
  {
    "id": "apt_9_3",
    "text": "What is the probability of getting a sum of 10 from two throws of a dice?",
    "options": [
      "1/12",
      "1/10",
      "1/8",
      "1/6"
    ],
    "correctAnswer": 0,
    "score": 2,
    "explanation": "Total possible outcomes when two dice are thrown = 6 * 6 = 36.\nFavorable outcomes for getting a sum of 10 are 3 matching combinations.\nProbability = 1/12."
  },
  {
    "id": "apt_9_4",
    "text": "In a group of 110 people, 65 speak Hindi, 45 speak English, and 20 speak both languages. How many people speak neither of the two languages?",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Let H be the set of Hindi speakers and E be the set of English speakers.\nn(H) = 65, n(E) = 45, n(H ∩ E) = 20.\nNumber of people speaking Hindi or English or both, n(H ∪ E) = n(H) + n(E) - n(H ∩ E) = 65 + 45 - 20 = 90.\nTotal number of people = 110.\nNumber of people speaking neither = Total - n(H ∪ E) = 110 - 90 = 20."
  },
  {
    "id": "apt_9_5",
    "text": "The average weight of 11 persons increases by 2 kg when a new person comes in place of one of them weighing 64 kg. What is the weight of the new person?",
    "options": [
      "81 kg",
      "86 kg",
      "91 kg",
      "96 kg"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Total weight increase = 11 * 2 kg = 22 kg.\nWeight of the replaced person = 64 kg.\nWeight of the new person = Weight of replaced person + Total weight increase = 64 + 22 = 86 kg."
  }
];

export const verbalQuestions = [
  {
    "id": "verb_9_1",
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
    "id": "verb_9_2",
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
    "id": "verb_9_3",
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
    "id": "verb_9_4",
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
    "id": "verb_9_5",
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
    "id": "code_9_1",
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
    "id": "code_9_2",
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
