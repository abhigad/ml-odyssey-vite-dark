export const mlConcepts = [
  {
    id: "1",
    title: "Linear Regression",
    category: "Supervised",
    description: "Linear Regression \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `import numpy as np
from sklearn.linear_model import LinearRegression
X = np.array([[1],[2],[3],[4],[5]])
y = np.array([2,4,6,8,10])
model = LinearRegression().fit(X,y)
print('coef=', model.coef_[0], 'intercept=', model.intercept_)
print('pred for 6 ->', model.predict([[6]])[0])`
  },
  {
    id: "2",
    title: "Logistic Regression",
    category: "Unsupervised",
    description: "Logistic Regression \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `import numpy as np
from sklearn.linear_model import LogisticRegression
X = np.array([[0.1],[0.5],[1.0],[1.5],[2.0]])
y = np.array([0,0,0,1,1])
model = LogisticRegression().fit(X,y)
print('probs:', model.predict_proba([[0.2],[1.8]]))
print('pred:', model.predict([[0.2],[1.8]]))`
  },
  {
    id: "3",
    title: "Decision Trees",
    category: "Reinforcement",
    description: "Decision Trees \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `from sklearn.tree import DecisionTreeClassifier
X = [[0,0],[1,1],[1,0],[0,1]]
y = [0,1,1,0]
clf = DecisionTreeClassifier().fit(X,y)
print('predict [1,0]:', clf.predict([[1,0]])[0])`
  },
  {
    id: "4",
    title: "Random Forests",
    category: "Neural",
    description: "Random Forests \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Random Forests: try full examples in a full Python environment')`
  },
  {
    id: "5",
    title: "Gradient Boosting Machines",
    category: "Supervised",
    description: "Gradient Boosting Machines \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Gradient Boosting Machines: try full examples in a full Python environment')`
  },
  {
    id: "6",
    title: "Support Vector Machines",
    category: "Unsupervised",
    description: "Support Vector Machines \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Support Vector Machines: try full examples in a full Python environment')`
  },
  {
    id: "7",
    title: "K-Nearest Neighbors",
    category: "Reinforcement",
    description: "K-Nearest Neighbors \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for K-Nearest Neighbors: try full examples in a full Python environment')`
  },
  {
    id: "8",
    title: "K-Means Clustering",
    category: "Neural",
    description: "K-Means Clustering \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `import numpy as np
from sklearn.cluster import KMeans
X = np.array([[1,2],[1,4],[1,0],[10,2],[10,4],[10,0]])
kmeans = KMeans(n_clusters=2, random_state=0).fit(X)
print('centers:', kmeans.cluster_centers_)
print('labels:', kmeans.labels_)`
  },
  {
    id: "9",
    title: "Hierarchical Clustering",
    category: "Supervised",
    description: "Hierarchical Clustering \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Hierarchical Clustering: try full examples in a full Python environment')`
  },
  {
    id: "10",
    title: "Principal Component Analysis",
    category: "Unsupervised",
    description: "Principal Component Analysis \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Principal Component Analysis: try full examples in a full Python environment')`
  },
  {
    id: "11",
    title: "t-SNE",
    category: "Reinforcement",
    description: "t-SNE \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for t-SNE: try full examples in a full Python environment')`
  },
  {
    id: "12",
    title: "DBSCAN",
    category: "Neural",
    description: "DBSCAN \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for DBSCAN: try full examples in a full Python environment')`
  },
  {
    id: "13",
    title: "Gaussian Mixture Models",
    category: "Supervised",
    description: "Gaussian Mixture Models \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Gaussian Mixture Models: try full examples in a full Python environment')`
  },
  {
    id: "14",
    title: "Naive Bayes",
    category: "Unsupervised",
    description: "Naive Bayes \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Naive Bayes: try full examples in a full Python environment')`
  },
  {
    id: "15",
    title: "Ensemble Methods",
    category: "Reinforcement",
    description: "Ensemble Methods \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Ensemble Methods: try full examples in a full Python environment')`
  },
  {
    id: "16",
    title: "AdaBoost",
    category: "Neural",
    description: "AdaBoost \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for AdaBoost: try full examples in a full Python environment')`
  },
  {
    id: "17",
    title: "XGBoost",
    category: "Supervised",
    description: "XGBoost \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for XGBoost: try full examples in a full Python environment')`
  },
  {
    id: "18",
    title: "LightGBM",
    category: "Unsupervised",
    description: "LightGBM \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for LightGBM: try full examples in a full Python environment')`
  },
  {
    id: "19",
    title: "CatBoost",
    category: "Reinforcement",
    description: "CatBoost \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for CatBoost: try full examples in a full Python environment')`
  },
  {
    id: "20",
    title: "Regularization (L1/L2)",
    category: "Neural",
    description: "Regularization (L1/L2) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Regularization (L1/L2): try full examples in a full Python environment')`
  },
  {
    id: "21",
    title: "Bias-Variance Tradeoff",
    category: "Supervised",
    description: "Bias-Variance Tradeoff \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Bias-Variance Tradeoff: try full examples in a full Python environment')`
  },
  {
    id: "22",
    title: "Cross-Validation",
    category: "Unsupervised",
    description: "Cross-Validation \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Cross-Validation: try full examples in a full Python environment')`
  },
  {
    id: "23",
    title: "Hyperparameter Tuning",
    category: "Reinforcement",
    description: "Hyperparameter Tuning \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Hyperparameter Tuning: try full examples in a full Python environment')`
  },
  {
    id: "24",
    title: "Grid Search",
    category: "Neural",
    description: "Grid Search \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Grid Search: try full examples in a full Python environment')`
  },
  {
    id: "25",
    title: "Random Search",
    category: "Supervised",
    description: "Random Search \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Random Search: try full examples in a full Python environment')`
  },
  {
    id: "26",
    title: "Bayesian Optimization",
    category: "Unsupervised",
    description: "Bayesian Optimization \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Bayesian Optimization: try full examples in a full Python environment')`
  },
  {
    id: "27",
    title: "Feature Engineering",
    category: "Reinforcement",
    description: "Feature Engineering \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Feature Engineering: try full examples in a full Python environment')`
  },
  {
    id: "28",
    title: "Feature Selection",
    category: "Neural",
    description: "Feature Selection \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Feature Selection: try full examples in a full Python environment')`
  },
  {
    id: "29",
    title: "One-Hot Encoding",
    category: "Supervised",
    description: "One-Hot Encoding \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for One-Hot Encoding: try full examples in a full Python environment')`
  },
  {
    id: "30",
    title: "Label Encoding",
    category: "Unsupervised",
    description: "Label Encoding \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Label Encoding: try full examples in a full Python environment')`
  },
  {
    id: "31",
    title: "Imputation",
    category: "Reinforcement",
    description: "Imputation \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Imputation: try full examples in a full Python environment')`
  },
  {
    id: "32",
    title: "Scaling and Normalization",
    category: "Neural",
    description: "Scaling and Normalization \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Scaling and Normalization: try full examples in a full Python environment')`
  },
  {
    id: "33",
    title: "Dimensionality Reduction",
    category: "Supervised",
    description: "Dimensionality Reduction \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Dimensionality Reduction: try full examples in a full Python environment')`
  },
  {
    id: "34",
    title: "Feature Hashing",
    category: "Unsupervised",
    description: "Feature Hashing \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Feature Hashing: try full examples in a full Python environment')`
  },
  {
    id: "35",
    title: "Time Series Forecasting",
    category: "Reinforcement",
    description: "Time Series Forecasting \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Time Series Forecasting: try full examples in a full Python environment')`
  },
  {
    id: "36",
    title: "ARIMA",
    category: "Neural",
    description: "ARIMA \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for ARIMA: try full examples in a full Python environment')`
  },
  {
    id: "37",
    title: "SARIMA",
    category: "Supervised",
    description: "SARIMA \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for SARIMA: try full examples in a full Python environment')`
  },
  {
    id: "38",
    title: "Prophet Model",
    category: "Unsupervised",
    description: "Prophet Model \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Prophet Model: try full examples in a full Python environment')`
  },
  {
    id: "39",
    title: "Recurrent Neural Networks (RNN)",
    category: "Reinforcement",
    description: "Recurrent Neural Networks (RNN) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Recurrent Neural Networks (RNN): try full examples in a full Python environment')`
  },
  {
    id: "40",
    title: "LSTM",
    category: "Neural",
    description: "LSTM \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for LSTM: try full examples in a full Python environment')`
  },
  {
    id: "41",
    title: "GRU",
    category: "Supervised",
    description: "GRU \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for GRU: try full examples in a full Python environment')`
  },
  {
    id: "42",
    title: "Convolutional Neural Networks (CNN)",
    category: "Unsupervised",
    description: "Convolutional Neural Networks (CNN) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Convolutional Neural Networks (CNN): try full examples in a full Python environment')`
  },
  {
    id: "43",
    title: "Transfer Learning",
    category: "Reinforcement",
    description: "Transfer Learning \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Transfer Learning: try full examples in a full Python environment')`
  },
  {
    id: "44",
    title: "Data Augmentation",
    category: "Neural",
    description: "Data Augmentation \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Data Augmentation: try full examples in a full Python environment')`
  },
  {
    id: "45",
    title: "Activation Functions",
    category: "Supervised",
    description: "Activation Functions \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Activation Functions: try full examples in a full Python environment')`
  },
  {
    id: "46",
    title: "Backpropagation",
    category: "Unsupervised",
    description: "Backpropagation \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Backpropagation: try full examples in a full Python environment')`
  },
  {
    id: "47",
    title: "Gradient Descent",
    category: "Reinforcement",
    description: "Gradient Descent \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Gradient Descent: try full examples in a full Python environment')`
  },
  {
    id: "48",
    title: "Stochastic Gradient Descent",
    category: "Neural",
    description: "Stochastic Gradient Descent \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Stochastic Gradient Descent: try full examples in a full Python environment')`
  },
  {
    id: "49",
    title: "Adam Optimizer",
    category: "Supervised",
    description: "Adam Optimizer \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Adam Optimizer: try full examples in a full Python environment')`
  },
  {
    id: "50",
    title: "Batch Normalization",
    category: "Unsupervised",
    description: "Batch Normalization \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Batch Normalization: try full examples in a full Python environment')`
  },
  {
    id: "51",
    title: "Dropout",
    category: "Reinforcement",
    description: "Dropout \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Dropout: try full examples in a full Python environment')`
  },
  {
    id: "52",
    title: "Initialization Methods",
    category: "Neural",
    description: "Initialization Methods \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Initialization Methods: try full examples in a full Python environment')`
  },
  {
    id: "53",
    title: "Autoencoders",
    category: "Supervised",
    description: "Autoencoders \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Autoencoders: try full examples in a full Python environment')`
  },
  {
    id: "54",
    title: "Variational Autoencoders (VAE)",
    category: "Unsupervised",
    description: "Variational Autoencoders (VAE) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Variational Autoencoders (VAE): try full examples in a full Python environment')`
  },
  {
    id: "55",
    title: "Generative Adversarial Networks (GANs)",
    category: "Reinforcement",
    description: "Generative Adversarial Networks (GANs) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Generative Adversarial Networks (GANs): try full examples in a full Python environment')`
  },
  {
    id: "56",
    title: "Reinforcement Learning Basics",
    category: "Neural",
    description: "Reinforcement Learning Basics \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Reinforcement Learning Basics: try full examples in a full Python environment')`
  },
  {
    id: "57",
    title: "Q-Learning",
    category: "Supervised",
    description: "Q-Learning \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Q-Learning: try full examples in a full Python environment')`
  },
  {
    id: "58",
    title: "Deep Q-Networks (DQN)",
    category: "Unsupervised",
    description: "Deep Q-Networks (DQN) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Deep Q-Networks (DQN): try full examples in a full Python environment')`
  },
  {
    id: "59",
    title: "Policy Gradients",
    category: "Reinforcement",
    description: "Policy Gradients \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Policy Gradients: try full examples in a full Python environment')`
  },
  {
    id: "60",
    title: "Actor-Critic Methods",
    category: "Neural",
    description: "Actor-Critic Methods \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Actor-Critic Methods: try full examples in a full Python environment')`
  },
  {
    id: "61",
    title: "PPO (Proximal Policy Optimization)",
    category: "Supervised",
    description: "PPO (Proximal Policy Optimization) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for PPO (Proximal Policy Optimization): try full examples in a full Python environment')`
  },
  {
    id: "62",
    title: "Model-Based RL",
    category: "Unsupervised",
    description: "Model-Based RL \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Model-Based RL: try full examples in a full Python environment')`
  },
  {
    id: "63",
    title: "Multi-Armed Bandits",
    category: "Reinforcement",
    description: "Multi-Armed Bandits \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Multi-Armed Bandits: try full examples in a full Python environment')`
  },
  {
    id: "64",
    title: "Markov Decision Processes (MDP)",
    category: "Neural",
    description: "Markov Decision Processes (MDP) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Markov Decision Processes (MDP): try full examples in a full Python environment')`
  },
  {
    id: "65",
    title: "Reward Shaping",
    category: "Supervised",
    description: "Reward Shaping \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Reward Shaping: try full examples in a full Python environment')`
  },
  {
    id: "66",
    title: "Exploration vs Exploitation",
    category: "Unsupervised",
    description: "Exploration vs Exploitation \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Exploration vs Exploitation: try full examples in a full Python environment')`
  },
  {
    id: "67",
    title: "Monte Carlo Methods",
    category: "Reinforcement",
    description: "Monte Carlo Methods \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Monte Carlo Methods: try full examples in a full Python environment')`
  },
  {
    id: "68",
    title: "Hidden Markov Models",
    category: "Neural",
    description: "Hidden Markov Models \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Hidden Markov Models: try full examples in a full Python environment')`
  },
  {
    id: "69",
    title: "Conditional Random Fields",
    category: "Supervised",
    description: "Conditional Random Fields \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Conditional Random Fields: try full examples in a full Python environment')`
  },
  {
    id: "70",
    title: "Structured Prediction",
    category: "Unsupervised",
    description: "Structured Prediction \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Structured Prediction: try full examples in a full Python environment')`
  },
  {
    id: "71",
    title: "Bayesian Networks",
    category: "Reinforcement",
    description: "Bayesian Networks \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Bayesian Networks: try full examples in a full Python environment')`
  },
  {
    id: "72",
    title: "Probabilistic Graphical Models",
    category: "Neural",
    description: "Probabilistic Graphical Models \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Probabilistic Graphical Models: try full examples in a full Python environment')`
  },
  {
    id: "73",
    title: "Gaussian Processes",
    category: "Supervised",
    description: "Gaussian Processes \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Gaussian Processes: try full examples in a full Python environment')`
  },
  {
    id: "74",
    title: "Anomaly Detection",
    category: "Unsupervised",
    description: "Anomaly Detection \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Anomaly Detection: try full examples in a full Python environment')`
  },
  {
    id: "75",
    title: "Outlier Detection",
    category: "Reinforcement",
    description: "Outlier Detection \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Outlier Detection: try full examples in a full Python environment')`
  },
  {
    id: "76",
    title: "Similarity Metrics",
    category: "Neural",
    description: "Similarity Metrics \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Similarity Metrics: try full examples in a full Python environment')`
  },
  {
    id: "77",
    title: "Cosine Similarity",
    category: "Supervised",
    description: "Cosine Similarity \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Cosine Similarity: try full examples in a full Python environment')`
  },
  {
    id: "78",
    title: "Distance Metrics",
    category: "Unsupervised",
    description: "Distance Metrics \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Distance Metrics: try full examples in a full Python environment')`
  },
  {
    id: "79",
    title: "Evaluation Metrics (Precision/Recall)",
    category: "Reinforcement",
    description: "Evaluation Metrics (Precision/Recall) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Evaluation Metrics (Precision/Recall): try full examples in a full Python environment')`
  },
  {
    id: "80",
    title: "ROC AUC",
    category: "Neural",
    description: "ROC AUC \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for ROC AUC: try full examples in a full Python environment')`
  },
  {
    id: "81",
    title: "Confusion Matrix",
    category: "Supervised",
    description: "Confusion Matrix \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Confusion Matrix: try full examples in a full Python environment')`
  },
  {
    id: "82",
    title: "F1 Score",
    category: "Unsupervised",
    description: "F1 Score \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for F1 Score: try full examples in a full Python environment')`
  },
  {
    id: "83",
    title: "Precision-Recall Curve",
    category: "Reinforcement",
    description: "Precision-Recall Curve \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Precision-Recall Curve: try full examples in a full Python environment')`
  },
  {
    id: "84",
    title: "Calibration",
    category: "Neural",
    description: "Calibration \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Calibration: try full examples in a full Python environment')`
  },
  {
    id: "85",
    title: "Explainable AI (XAI)",
    category: "Supervised",
    description: "Explainable AI (XAI) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Explainable AI (XAI): try full examples in a full Python environment')`
  },
  {
    id: "86",
    title: "SHAP",
    category: "Unsupervised",
    description: "SHAP \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for SHAP: try full examples in a full Python environment')`
  },
  {
    id: "87",
    title: "LIME",
    category: "Reinforcement",
    description: "LIME \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for LIME: try full examples in a full Python environment')`
  },
  {
    id: "88",
    title: "Model Interpretability",
    category: "Neural",
    description: "Model Interpretability \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Model Interpretability: try full examples in a full Python environment')`
  },
  {
    id: "89",
    title: "Fairness in ML",
    category: "Supervised",
    description: "Fairness in ML \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Fairness in ML: try full examples in a full Python environment')`
  },
  {
    id: "90",
    title: "Model Monitoring",
    category: "Unsupervised",
    description: "Model Monitoring \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Model Monitoring: try full examples in a full Python environment')`
  },
  {
    id: "91",
    title: "Drift Detection",
    category: "Reinforcement",
    description: "Drift Detection \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Drift Detection: try full examples in a full Python environment')`
  },
  {
    id: "92",
    title: "MLOps Basics",
    category: "Neural",
    description: "MLOps Basics \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for MLOps Basics: try full examples in a full Python environment')`
  },
  {
    id: "93",
    title: "Docker for ML",
    category: "Supervised",
    description: "Docker for ML \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Docker for ML: try full examples in a full Python environment')`
  },
  {
    id: "94",
    title: "CI/CD for Models",
    category: "Unsupervised",
    description: "CI/CD for Models \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for CI/CD for Models: try full examples in a full Python environment')`
  },
  {
    id: "95",
    title: "Model Serving",
    category: "Reinforcement",
    description: "Model Serving \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Model Serving: try full examples in a full Python environment')`
  },
  {
    id: "96",
    title: "Feature Stores",
    category: "Neural",
    description: "Feature Stores \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Feature Stores: try full examples in a full Python environment')`
  },
  {
    id: "97",
    title: "Data Versioning (DVC)",
    category: "Supervised",
    description: "Data Versioning (DVC) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Data Versioning (DVC): try full examples in a full Python environment')`
  },
  {
    id: "98",
    title: "Experiment Tracking (MLflow)",
    category: "Unsupervised",
    description: "Experiment Tracking (MLflow) \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Experiment Tracking (MLflow): try full examples in a full Python environment')`
  },
  {
    id: "99",
    title: "Privacy and Federated Learning",
    category: "Reinforcement",
    description: "Privacy and Federated Learning \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Privacy and Federated Learning: try full examples in a full Python environment')`
  },
  {
    id: "100",
    title: "Differential Privacy",
    category: "Neural",
    description: "Differential Privacy \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Differential Privacy: try full examples in a full Python environment')`
  },
  {
    id: "101",
    title: "Scaling with GPUs",
    category: "Supervised",
    description: "Scaling with GPUs \u2014 concise ~100-word description. Practical overview, when to use it, and tips for experiments.",
    code: `print('Quick demo for Scaling with GPUs: try full examples in a full Python environment')`
  },
];
