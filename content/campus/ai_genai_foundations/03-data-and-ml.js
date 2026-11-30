// Module 3 — Data and Machine Learning (weeks 4-5). DRAFT: pending subject-matter review.
module.exports = {
  key: 'data_and_ml',
  title: 'Data and Machine Learning',
  weeks: 2,
  status: 'draft',
  summary: 'Preparing data, training common models and evaluating them honestly with scikit-learn.',
  objectives: [
    'Prepare data for modelling without leaking information.',
    'Explain how common models are trained and why they overfit.',
    'Choose and interpret evaluation metrics, including for imbalanced data.',
  ],
  lessons: [
    {
      key: 'data-preparation', title: 'Preparing data', minutes: 20, status: 'draft',
      objectives: ['Handle missing values and categorical features.', 'Avoid data leakage when scaling and splitting.'],
      blocks: [
        { t: 'p', x: 'Models need numeric, consistent input. Typical preparation steps are handling missing values (drop rows, or fill with the median or a placeholder), encoding categories as numbers (for example one-hot encoding), and scaling numeric features so that no single feature dominates only because of its units.' },
        { t: 'p', x: 'The key rule: anything learned from data, such as a scaler’s mean or a median used to fill gaps, must be learned from the training set only and then applied to validation and test data. Fitting a scaler on the whole dataset before splitting leaks information from the test set into training.' },
        { t: 'code', x: "from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y)\n\nscaler = StandardScaler().fit(X_train)   # learn from train only\nX_train = scaler.transform(X_train)\nX_test = scaler.transform(X_test)" },
        { t: 'note', x: 'scikit-learn Pipelines bundle preprocessing and the model together, which prevents this class of mistake automatically, including during cross-validation.' },
      ],
      sources: ['sklearn_guide', 'google_mlcc'],
    },
    {
      key: 'models-and-training', title: 'Common models and how they learn', minutes: 25, status: 'draft',
      objectives: ['Describe linear/logistic regression and decision trees.', 'Explain loss, gradient descent and overfitting.'],
      blocks: [
        { t: 'p', x: 'Linear regression predicts a number as a weighted sum of features. Logistic regression uses a similar idea to predict the probability of a class. Decision trees split the data with a series of questions, and ensembles such as random forests combine many trees for better accuracy and stability.' },
        { t: 'p', x: 'Training means adjusting the model’s parameters to reduce a loss function, a number that measures how wrong the predictions are. Gradient descent does this by repeatedly nudging each parameter in the direction that lowers the loss, in steps controlled by the learning rate.' },
        { t: 'p', x: 'Overfitting happens when a model fits noise in the training data and then performs poorly on new data. Remedies include collecting more data, simplifying the model, limiting tree depth, and regularisation, which penalises overly complex models.' },
        { t: 'ul', x: [
          'High error on both training and validation data suggests underfitting: the model is too simple.',
          'Low training error but high validation error suggests overfitting.',
          'Always compare against a simple baseline before trusting a complex model.',
        ] },
      ],
      sources: ['sklearn_guide', 'google_mlcc'],
    },
    {
      key: 'evaluating-models', title: 'Evaluating models', minutes: 25, status: 'draft',
      objectives: ['Compute and interpret precision, recall and F1.', 'Explain why accuracy misleads on imbalanced data.'],
      blocks: [
        { t: 'p', x: 'A confusion matrix counts true positives (TP), false positives (FP), true negatives (TN) and false negatives (FN). From it: precision = TP / (TP + FP), which answers "when the model says positive, how often is it right?"; recall = TP / (TP + FN), which answers "of all real positives, how many did the model find?"; F1 is the harmonic mean of the two.' },
        { t: 'p', x: 'Accuracy can be badly misleading when classes are imbalanced. If 99 in 100 transactions are legitimate, a model that always predicts "legitimate" is 99 percent accurate and catches no fraud at all. In such cases look at precision, recall and the confusion matrix.' },
        { t: 'code', x: "from sklearn.metrics import classification_report\nfrom sklearn.linear_model import LogisticRegression\n\nmodel = LogisticRegression(max_iter=1000).fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test)))" },
        { t: 'note', x: 'Which metric matters depends on the cost of each error type. Missing a disease (false negative) and flagging a healthy person (false positive) have very different consequences, so choose the metric before you build the model.' },
      ],
      sources: ['sklearn_guide', 'google_mlcc'],
    },
  ],
  quiz: [
    {
      id: 'm3q1', lesson: 'evaluating-models',
      prompt: 'Which formula defines precision?',
      options: [
        { id: 'a', text: 'TP / (TP + FN)' }, { id: 'b', text: 'TP / (TP + FP)' }, { id: 'c', text: '(TP + TN) / all examples' }, { id: 'd', text: 'TN / (TN + FP)' },
      ],
      correct: 'b',
      explanation: 'Precision is the share of positive predictions that are actually positive: TP / (TP + FP). TP / (TP + FN) is recall, and (TP + TN) / all is accuracy.',
    },
    {
      id: 'm3q2', lesson: 'evaluating-models',
      prompt: 'In a dataset where 99% of cases are negative, a model that always predicts negative has what accuracy?',
      options: [
        { id: 'a', text: 'About 50%' }, { id: 'b', text: 'About 1%' }, { id: 'c', text: 'About 99%, yet it finds no positive cases' }, { id: 'd', text: '0%' },
      ],
      correct: 'c',
      explanation: 'It is right on every negative case, so accuracy is about 99 percent, but recall for the positive class is zero. This is why accuracy alone misleads on imbalanced data.',
    },
    {
      id: 'm3q3', lesson: 'data-preparation',
      prompt: 'Which approach to feature scaling avoids data leakage?',
      options: [
        { id: 'a', text: 'Fit the scaler on the full dataset, then split' },
        { id: 'b', text: 'Fit the scaler on the test set only' },
        { id: 'c', text: 'Fit the scaler on the training set, then apply it to the test set' },
        { id: 'd', text: 'Never scale features' },
      ],
      correct: 'c',
      explanation: 'Scaling statistics must be learned from training data only. Fitting on the full dataset lets information from the test set influence training.',
    },
    {
      id: 'm3q4', lesson: 'models-and-training',
      prompt: 'A model has very low training error but high validation error. What is the most likely problem, and a sensible remedy?',
      options: [
        { id: 'a', text: 'Underfitting; make the model more complex' },
        { id: 'b', text: 'Overfitting; simplify the model or add regularisation' },
        { id: 'c', text: 'Data leakage; use more features' },
        { id: 'd', text: 'Nothing is wrong; this is expected' },
      ],
      correct: 'b',
      explanation: 'A large gap between training and validation error signals overfitting. Simplifying the model, adding regularisation or collecting more data usually helps.',
    },
  ],
  exercises: [
    {
      key: 'm3-ex1', title: 'Baseline versus model on a public dataset',
      brief: 'Using scikit-learn’s built-in breast cancer dataset, split the data, train a baseline (for example, always predicting the majority class) and a logistic regression model. Report precision and recall for both and explain which error type matters most for this problem.',
      deliverable: 'Your notebook or script, the metrics table and a short written interpretation (about 150 words).',
    },
  ],
};
