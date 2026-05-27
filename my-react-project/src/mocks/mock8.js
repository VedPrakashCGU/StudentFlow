export const aptitudeQuestions = [
  {
    "id": "apt_8_1",
    "text": "A shopkeeper bought an item at a 15% discount on its marked price and sold it at a 27.5% profit on its marked price. What is his actual percentage profit?",
    "options": [
      "40%",
      "45%",
      "50%",
      "55%"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Let Marked Price = Rs. 100.\nCost Price (CP) = 100 - 15% of 100 = Rs. 85.\nSelling Price (SP) = 100 + 27.5% of 100 = Rs. 127.5.\nProfit = SP - CP = 127.5 - 85 = Rs. 42.5.\nProfit Percentage = (Profit / CP) * 100 = (42.5 / 85) * 100 = 50%."
  },
  {
    "id": "apt_8_2",
    "text": "Two pipes A and B can fill a tank in 40 and 60 minutes respectively. If both pipes are opened together, how long will it take to fill the tank?",
    "options": [
      "22 minutes",
      "26 minutes",
      "24 minutes",
      "29 minutes"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Work done by Pipe A in 1 min = 1/40.\nWork done by Pipe B in 1 min = 1/60.\nTotal work done by both in 1 min = 1/40 + 1/60 = (100)/2400.\nThus, it will take 24 minutes (rounded) to fill the tank together."
  },
  {
    "id": "apt_8_3",
    "text": "What is the probability of getting a sum of 9 from two throws of a dice?",
    "options": [
      "1/6",
      "1/8",
      "1/9",
      "1/12"
    ],
    "correctAnswer": 2,
    "score": 2,
    "explanation": "Total possible outcomes when two dice are thrown = 6 * 6 = 36.\nFavorable outcomes for getting a sum of 9 are 4 matching combinations.\nProbability = 1/9."
  },
  {
    "id": "apt_8_4",
    "text": "In a group of 95 people, 55 speak Hindi, 35 speak English, and 15 speak both languages. How many people speak neither of the two languages?",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Let H be the set of Hindi speakers and E be the set of English speakers.\nn(H) = 55, n(E) = 35, n(H ∩ E) = 15.\nNumber of people speaking Hindi or English or both, n(H ∪ E) = n(H) + n(E) - n(H ∩ E) = 55 + 35 - 15 = 75.\nTotal number of people = 95.\nNumber of people speaking neither = Total - n(H ∪ E) = 95 - 75 = 20."
  },
  {
    "id": "apt_8_5",
    "text": "The average weight of 15 persons increases by 1.2 kg when a new person comes in place of one of them weighing 72 kg. What is the weight of the new person?",
    "options": [
      "85 kg",
      "90 kg",
      "95 kg",
      "100 kg"
    ],
    "correctAnswer": 1,
    "score": 2,
    "explanation": "Total weight increase = 15 * 1.2 kg = 18 kg.\nWeight of the replaced person = 72 kg.\nWeight of the new person = Weight of replaced person + Total weight increase = 72 + 18 = 90 kg."
  }
];

export const verbalQuestions = [
  {
    "id": "verb_8_1",
    "text": "Select the correct word to fill in the blank:\nThe director was ________ in her critique, describing the film as 'competent' but lacking in artistic vision.",
    "options": [
      "extravagant",
      "measured",
      "antagonistic",
      "flamboyant"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "The sentence contrasts the critique with calling the film 'competent but lacking in artistic vision'. 'Measured' means deliberate or restrained, matching the context perfectly."
  },
  {
    "id": "verb_8_2",
    "text": "Identify the error in the sentence:\n'Neither of the candidates are qualified for the executive leadership position.'",
    "options": [
      "Neither of the",
      "are qualified",
      "for the",
      "No error"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "In formal grammar, 'Neither' is singular and takes a singular verb. Therefore, 'are qualified' should be replaced by 'is qualified'."
  },
  {
    "id": "verb_8_3",
    "text": "Find the synonym of the word: Diligent",
    "options": [
      "Lazy",
      "Careless",
      "Hardworking",
      "Indifferent"
    ],
    "correctAnswer": 2,
    "score": 1,
    "explanation": "Diligent means showing care and conscientiousness in one's work. 'Hardworking' is the correct synonym."
  },
  {
    "id": "verb_8_4",
    "text": "Rearrange the following parts to form a coherent sentence:\nP: for the upcoming event\nQ: the coordinator arranged\nR: that all guests\nS: would receive gifts",
    "options": [
      "QPRS",
      "PRQS",
      "QRSP",
      "QPSR"
    ],
    "correctAnswer": 3,
    "score": 1,
    "explanation": "'The coordinator arranged (Q) for the upcoming event (P) that all guests (R) would receive gifts (S)'. This forms: QPSR."
  },
  {
    "id": "verb_8_5",
    "text": "Choose the option that correctly describes the meaning of the idiom: 'Spill the beans'",
    "options": [
      "To cook food",
      "To reveal a secret prematurely",
      "To make a mess",
      "To drop something"
    ],
    "correctAnswer": 1,
    "score": 1,
    "explanation": "The idiom 'spill the beans' means to disclose confidential information or reveal a secret prematurely."
  }
];

export const codingQuestions = [
  {
    "id": "code_8_1",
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
    "id": "code_8_2",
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
