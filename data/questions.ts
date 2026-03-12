export interface Question {
  id: number;
  type?: 'mcq' | 'code';
  question: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
  startCode?: string;
  testCode?: string;
  description?: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  description: string;
  questionCount: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export const topics: Topic[] = [
  {
    id: "javascript",
    name: "JavaScript",
    icon: "{ }",
    description: "Closures, prototypes, async/await, ES6+ features",
    questionCount: 5,
    difficulty: "Intermediate",
  },
  {
    id: "python",
    name: "Python",
    icon: "🐍",
    description: "Data structures, OOP, decorators, generators",
    questionCount: 5,
    difficulty: "Beginner",
  },
  {
    id: "react",
    name: "React",
    icon: "⚛",
    description: "Hooks, state management, lifecycle, JSX patterns",
    questionCount: 5,
    difficulty: "Intermediate",
  },
  {
    id: "dsa",
    name: "DSA",
    icon: "🌲",
    description: "Arrays, trees, graphs, sorting, dynamic programming",
    questionCount: 5,
    difficulty: "Advanced",
  },
  {
    id: "sql",
    name: "SQL",
    icon: "🗄",
    description: "Joins, subqueries, indexing, normalization",
    questionCount: 5,
    difficulty: "Beginner",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "TS",
    description: "Generics, utility types, type guards, interfaces",
    questionCount: 5,
    difficulty: "Intermediate",
  },
];

export const questionsByTopic: Record<string, Question[]> = {
  javascript: [
    {
      id: 1,
      type: 'mcq',
      question: "What is the output of `typeof null` in JavaScript?",
      options: ["'null'", "'undefined'", "'object'", "'boolean'"],
      correctIndex: 2,
      explanation: "This is a well-known bug in JavaScript. `typeof null` returns 'object' due to how types were originally implemented.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "Which method creates a new array with the results of calling a function for every element?",
      options: ["forEach()", "map()", "filter()", "reduce()"],
      correctIndex: 1,
      explanation: "`.map()` returns a new array with each element transformed by the callback function.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "What does `===` check in JavaScript?",
      options: ["Value only", "Type only", "Value and type", "Reference only"],
      correctIndex: 2,
      explanation: "The strict equality operator `===` checks both value and type without type coercion.",
    },
    {
      id: 4,
      type: 'mcq',
      question: "What is a closure in JavaScript?",
      options: [
        "A function that has no return value",
        "A function with access to its outer scope's variables",
        "A self-invoking function",
        "A function that accepts callbacks",
      ],
      correctIndex: 1,
      explanation: "A closure is a function that retains access to variables from its enclosing lexical scope, even after that scope has finished executing.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "Which keyword declares a block-scoped variable?",
      options: ["var", "let", "function", "global"],
      correctIndex: 1,
      explanation: "`let` (and `const`) declare block-scoped variables, unlike `var` which is function-scoped.",
    },
  ],
  python: [
    {
      id: 1,
      type: 'mcq',
      question: "What is the output of `type([])` in Python?",
      options: ["<class 'tuple'>", "<class 'list'>", "<class 'array'>", "<class 'dict'>"],
      correctIndex: 1,
      explanation: "`[]` creates a list in Python, so `type([])` returns `<class 'list'>`.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "Which keyword is used to define a function in Python?",
      options: ["function", "func", "def", "fn"],
      correctIndex: 2,
      explanation: "Python uses the `def` keyword to define functions.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "What does `len()` return for a dictionary?",
      options: ["Number of values", "Number of key-value pairs", "Total characters", "Memory size"],
      correctIndex: 1,
      explanation: "`len()` on a dictionary returns the number of key-value pairs.",
    },
    {
      id: 4,
      type: 'mcq',
      question: "Which of the following is immutable in Python?",
      options: ["List", "Dictionary", "Set", "Tuple"],
      correctIndex: 3,
      explanation: "Tuples are immutable sequences in Python — once created, they cannot be modified.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "What does `//` operator do in Python?",
      options: ["Comment", "Regular division", "Floor division", "Modulo"],
      correctIndex: 2,
      explanation: "The `//` operator performs floor division, returning the largest integer less than or equal to the result.",
    },
  ],
  react: [
    {
      id: 1,
      type: 'mcq',
      question: "What hook is used to manage state in a functional component?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      correctIndex: 1,
      explanation: "`useState` is the primary hook for adding state to functional components.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "What is the virtual DOM?",
      options: [
        "The actual browser DOM",
        "A lightweight copy of the real DOM",
        "A CSS rendering engine",
        "A server-side template",
      ],
      correctIndex: 1,
      explanation: "The virtual DOM is a lightweight JavaScript representation of the real DOM that React uses for efficient updates.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "Which hook runs after every render by default?",
      options: ["useState", "useMemo", "useEffect", "useCallback"],
      correctIndex: 2,
      explanation: "`useEffect` runs after every render by default, unless a dependency array is provided.",
    },
    {
      id: 4,
      type: 'mcq',
      question: "What is JSX?",
      options: [
        "A JavaScript library",
        "A syntax extension for JavaScript",
        "A CSS preprocessor",
        "A testing framework",
      ],
      correctIndex: 1,
      explanation: "JSX is a syntax extension that lets you write HTML-like code in JavaScript, which React transforms into function calls.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "How do you pass data from parent to child component?",
      options: ["State", "Props", "Context only", "Redux only"],
      correctIndex: 1,
      explanation: "Props (properties) are the primary way to pass data from a parent component to a child component.",
    },
    {
      id: 6,
      type: 'code',
      question: "Create a Counter Component",
      description: "Create a simple counter component that displays a count and has two buttons: one to increment and one to decrement the count.",
      startCode: `import React, { useState } from 'react';

export default function App() {
  return (
    <div>
      <h1>Counter</h1>
      <p data-testid="count">0</p>
      <button>Increment</button>
      <button>Decrement</button>
    </div>
  );
}`,
      testCode: `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import App from './App';

test('increments and decrements count', () => {
  render(<App />);
  const count = screen.getByTestId('count');
  const incrementBtn = screen.getByText('Increment');
  const decrementBtn = screen.getByText('Decrement');

  expect(count.textContent).toBe('0');

  fireEvent.click(incrementBtn);
  expect(count.textContent).toBe('1');

  fireEvent.click(decrementBtn);
  expect(count.textContent).toBe('0');
});`
    }
  ],
  dsa: [
    {
      id: 1,
      type: 'mcq',
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      correctIndex: 1,
      explanation: "Binary search divides the search space in half each step, giving O(log n) time complexity.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "Which data structure uses FIFO ordering?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctIndex: 1,
      explanation: "A Queue follows First-In-First-Out (FIFO) ordering.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "What is the worst-case time complexity of quicksort?",
      options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
      correctIndex: 2,
      explanation: "Quicksort's worst case is O(n²) when the pivot selection is poor (e.g., already sorted array with first element as pivot).",
    },
    {
      id: 4,
      type: 'mcq',
      question: "Which traversal visits the root node first?",
      options: ["Inorder", "Preorder", "Postorder", "Level-order"],
      correctIndex: 1,
      explanation: "Preorder traversal visits: Root → Left → Right.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "A hash table provides average-case _____ lookup time.",
      options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
      correctIndex: 2,
      explanation: "Hash tables provide O(1) average-case lookup using a hash function to compute the index.",
    },
  ],
  sql: [
    {
      id: 1,
      type: 'mcq',
      question: "Which SQL clause is used to filter rows?",
      options: ["SELECT", "WHERE", "GROUP BY", "ORDER BY"],
      correctIndex: 1,
      explanation: "The `WHERE` clause filters rows based on a specified condition.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "What type of JOIN returns all rows from both tables?",
      options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"],
      correctIndex: 3,
      explanation: "FULL OUTER JOIN returns all rows from both tables, with NULLs where there's no match.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "Which function counts the number of rows?",
      options: ["SUM()", "COUNT()", "AVG()", "TOTAL()"],
      correctIndex: 1,
      explanation: "`COUNT()` returns the number of rows that match a specified condition.",
    },
    {
      id: 4,
      type: 'mcq',
      question: "What does `DISTINCT` do in a SELECT statement?",
      options: ["Sorts results", "Removes duplicate rows", "Limits results", "Groups rows"],
      correctIndex: 1,
      explanation: "`DISTINCT` removes duplicate rows from the result set.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "Which constraint ensures unique values in a column?",
      options: ["NOT NULL", "CHECK", "UNIQUE", "DEFAULT"],
      correctIndex: 2,
      explanation: "The `UNIQUE` constraint ensures all values in a column are different.",
    },
  ],
  typescript: [
    {
      id: 1,
      type: 'mcq',
      question: "What is the `any` type in TypeScript?",
      options: [
        "A type that only accepts strings",
        "A type that disables type checking",
        "A type for arrays",
        "A type for null values",
      ],
      correctIndex: 1,
      explanation: "`any` opts out of type checking entirely, allowing any value to be assigned.",
    },
    {
      id: 2,
      type: 'mcq',
      question: "What is the difference between `interface` and `type`?",
      options: [
        "No difference",
        "Interfaces can be extended, types cannot",
        "Types can represent unions, interfaces cannot",
        "Interfaces are faster",
      ],
      correctIndex: 2,
      explanation: "`type` aliases can represent unions, intersections, and mapped types that interfaces cannot directly express.",
    },
    {
      id: 3,
      type: 'mcq',
      question: "What does `Partial<T>` do?",
      options: [
        "Makes all properties required",
        "Makes all properties optional",
        "Removes all properties",
        "Makes properties readonly",
      ],
      correctIndex: 1,
      explanation: "`Partial<T>` constructs a type with all properties of T set to optional.",
    },
    {
      id: 4,
      type: 'mcq',
      question: "What is a generic in TypeScript?",
      options: [
        "A default export",
        "A reusable type parameter",
        "A global variable",
        "An error handler",
      ],
      correctIndex: 1,
      explanation: "Generics allow you to create reusable components that work with multiple types while maintaining type safety.",
    },
    {
      id: 5,
      type: 'mcq',
      question: "What does the `readonly` modifier do?",
      options: [
        "Makes property writable",
        "Makes property deletable",
        "Prevents property reassignment",
        "Makes property nullable",
      ],
      correctIndex: 2,
      explanation: "`readonly` prevents a property from being reassigned after initialization.",
    },
  ],
};
