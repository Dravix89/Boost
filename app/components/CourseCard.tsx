import Image from 'next/image';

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

interface CourseCardProps {
  course: Course;
  onReserve?: (courseId: number) => void;
}

export default function CourseCard({ course, onReserve }: CourseCardProps) {
  const handleReserve = () => {
    if (onReserve) {
      onReserve(course.id);
    } else {
      window.location.href = `/cours/${course.id}`;
    }
  };

  return (
    <div className="bg-[#ffffffb7] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48">
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#cdff9e] bg-[#2669d4dc] px-2 py-1 rounded">
            {course.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#113160d2] mb-2">
          {course.title}
        </h3>

        <p className="text-[#091831c4] text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-sm text-[#091831c4] mb-4">
          <div className="flex items-center">
            {course.duration}
          </div>
          <div className="flex items-center text-sm text-[#091831c4]">
            <svg className="w-4 h-4 mr-1 text-[#E2D281]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {course.rating}
          </div>
        </div>

        <button
        onClick={handleReserve}
        className="w-full bg-[#2669d4] border-2 border-[#E2D281] text-white py-2 px-4 rounded-lg hover:bg-white hover:text-[#E2D281] transition-colors font-medium flex items-center justify-center gap-2"
      >
        <Image src="/icon-go.png" alt="" width={20} height={20} />
        Réserver Maintenant
      </button>
      </div>
    </div>
  );
}
