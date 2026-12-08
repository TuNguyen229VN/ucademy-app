import { CourseGrid } from "@/components/common";
import CourseItem from "@/components/courses/CourseItem";
import Heading from "@/components/typography/Heading";
import { LIMIT } from "@/constants";
import { getAllCourse } from "@/lib/actions/course.actions";
import { ECourseStatus } from "@/types/enums";

const DashboardPage = async () => {
  const data = await getAllCourse({
    page: 1,
    limit: LIMIT,
    search: "",
    status: ECourseStatus.APPROVED, // trang public chỉ hiện course đã duyệt
  });
  const courses = data?.courses || [];

  return (
    <div>
      <Heading>Khám phá</Heading>
      <CourseGrid>
        {courses.map((item) => (
          <CourseItem key={item.slug} data={item} />
        ))}
      </CourseGrid>
    </div>
  );
};

export default DashboardPage;