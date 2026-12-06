import Heading from "@/components/typography/Heading";
import LessonNavigation from "../LessonNavigation";
import LessonSaveUrl from "../LessonSaveUrl";
import { getCourseBySlug } from "@/lib/actions/course.actions";
import { findAllLessons } from "@/lib/actions/lesson.actions";
import VideoPlayer from "./VideoPlayer";

const PlayerLessonPage = async ({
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
  const lessonList = await findAllLessons({ course: courseId || "" });
  const lessonDetails = lessonList?.find((el) => el.slug === slug);
  if (!lessonDetails) return null;
  const currentLessonIndex =
    lessonList?.findIndex((el) => el.slug === slug) || 0;
  const nextLesson = lessonList?.[currentLessonIndex + 1];
  const prevLesson = lessonList?.[currentLessonIndex - 1];
  const videoId = lessonDetails.video_url?.split("v=").at(-1);
  return (
    <div className="mb-5">
      <LessonSaveUrl
        course={course}
        url={`/${course}/lesson?slug=${slug}`}
      ></LessonSaveUrl>
      {/* <div className="relative mb-5 aspect-video">
        {videoId ? (
          <iframe
            className="w-full h-full object-fill"
            src={`https://www.youtube.com/embed/${videoId}`}
          ></iframe>
        ) : (
          <div className="w-full h-full flex items-center justify-center bgDarkMode border borderDarkMode rounded-lg">
            <p>Video not available</p>
          </div>
        )}

      </div>
      <div className="flex items-center justify-between mb-5">
        <LessonNavigation
          nextLesson={
            !nextLesson ? "" : `/${course}/lesson?slug=${nextLesson?.slug}`
          }
          prevLesson={
            !prevLesson ? "" : `/${course}/lesson?slug=${prevLesson?.slug}`
          }
        ></LessonNavigation>
        <div></div>
      </div> */}

      {/* video MuxPlayer */}
      <VideoPlayer
        nextLesson={
          !nextLesson ? "" : `/${course}/lesson?slug=${nextLesson?.slug}`
        }
        prevLesson={
          !prevLesson ? "" : `/${course}/lesson?slug=${prevLesson?.slug}`
        }
      />
      <Heading className="mb-10">{lessonDetails.title}</Heading>
      <div className="p-5 rounded-lg bgDarkMode border borderDarkMode entry-content">
        <div
          dangerouslySetInnerHTML={{ __html: lessonDetails.content || "" }}
        ></div>
      </div>
    </div>
  );
};

export default PlayerLessonPage;
