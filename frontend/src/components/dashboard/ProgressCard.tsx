import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Course, Enrollment } from '@/types/lms';

interface ProgressCardProps {
  course: Course;
  enrollment: Enrollment;
  index?: number;
}

export function ProgressCard({ course, enrollment, index = 0 }: ProgressCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Thumbnail */}
        <div className="relative aspect-video sm:aspect-square sm:w-48">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover"
          />
          {enrollment.isCompleted && (
            <div className="absolute inset-0 flex items-center justify-center bg-success/90">
              <CheckCircle2 className="h-12 w-12 text-success-foreground" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <span className="text-xs font-medium text-primary">{course.category}</span>
            <h3 className="mt-1 text-lg font-semibold text-foreground">{course.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">by {course.instructor}</p>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold text-foreground">{enrollment.progress}%</span>
            </div>
            <Progress value={enrollment.progress} className="h-2" />
          </div>

          <div className="mt-4 flex items-center gap-3">
            {enrollment.isCompleted ? (
              <Button variant="success" size="sm" asChild>
                <Link to={`/certificate/${enrollment.courseId}`}>
                  View Certificate
                </Link>
              </Button>
            ) : (
              <Button variant="gradient" size="sm" asChild>
                <Link to={`/courses/${course.id}/learn`}>
                  <Play className="mr-2 h-4 w-4" />
                  Continue
                </Link>
              </Button>
            )}
            <span className="text-xs text-muted-foreground">
              {enrollment.completedLessons.length} / {course.lessonsCount} lessons
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
