import CourseManage from "@/components/courses/CourseManage";
import { getAllCourse } from "@/lib/actions/course.actions";
import { ECourseStatus } from "@/types/enums";

const CoursesPage = async ({
  searchParams,
}: {
  searchParams: Promise<{
    page?: number;
    search?: string;
    status?: ECourseStatus;
  }>;
}) => {
  const params = await searchParams;
  const courses = await getAllCourse({
    page: params.page || 1,
    limit: 10,
    search: params.search || "",
    status: params.status || ECourseStatus.APPROVED,
  });
  return (
    <>
      <CourseManage
        courses={courses ? JSON.parse(JSON.stringify(courses)) : []}
      />
    </>
  );
};

export default CoursesPage;
