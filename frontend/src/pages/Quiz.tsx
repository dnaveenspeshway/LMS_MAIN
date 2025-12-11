import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { mockCourses } from '../data/mockData';
import { useToast } from '../hooks/use-toast';
import { Course, Quiz as QuizType, Question } from '../types/lms';

export default function Quiz() {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const course = mockCourses.find((c: Course) => c.id === courseId);
  const quiz = course?.quizzes.find((q: QuizType) => q.id === quizId);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  if (!course || !quiz) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Quiz not found</h1>
          <Button asChild>
            <Link to="/courses">Browse Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleSelectAnswer = (answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion]: answerIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((q: Question, index: number) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: totalQuestions,
      percentage: Math.round((correct / totalQuestions) * 100),
      passed: (correct / totalQuestions) * 100 >= quiz.passingScore,
    };
  };

  if (showResults) {
    const score = calculateScore();
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto max-w-2xl px-4 py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-border bg-card text-center"
          >
            <div className={`p-8 ${score.passed ? 'gradient-primary' : 'bg-destructive'}`}>
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-foreground/20">
                {score.passed ? (
                  <Award className="h-10 w-10 text-primary-foreground" />
                ) : (
                  <XCircle className="h-10 w-10 text-destructive-foreground" />
                )}
              </div>
              <h1 className="mb-2 text-3xl font-bold text-primary-foreground">
                {score.passed ? 'Congratulations!' : 'Keep Trying!'}
              </h1>
              <p className="text-primary-foreground/80">
                {score.passed
                  ? 'You have passed the quiz!'
                  : `You need ${quiz.passingScore}% to pass.`}
              </p>
            </div>

            <div className="p-8">
              <div className="mb-8 text-5xl font-bold text-foreground">{score.percentage}%</div>
              <div className="mb-8 text-muted-foreground">
                You got {score.correct} out of {score.total} questions correct.
              </div>

              <div className="space-y-4">
                {quiz.questions.map((q: Question, index: number) => {
                  const isCorrect = selectedAnswers[index] === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className={`flex items-center gap-3 rounded-lg p-3 text-left ${
                        isCorrect ? 'bg-success/10' : 'bg-destructive/10'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                      )}
                      <span className="text-sm text-foreground">{q.question}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex gap-4">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to={`/courses/${courseId}`}>Back to Course</Link>
                </Button>
                {score.passed && (
                  <Button variant="gradient" className="flex-1" asChild>
                    <Link to={`/certificate/${courseId}`}>View Certificate</Link>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to={`/courses/${courseId}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Exit Quiz
          </Link>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">{quiz.title}</p>
            <p className="font-semibold text-foreground">
              Question {currentQuestion + 1} of {totalQuestions}
            </p>
          </div>
          <div className="w-20" />
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </header>

      {/* Quiz Content */}
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl border border-border bg-card p-8"
        >
          <h2 className="mb-8 text-xl font-semibold text-foreground">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option: string, index: number) => {
              const isSelected = selectedAnswers[currentQuestion] === index;
              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                        isSelected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-muted-foreground text-muted-foreground'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>

          <div className="flex gap-2">
            {quiz.questions.map((_unused: Question, index: number) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`h-3 w-3 rounded-full transition-all ${
                  index === currentQuestion
                    ? 'bg-primary'
                    : selectedAnswers[index] !== undefined
                    ? 'bg-primary/50'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>

          {currentQuestion === totalQuestions - 1 ? (
            <Button
              variant="gradient"
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length !== totalQuestions}
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              variant="gradient"
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === undefined}
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
