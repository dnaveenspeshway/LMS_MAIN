import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, CheckCircle2, Menu, X, BookOpen, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mockCourses, mockEnrollments } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const course = mockCourses.find(c => c.id === courseId);
  const enrollment = mockEnrollments.find(e => e.courseId === courseId && e.userId === user?.id);
  
  const currentLessonIndex = course?.lessons.findIndex(l => l.id === lessonId) ?? 0;
  const currentLesson = course?.lessons[currentLessonIndex];
  const prevLesson = course?.lessons[currentLessonIndex - 1];
  const nextLesson = course?.lessons[currentLessonIndex + 1];

  if (!course || !currentLesson) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Lesson not found</h1>
          <Button asChild>
            <Link to="/courses">Browse Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  const isLessonCompleted = (lessonId: string) => enrollment?.completedLessons.includes(lessonId);
  const progress = enrollment?.progress || 0;

  const markAsComplete = () => {
    toast({
      title: 'Lesson completed!',
      description: 'Great job! Keep learning.',
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: 0 }}
        animate={{ x: sidebarOpen ? 0 : -320 }}
        className={`fixed inset-y-0 left-0 z-40 w-80 border-r border-border bg-card transition-transform lg:static ${
          sidebarOpen ? '' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between">
              <Link to={`/courses/${course.id}`} className="text-sm text-primary hover:underline">
                ← Back to Course
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-2 line-clamp-2 font-semibold text-foreground">{course.title}</h2>
            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span className="font-medium text-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>

          {/* Lessons List */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              Lessons
            </h3>
            <ul className="space-y-1">
              {course.lessons.map((lesson, index) => {
                const isActive = lesson.id === lessonId;
                const isCompleted = isLessonCompleted(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Link
                      to={`/courses/${course.id}/learn/${lesson.id}`}
                      className={`flex items-center gap-3 rounded-lg p-3 transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                        isCompleted
                          ? 'bg-success text-success-foreground'
                          : isActive
                          ? 'bg-primary-foreground text-primary'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className={`truncate text-sm font-medium ${isActive ? '' : 'text-foreground'}`}>
                          {lesson.title}
                        </p>
                        <p className={`text-xs ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                          {lesson.duration}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.aside>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/80 px-4 py-3 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-muted lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs text-muted-foreground">Lesson {currentLessonIndex + 1} of {course.lessons.length}</p>
              <h1 className="font-semibold text-foreground">{currentLesson.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {prevLesson && (
              <Button variant="ghost" size="sm" asChild>
                <Link to={`/courses/${course.id}/learn/${prevLesson.id}`}>
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Link>
              </Button>
            )}
            {nextLesson && (
              <Button variant="outline" size="sm" asChild>
                <Link to={`/courses/${course.id}/learn/${nextLesson.id}`}>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </header>

        {/* Video Player */}
        <div className="aspect-video bg-foreground">
          <iframe
            src={currentLesson.videoUrl}
            title={currentLesson.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Lesson Content */}
        <div className="container mx-auto max-w-4xl px-4 py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{currentLesson.title}</h2>
              <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {currentLesson.duration}
                </span>
              </div>
            </div>
            <Button
              variant={isLessonCompleted(currentLesson.id) ? 'success' : 'gradient'}
              onClick={markAsComplete}
            >
              {isLessonCompleted(currentLesson.id) ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Completed
                </>
              ) : (
                'Mark as Complete'
              )}
            </Button>
          </div>

          {currentLesson.content && (
            <div className="prose prose-slate max-w-none">
              <p className="text-muted-foreground">{currentLesson.content}</p>
            </div>
          )}

          <p className="mt-4 text-muted-foreground">{currentLesson.description}</p>

          {/* Navigation */}
          <div className="mt-12 flex items-center justify-between border-t border-border pt-8">
            {prevLesson ? (
              <Button variant="outline" asChild>
                <Link to={`/courses/${course.id}/learn/${prevLesson.id}`}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  {prevLesson.title}
                </Link>
              </Button>
            ) : (
              <div />
            )}
            {nextLesson ? (
              <Button variant="gradient" asChild>
                <Link to={`/courses/${course.id}/learn/${nextLesson.id}`}>
                  {nextLesson.title}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button variant="success" asChild>
                <Link to={`/courses/${course.id}`}>Complete Course</Link>
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
