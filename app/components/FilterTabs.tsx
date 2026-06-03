'use client';
import CourseGrid from './CourseGrid';
import Pagination from './Pagination';


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

interface FilterOption {
  value: string;
  label: string;
}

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

interface FilterTabsProps {
  title: string;
  filters: {
    name: string;
    label: React.ReactNode;
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
  }[];
  courses: Course[];
  resultsCount?: number;
  onReset?: () => void;
  className?: string;
  emptyMessage?: string;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export default function FilterTabs({
  title,
  filters,
  courses,
  resultsCount,
  onReset,
  className = '',
  emptyMessage,
  emptyAction,
  currentPage = 1,
  totalPages = 1,
  onPageChange
}: FilterTabsProps) {
  const hasActiveFilters = filters.some(filter => filter.value !== 'Tous');

  return (
    <section
  className={`py-8 ${className}`}
  style={{ boxShadow: "#fcfcfc43 0px 20px 40px -4px inset, #ffffff45 0px -20px 40px -4px inset" }}
>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4">
              {filters.map((filter) => (
                <div key={filter.name}>
                  <label className="block text-sm font-medium text-[#113160d2] mb-2">
                    {filter.label}
                  </label>
                  <Select
                    value={filter.value}
                    onValueChange={filter.onChange}
                  >
                    <SelectTrigger className="min-w-[180px] border-1 border-[#2669d4] bg-white text-[#091831c4] hover:border-[#a9d97d] focus:ring-2 focus:ring-[#2669d4] focus:border-[#2669d4] transition-colors">
                      <SelectValue placeholder="Sélectionner..." />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-2 border-[#2669d4]">
                      {filter.options.map(option => (
                        <SelectItem
                          key={option.value}
                          value={option.value}
                          className="text-gray-700 hover:bg-[#2669d4] hover:text-white focus:bg-[#2669d4] focus:text-white cursor-pointer"
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>

            
          </div>
        </div>

      
        <CourseGrid
          courses={courses}
          emptyMessage={emptyMessage}
          emptyAction={emptyAction}
        />

    
        {courses.length > 0 && totalPages > 1 && onPageChange && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange!}
            />
          </div>
        )}
      </div>
    </section>
  );
}
