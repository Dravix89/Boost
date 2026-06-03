import CourseGrid from './CourseGrid';
import Pagination from './Pagination';

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: string;
  image: string;
  category: string;
  rating: string;
}

interface CourseSectionProps {
  courses: Course[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  emptyMessage?: string;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
}

export default function CourseSection({
  courses,
  currentPage,
  totalPages,
  onPageChange,
  emptyMessage,
  emptyAction
}: CourseSectionProps) {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <CourseGrid
          courses={courses}
          emptyMessage={emptyMessage}
          emptyAction={emptyAction}
        />

        {courses.length > 0 && totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>
    </section>
  );
}
