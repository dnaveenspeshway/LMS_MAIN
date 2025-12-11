import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { Course } from '../types/lms';

const STORAGE_KEY = 'lms:courses';

function loadCourses(): Course[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Course[];
    return parsed.map((c) => ({
      ...c,
      createdAt: new Date(c.createdAt),
    }));
  } catch {
    return [];
  }
}

function saveCourses(courses: Course[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

export default function AdminCourseNew() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [instructor, setInstructor] = useState('');
  const [duration, setDuration] = useState('');
  const [lessonsCount, setLessonsCount] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState('General');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCourse: Course = {
      id: (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),
      title: title.trim(),
      description: description.trim(),
      thumbnail: thumbnail.trim() || 'https://picsum.photos/seed/course/600/400',
      instructor: instructor.trim() || 'Admin',
      duration: duration.trim() || '0h',
      lessonsCount: Number.isFinite(lessonsCount) ? lessonsCount : 0,
      studentsEnrolled: 0,
      rating: 0,
      price: Number.isFinite(price) ? price : 0,
      category: category.trim() || 'General',
      level,
      createdAt: new Date(),
      lessons: [],
      quizzes: [],
    };

    const existing = loadCourses();
    const updated = [newCourse, ...existing];
    saveCourses(updated);

    toast({
      title: 'Course created',
      description: 'Your course has been saved successfully.',
    });

    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link to="/admin">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Create Course</h1>
          </div>
        </motion.div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card p-6">
          <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 w-full rounded-md border border-input bg-background p-2 text-sm"
                rows={5}
                required
              />
            </div>

            <div>
              <Label htmlFor="thumbnail">Thumbnail URL</Label>
              <Input id="thumbnail" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
            </div>

            <div>
              <Label htmlFor="instructor">Instructor</Label>
              <Input id="instructor" value={instructor} onChange={(e) => setInstructor(e.target.value)} />
            </div>

            <div>
              <Label htmlFor="duration">Duration</Label>
              <Input id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g., 5h 30m" />
            </div>

            <div>
              <Label htmlFor="lessonsCount">Lessons Count</Label>
              <Input
                id="lessonsCount"
                type="number"
                min={0}
                value={Number.isFinite(lessonsCount) ? lessonsCount : 0}
                onChange={(e) => setLessonsCount(parseInt(e.target.value || '0', 10))}
              />
            </div>

            <div>
              <Label htmlFor="price">Price (USD)</Label>
              <Input
                id="price"
                type="number"
                min={0}
                step={1}
                value={Number.isFinite(price) ? price : 0}
                onChange={(e) => setPrice(parseFloat(e.target.value || '0'))}
              />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>

            <div>
              <Label htmlFor="level">Level</Label>
              <select
                id="level"
                className="mt-2 w-full rounded-md border border-input bg-background p-2 text-sm"
                value={level}
                onChange={(e) => setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" variant="gradient">
                <Plus className="mr-2 h-4 w-4" />
                Create Course
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
