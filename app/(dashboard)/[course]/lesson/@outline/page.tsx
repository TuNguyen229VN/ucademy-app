import LessonContent from "@/components/lessons/LessonContent";
import { getCourseBySlug } from "@/lib/actions/course.actions";
import { getHistory } from "@/lib/actions/history.actions";
import { countLessonByCourseId } from "@/lib/actions/lesson.actions";

const OutlineLessonPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{
    course: string;
  }>;
  searchParams: Promise<{
    slug: string;
  }>;
}) => {
  const { course } = await params;
  const { slug } = await searchParams;
  const findCourse = await getCourseBySlug({ slug: course });
  if (!findCourse) return null;
  const courseId = findCourse?._id.toString();
  const lectures = findCourse.lectures || [];
  const histories = await getHistory({ course: courseId });
  const lessonCount = await countLessonByCourseId({ courseId });
  const completePercentage =
    ((histories?.length || 0) / (lessonCount || 1)) * 100;

  return (
    <div className="sticky top-5 right-0 max-h-[calc(100svh-100px)] overflow-y-auto">
      <div className="h-3 w-full rounded-full border borderDarkMode bgDarkMode mb-2">
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-secondary w-0 transition-all duration-300"
          style={{
            width: `${completePercentage}%`,
          }}
        ></div>
      </div>
      <LessonContent
        lectures={lectures}
        course={course}
        slug={slug}
        histories={histories ? JSON.parse(JSON.stringify(histories)) : []}
      ></LessonContent>
    </div>
  );
};

export default OutlineLessonPage;
