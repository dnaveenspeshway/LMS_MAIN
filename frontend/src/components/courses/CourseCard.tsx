import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { Course } from '@/types/lms';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const levelColors = {
    Beginner: 'bg-success/10 text-success border-success/20',
    Intermediate: 'bg-accent/10 text-accent border-accent/20',
    Advanced: 'bg-destructive/10 text-destructive border-destructive/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/courses/${course.id}`} className="group block">
        <div className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1">
          {/* Thumbnail */}
          <div className="relative aspect-video overflow-hidden">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <Badge className={`absolute right-3 top-3 ${levelColors[course.level]}`}>
              {course.level}
            </Badge>
            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <span className="text-xs font-semibold text-foreground">{course.rating}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="mb-2">
              <span className="text-xs font-medium text-primary">{course.category}</span>
            </div>
            <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {course.title}
            </h3>
            <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
              {course.description}
            </p>

            <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{course.lessonsCount} lessons</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                <span>{course.studentsEnrolled.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-muted-foreground">by {course.instructor}</span>
              <span className="text-lg font-bold text-foreground">${course.price}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
