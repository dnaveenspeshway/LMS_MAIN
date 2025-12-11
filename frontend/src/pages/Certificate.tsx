import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Award, Calendar, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { mockCertificates, mockCourses } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

export default function Certificate() {
  const { courseId } = useParams();
  const { user } = useAuth();

  const certificate = mockCertificates.find(c => c.courseId === courseId && c.userId === user?.id);
  const course = mockCourses.find(c => c.id === courseId);

  if (!certificate || !course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Certificate not found</h1>
          <p className="mb-4 text-muted-foreground">Complete the course to earn your certificate.</p>
          <Button asChild>
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    alert('Certificate download functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <Link to="/dashboard" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          {/* Certificate Card */}
          <div className="overflow-hidden rounded-3xl border-4 border-accent/20 bg-card shadow-2xl">
            {/* Header */}
            <div className="gradient-hero px-8 py-6 text-center">
              <Award className="mx-auto mb-2 h-12 w-12 text-primary-foreground" />
              <h2 className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
                Certificate of Completion
              </h2>
            </div>

            {/* Body */}
            <div className="p-12 text-center">
              <p className="mb-2 text-muted-foreground">This is to certify that</p>
              <h1 className="mb-6 text-4xl font-bold text-foreground">{certificate.userName}</h1>
              
              <p className="mb-2 text-muted-foreground">has successfully completed the course</p>
              <h2 className="mb-8 text-2xl font-semibold text-primary">{certificate.courseName}</h2>

              <div className="mx-auto mb-8 flex max-w-md items-center justify-center gap-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {certificate.issuedAt.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  Verified
                </div>
              </div>

              {/* Course Details */}
              <div className="mb-8 rounded-xl bg-muted/50 p-6">
                <div className="grid gap-4 text-left sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-medium text-foreground">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Lessons</p>
                    <p className="font-medium text-foreground">{course.lessonsCount} lessons</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Instructor</p>
                    <p className="font-medium text-foreground">{course.instructor}</p>
                  </div>
                </div>
              </div>

              {/* Certificate Number */}
              <div className="mb-8 border-t border-border pt-6">
                <p className="text-xs text-muted-foreground">Certificate ID</p>
                <p className="font-mono text-sm text-foreground">{certificate.certificateNumber}</p>
              </div>

              {/* Decorative Elements */}
              <div className="flex items-center justify-center gap-4">
                <div className="h-16 w-16 rounded-full gradient-accent opacity-20" />
                <div className="text-center">
                  <div className="h-px w-40 bg-border" />
                  <p className="mt-2 text-xs text-muted-foreground">LearnHub</p>
                </div>
                <div className="h-16 w-16 rounded-full gradient-primary opacity-20" />
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-border bg-muted/30 px-8 py-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Issued by LearnHub • www.learnhub.com
                </p>
                <Button variant="gradient" onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>

          {/* Share */}
          <div className="mt-8 text-center">
            <p className="mb-4 text-muted-foreground">Share your achievement</p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" size="sm">
                Share on LinkedIn
              </Button>
              <Button variant="outline" size="sm">
                Share on Twitter
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
