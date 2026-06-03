import CourseCard from './CourseCard';

interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  image: string;
  category: string;
  rating: string;
}

interface CourseGridProps {
  courses: Course[];
  emptyMessage?: string;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
  onCourseClick?: (id: number) => void;
}

export default function CourseGrid({
  courses,
  emptyMessage = "Aucun cours trouvé pour ces critères.",
  emptyAction,
  onCourseClick
}: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">{emptyMessage}</p>
        {emptyAction && (
          <button
            onClick={emptyAction.onClick}
            className="bg-[#4EBCBD] text-white px-6 py-2 rounded-lg hover:bg-[#45a6a7] transition-colors"
          >
            {emptyAction.label}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} onReserve={onCourseClick} />
      ))}
    </div>
  );
}
