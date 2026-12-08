"use server";
import {
  TCouseUpdateParams,
  TCreateCourseParams,
  TGetAllCourseParams,
  TUpdateCourseParams,
} from "@/types";
import { connectToDatabase } from "../mongoose";
import Course, { ICourse } from "@/database/course.model";
import { revalidatePath } from "next/cache";
import Lecture from "@/database/lecture.model";
import Lesson from "@/database/lesson.model";
import { QueryFilter } from "mongoose";
import { toSearchRegex } from "@/utils";
import { LIMIT } from "@/constants";


export async function getAllCourse(
  params: TGetAllCourseParams = { page: 1, limit: LIMIT, search: "", status: "" },
): Promise<{ courses: ICourse[]; total: number } | undefined> {
  try {
    await connectToDatabase();
    const { page = 1, limit = LIMIT, search, status } = params;
    const query: QueryFilter<typeof Course> = {};
    query._destroy = { $ne: true }; // ẩn course đã xóa
    if (search) {
      query.title = { $regex: toSearchRegex(search), $options: "i" };
    }
    if (status) query.status = status;
    const [courses, total] = await Promise.all([
      Course.find(query)
        .sort({ created_at: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Course.countDocuments(query),
    ]);
    return { courses, total };
  } catch (error) {
    console.log(error);
  }
}

export async function getCourseBySlug({
  slug,
}: {
  slug: string;
}): Promise<TCouseUpdateParams | undefined> {
  try {
    await connectToDatabase();
    const findCourse = await Course.findOne({ slug })
      .select("_id slug lectures")
      .populate({
        path: "lectures",
        model: Lecture,
        select: "_id title",
        match: {
          _destroy: false,
        },
        populate: {
          path: "lessons",
          model: Lesson,
          match: {
            _destroy: false,
          },
        },
      })
      .lean();
    return JSON.parse(JSON.stringify(findCourse));
  } catch (error) {
    console.log(error);
  }
}

export async function createCourse(params: TCreateCourseParams) {
  try {
    await connectToDatabase();
    const existCourse = await Course.findOne({ slug: params.slug });
    if (existCourse) {
      return {
        success: false,
        message: "Đường dẫn khóa học đã tồn tại",
      };
    }
    const course = await Course.create(params);
    return {
      success: true,
      data: JSON.parse(JSON.stringify(course)),
    };
  } catch (error) {
    console.log(error);
  }
}

export async function updateCourse(params: TUpdateCourseParams) {
  try {
    await connectToDatabase();
    const findCourse = await Course.findOne({ slug: params.slug });
    if (!findCourse) return;
    await Course.findOneAndUpdate({ slug: params.slug }, params.updateData, {
      new: true,
    });
    // refresh dữ liệu mới cho trang chủ
    revalidatePath(params.path || "/");
    return {
      success: true,
      message: "Cập nhật khóa học thành công",
    };
  } catch (error) {
    console.log(error);
  }
}
