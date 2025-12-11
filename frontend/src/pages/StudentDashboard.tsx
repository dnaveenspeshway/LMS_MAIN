import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Award, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { StatsCard } from '../components/dashboard/StatsCard';
import { ProgressCard } from '../components/dashboard/ProgressCard';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { mockCourses, mockEnrollments, mockCertificates } from '../data/mockData';
import { Course, Enrollment, Certificate } from '../types/lms';

export default function StudentDashboard() {
  const { user } = useAuth();

  // Filter enrollments for current user
  const userEnrollments: Enrollment[] = mockEnrollments.filter((e: Enrollment) => e.userId === user?.id);
  const userCertificates: Certificate[] = mockCertificates.filter((c: Certificate) => c.userId === user?.id);

  const enrolledCourses = userEnrollments
    .map((enrollment: Enrollment) => {
      const course = mockCourses.find((c: Course) => c.id === enrollment.courseId);
      return { course, enrollment } as { course?: Course; enrollment: Enrollment };
    })
    .filter((item: { course?: Course; enrollment: Enrollment }) => !!item.course);

  const completedCourses = userEnrollments.filter((e: Enrollment) => e.isCompleted).length;
  const inProgressCourses = userEnrollments.filter((e: Enrollment) => !e.isCompleted).length;
  const totalLessonsCompleted = userEnrollments.reduce((acc: number, e: Enrollment) => acc + e.completedLessons.length, 0);
  const averageProgress = userEnrollments.length > 0
    ? Math.round(userEnrollments.reduce((acc: number, e: Enrollment) => acc + e.progress, 0) / userEnrollments.length)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-3xl font-bold text-foreground">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            Track your progress and continue learning
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Enrolled Courses"
            value={userEnrollments.length}
            icon={BookOpen}
            index={0}
          />
          <StatsCard
            title="Completed"
            value={completedCourses}
            icon={Award}
            index={1}
          />
          <StatsCard
            title="In Progress"
            value={inProgressCourses}
            icon={Clock}
            index={2}
          />
          <StatsCard
            title="Avg. Progress"
            value={`${averageProgress}%`}
            icon={TrendingUp}
            index={3}
          />
        </div>

        {/* Current Courses */}
        <section className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Continue Learning</h2>
            <Button variant="ghost" asChild>
              <Link to="/courses">
                Browse More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {enrolledCourses.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {enrolledCourses.map((item: { course?: Course; enrollment: Enrollment }, index: number) => (
                item.course && (
                  <ProgressCard
                    key={item.enrollment.id}
                    course={item.course}
                    enrollment={item.enrollment}
                    index={index}
                  />
                )
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-12 text-center">
              <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold text-foreground">No courses yet</h3>
              <p className="mb-4 text-muted-foreground">Start your learning journey today!</p>
              <Button variant="gradient" asChild>
                <Link to="/courses">Explore Courses</Link>
              </Button>
            </div>
          )}
        </section>

        {/* Certificates */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Your Certificates</h2>
          </div>

          {userCertificates.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {userCertificates.map((cert: Certificate, index: number) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link
                    to={`/certificate/${cert.courseId}`}
                    className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-accent/50 hover:shadow-lg"
                  >
                    <div className="gradient-accent p-6 text-center">
                      <Award className="mx-auto h-12 w-12 text-accent-foreground" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground group-hover:text-accent">
                        {cert.courseName}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Issued: {cert.issuedAt.toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-12 text-center">
              <Award className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold text-foreground">No certificates yet</h3>
              <p className="text-muted-foreground">Complete a course to earn your first certificate!</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
