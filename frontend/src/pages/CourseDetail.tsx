import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, Clock, BookOpen, Users, Star, Award, CheckCircle2, 
  ChevronDown, ChevronUp, Lock, ArrowLeft 
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { mockEnrollments } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../hooks/use-toast';
import { Course, Enrollment, Lesson, Quiz } from '../types/lms';

export default function CourseDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [expandedSection, setExpandedSection] = useState<string | null>('lessons');
  const STORAGE_KEY = 'lms:courses';
  const loadCourses = (): Course[] => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Course[];
      return parsed.map((c) => ({ ...c, createdAt: new Date(c.createdAt) }));
    } catch {
      return [];
    }
  };

  const storedCourses = loadCourses();
  const course = storedCourses.find((c: Course) => c.id === id);
  const enrollment = mockEnrollments.find((e: Enrollment) => e.courseId === id && e.userId === user?.id);
  const isEnrolled = !!enrollment;

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-foreground">Course not found</h1>
            <Button asChild>
              <Link to="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toast({
      title: 'Enrolled successfully!',
      description: `You've been enrolled in ${course.title}`,
    });
  };

  const levelColors: Record<Course['level'], string> = {
    Beginner: 'bg-success/10 text-success border-success/20',
    Intermediate: 'bg-accent/10 text-accent border-accent/20',
    Advanced: 'bg-destructive/10 text-destructive border-destructive/20',
  };
  const levelKey = course.level as keyof typeof levelColors;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-muted/30">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
        </div>

        <div className="container relative mx-auto px-4 py-12">
          <Link to="/courses" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <Badge className={levelColors[levelKey]}>{course.level}</Badge>
                  <span className="text-sm text-primary">{course.category}</span>
                </div>

                <h1 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">{course.title}</h1>
                <p className="mb-6 text-lg text-muted-foreground">{course.description}</p>

                <div className="mb-6 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{course.rating}</span>
                    <span>({course.studentsEnrolled.toLocaleString()} students)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    {course.lessonsCount} lessons
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`}
                    alt={course.instructor}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <p className="text-sm text-muted-foreground">Instructor</p>
                    <p className="font-semibold text-foreground">{course.instructor}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Enrollment Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:row-start-1"
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">${course.price}</span>
                    <span className="text-sm text-muted-foreground line-through">${(course.price * 1.5).toFixed(2)}</span>
                  </div>

                  {isEnrolled ? (
                    <>
                      <div className="mb-4">
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-foreground">{enrollment.progress}%</span>
                        </div>
                        <Progress value={enrollment.progress} className="h-2" />
                      </div>
                      <Button variant="gradient" className="w-full" size="lg" asChild>
                        <Link to={`/courses/${course.id}/learn`}>
                          <Play className="mr-2 h-4 w-4" />
                          Continue Learning
                        </Link>
                      </Button>
                    </>
                  ) : (
                    <Button variant="gradient" className="w-full" size="lg" onClick={handleEnroll}>
                      Enroll Now
                    </Button>
                  )}

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      Full lifetime access
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      Certificate of completion
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      Access on mobile and TV
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {/* Lessons Section */}
              <div className="mb-8 overflow-hidden rounded-2xl border border-border bg-card">
                <button
                  onClick={() => setExpandedSection(expandedSection === 'lessons' ? null : 'lessons')}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Course Content</h2>
                    <Badge variant="secondary">{course.lessons.length} lessons</Badge>
                  </div>
                  {expandedSection === 'lessons' ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>

                {expandedSection === 'lessons' && (
                  <div className="border-t border-border">
                    {course.lessons.length > 0 ? (
                      course.lessons.map((lesson: Lesson, index: number) => {
                        const isCompleted = enrollment?.completedLessons.includes(lesson.id);
                        return (
                          <div
                            key={lesson.id}
                            className="flex items-center gap-4 border-b border-border p-4 last:border-0"
                          >
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              isCompleted ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : (
                                <span className="text-sm font-medium">{index + 1}</span>
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{lesson.title}</p>
                              <p className="text-sm text-muted-foreground">{lesson.description}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                              {!isEnrolled && <Lock className="h-4 w-4 text-muted-foreground" />}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-6 text-center text-muted-foreground">
                        Lessons will be added soon.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Quiz Section */}
              {course.quizzes.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="flex items-center gap-3 p-6">
                    <Award className="h-5 w-5 text-accent" />
                    <h2 className="text-xl font-semibold text-foreground">Quizzes</h2>
                    <Badge variant="secondary">{course.quizzes.length} quiz</Badge>
                  </div>
                  <div className="border-t border-border">
                    {course.quizzes.map((quiz: Quiz) => (
                      <div key={quiz.id} className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium text-foreground">{quiz.title}</p>
                          <p className="text-sm text-muted-foreground">{quiz.questions.length} questions</p>
                        </div>
                        {isEnrolled ? (
                          <Button variant="outline" size="sm" asChild>
                            <Link to={`/courses/${course.id}/quiz/${quiz.id}`}>Take Quiz</Link>
                          </Button>
                        ) : (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* What You'll Learn */}
            <div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">What you'll learn</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    Build real-world projects from scratch
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    Master industry-standard tools and practices
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    Gain hands-on experience with exercises
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    Get certified upon completion
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
