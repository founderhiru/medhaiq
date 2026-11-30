// Module 2 — Python Foundations (weeks 2-3). DRAFT: pending subject-matter review.
module.exports = {
  key: 'python_foundations',
  title: 'Python Foundations',
  weeks: 2,
  status: 'draft',
  summary: 'The Python you need for data and AI work: core types, functions, errors and working with data files.',
  objectives: [
    'Write Python using variables, core data types, loops and conditions.',
    'Structure code with functions, modules and error handling.',
    'Load and filter tabular data with pandas.',
  ],
  lessons: [
    {
      key: 'python-basics', title: 'Variables, types and control flow', minutes: 20, status: 'draft',
      objectives: ['Use numbers, strings, lists and dictionaries.', 'Write loops and conditions.'],
      blocks: [
        { t: 'p', x: 'Python is dynamically typed: a variable takes the type of the value assigned to it. The core types you will use daily are int, float, str, bool, list (an ordered, changeable sequence), dict (key-value pairs) and tuple (an ordered, unchangeable sequence).' },
        { t: 'code', x: "marks = [72, 85, 91, 64]\nstudent = {'name': 'Asha', 'year': 2027}\n\nfor m in marks:\n    if m >= 80:\n        print(m, 'distinction')\n    else:\n        print(m, 'pass')\n\nprint(student['name'])      # Asha\nprint(student.get('city'))  # None, no error" },
        { t: 'p', x: 'Indexing starts at 0. Slicing takes a start (included) and an end (excluded): for s = "MedhaIQ", s[1:4] gives "edh". Use dict.get(key, default) when a key might be missing, rather than risking a KeyError.' },
        { t: 'note', x: 'Lists are mutable: if y = x and you change y in place, x changes too, because both names point to the same list. Use x.copy() when you need an independent copy.' },
      ],
      sources: ['python_tutorial'],
    },
    {
      key: 'python-functions-errors', title: 'Functions, modules and errors', minutes: 20, status: 'draft',
      objectives: ['Define functions with parameters and return values.', 'Handle errors with try and except.'],
      blocks: [
        { t: 'p', x: 'A function packages reusable logic. Give it a clear name, keep it focused on one job, and return a value rather than only printing. Modules let you split code across files and import it with import statements. Use a virtual environment (python -m venv .venv) so each project has its own packages.' },
        { t: 'code', x: "def average(values):\n    if not values:\n        raise ValueError('values must not be empty')\n    return sum(values) / len(values)\n\ntry:\n    print(average([]))\nexcept ValueError as err:\n    print('Could not compute:', err)" },
        { t: 'p', x: 'The code in an except block runs only if the matching error is raised in the try block. Catch specific errors (ValueError, KeyError, FileNotFoundError) rather than a bare except, so real bugs are not hidden.' },
      ],
      sources: ['python_tutorial'],
    },
    {
      key: 'python-data', title: 'Working with data: comprehensions, files, NumPy and pandas', minutes: 25, status: 'draft',
      objectives: ['Use list comprehensions and read JSON.', 'Load a CSV and filter rows with pandas.'],
      blocks: [
        { t: 'p', x: 'A list comprehension builds a list in one line: [x * x for x in range(4)] produces [0, 1, 4, 9]. JSON, the format most web services use, maps neatly onto Python dicts and lists through the json module.' },
        { t: 'code', x: "import json\nwith open('students.json') as f:\n    students = json.load(f)\n\nnames = [s['name'] for s in students if s['year'] == 2027]" },
        { t: 'p', x: 'NumPy provides fast arrays for numerical work. pandas builds on it with the DataFrame, a table of rows and columns that is the standard tool for cleaning and exploring data.' },
        { t: 'code', x: "import pandas as pd\n\ndf = pd.read_csv('marks.csv')\nhigh = df[df['score'] >= 80]\nprint(high['score'].mean())\nprint(df.groupby('branch')['score'].mean())" },
        { t: 'note', x: 'Always look at the data first: df.head(), df.info() and df.describe() show the columns, types, missing values and ranges, and catch problems before they reach a model.' },
      ],
      sources: ['python_tutorial', 'pandas_start', 'numpy_quickstart'],
    },
  ],
  quiz: [
    {
      id: 'm2q1', lesson: 'python-basics',
      prompt: "What does this code print?\n\ns = 'MedhaIQ'\nprint(s[1:4])",
      options: [
        { id: 'a', text: 'Med' }, { id: 'b', text: 'edh' }, { id: 'c', text: 'edha' }, { id: 'd', text: 'Medh' },
      ],
      correct: 'b',
      explanation: 'Indexing starts at 0, so index 1 is "e". A slice includes the start and excludes the end, giving characters at positions 1, 2 and 3: "edh".',
    },
    {
      id: 'm2q2', lesson: 'python-basics',
      prompt: "What is the value of d.get('b', 0) when d = {'a': 1}?",
      options: [
        { id: 'a', text: 'It raises a KeyError' }, { id: 'b', text: 'None' }, { id: 'c', text: '0' }, { id: 'd', text: '1' },
      ],
      correct: 'c',
      explanation: 'dict.get returns the default value (here 0) when the key is missing, instead of raising a KeyError.',
    },
    {
      id: 'm2q3', lesson: 'python-data',
      prompt: 'What does [x * x for x in range(4)] evaluate to?',
      options: [
        { id: 'a', text: '[0, 1, 4, 9]' }, { id: 'b', text: '[1, 4, 9, 16]' }, { id: 'c', text: '[0, 2, 4, 6]' }, { id: 'd', text: '[0, 1, 2, 3]' },
      ],
      correct: 'a',
      explanation: 'range(4) yields 0, 1, 2, 3, and each value is squared: 0, 1, 4, 9.',
    },
    {
      id: 'm2q4', lesson: 'python-functions-errors',
      prompt: 'When does the code inside an except ValueError block run?',
      options: [
        { id: 'a', text: 'Always, after the try block' },
        { id: 'b', text: 'Only if a ValueError is raised in the try block' },
        { id: 'c', text: 'Only if the try block finishes without errors' },
        { id: 'd', text: 'Never, unless the program is restarted' },
      ],
      correct: 'b',
      explanation: 'An except block handles a matching exception raised inside the try block. If nothing is raised, it is skipped.',
    },
  ],
  exercises: [
    {
      key: 'm2-ex1', title: 'Marks summary function',
      brief: 'Write a Python function that takes a list of marks and returns the average and the top three marks. It should raise a clear error for an empty list. Test it with at least two inputs.',
      deliverable: 'Your code, plus the output of your test runs. A link to a GitHub gist or repository is ideal.',
    },
  ],
};
