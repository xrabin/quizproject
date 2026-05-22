import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';

const questions = [
  {
    question: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer: 'Paris',
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    answer: 'Mars',
  },
  {
    question: 'What is 12 x 12?',
    options: ['124', '144', '132', '164'],
    answer: '144',
  },
  {
    question: 'Who wrote "Romeo and Juliet"?',
    options: ['Charles Dickens', 'Mark Twain', 'William Shakespeare', 'Jane Austen'],
    answer: 'William Shakespeare',
  },
  {
    question: 'What is the largest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    answer: 'Pacific Ocean',
  },
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleOptionPress = (option) => {
    if (answered) return;
    setSelectedOption(option);
    setAnswered(true);
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
  };

  const getOptionStyle = (option) => {
    if (!answered) return styles.optionButton;
    if (option === questions[currentQuestion].answer) return [styles.optionButton, styles.correctOption];
    if (option === selectedOption) return [styles.optionButton, styles.wrongOption];
    return [styles.optionButton, styles.dimmedOption];
  };

  const getOptionTextStyle = (option) => {
    if (!answered) return styles.optionText;
    if (option === questions[currentQuestion].answer) return [styles.optionText, styles.correctText];
    if (option === selectedOption) return [styles.optionText, styles.wrongText];
    return [styles.optionText, styles.dimmedText];
  };

  const getResultMessage = () => {
    if (score === 5) return '🏆 Perfect Score!';
    if (score >= 3) return '🎉 Well Done!';
    return '📚 Keep Practicing!';
  };

  if (showResult) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.resultContainer}>
          <Text style={styles.resultEmoji}>{getResultMessage()}</Text>
          <Text style={styles.resultTitle}>Quiz Completed</Text>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreLabel}>Your Score</Text>
            <Text style={styles.scoreValue}>{score} / {questions.length}</Text>
            <Text style={styles.scorePercent}>{Math.round((score / questions.length) * 100)}%</Text>
          </View>
          <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
            <Text style={styles.restartText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const q = questions[currentQuestion];
  const progress = ((currentQuestion) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerText}>Question {currentQuestion + 1} of {questions.length}</Text>
        <Text style={styles.scoreText}>Score: {score}</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{q.question}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {q.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(option)}
            onPress={() => handleOptionPress(option)}
            activeOpacity={0.8}
          >
            <View style={styles.optionInner}>
              <Text style={styles.optionLabel}>{String.fromCharCode(65 + index)}</Text>
              <Text style={getOptionTextStyle(option)}>{option}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {answered && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentQuestion + 1 === questions.length ? 'See Results' : 'Next Question'}
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerText: {
    color: '#a0a0c0',
    fontSize: 14,
    fontWeight: '500',
  },
  scoreText: {
    color: '#7c72dd',
    fontSize: 14,
    fontWeight: '700',
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: '#2a2a4a',
    marginHorizontal: 20,
    borderRadius: 2,
    marginBottom: 24,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#7c72dd',
    borderRadius: 2,
  },
  questionCard: {
    backgroundColor: '#16213e',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2a2a4a',
  },
  questionText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    textAlign: 'center',
  },
  optionsContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a2a4a',
    padding: 16,
  },
  correctOption: {
    backgroundColor: '#0f3d2e',
    borderColor: '#1d9e75',
  },
  wrongOption: {
    backgroundColor: '#3d1515',
    borderColor: '#e24b4a',
  },
  dimmedOption: {
    backgroundColor: '#16213e',
    borderColor: '#1a1a3a',
    opacity: 0.5,
  },
  optionInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionLabel: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#2a2a4a',
    color: '#a0a0c0',
    textAlign: 'center',
    lineHeight: 30,
    fontSize: 13,
    fontWeight: '600',
  },
  optionText: {
    color: '#d0d0e8',
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  correctText: {
    color: '#5dcaa5',
  },
  wrongText: {
    color: '#f09595',
  },
  dimmedText: {
    color: '#666688',
  },
  nextButton: {
    backgroundColor: '#7c72dd',
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  resultEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  resultTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 32,
  },
  scoreCard: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#2a2a4a',
    marginBottom: 32,
  },
  scoreLabel: {
    color: '#a0a0c0',
    fontSize: 14,
    marginBottom: 8,
  },
  scoreValue: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '700',
    marginBottom: 4,
  },
  scorePercent: {
    color: '#7c72dd',
    fontSize: 22,
    fontWeight: '600',
  },
  restartButton: {
    backgroundColor: '#7c72dd',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
  },
  restartText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});