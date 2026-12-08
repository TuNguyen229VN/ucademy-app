import CourseManage from "@/components/courses/CourseManage";
import { LIMIT } from "@/constants";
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
  const limit = LIMIT;
  const data = await getAllCourse({
    page: Math.max(1, Number(params.page) || 1),
    limit,
    search: params.search || "",
    status: params.status || "", // mặc định: tất cả
  });
  return (
    <>
      <CourseManage
        courses={data ? JSON.parse(JSON.stringify(data.courses)) : []}
        totalPages={Math.max(1, Math.ceil((data?.total || 0) / limit))}
      />
    </>
  );
};

export default CoursesPage;
