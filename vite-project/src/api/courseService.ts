import api from "./axios";

export interface Course {
  id: number;
  name: string;
  cost: number;
}

export interface PaginatedCourses {
  data: Course[];
  total: number;
  page: number;
  limit: number;
}


export const addCourse = async (course: {
  name: string;
  cost: number;
}): Promise<void> => {
  await api.post("/courses", course);
};

export const deleteCourse = async (courseId: number): Promise<void> => {
  await api.delete(`/courses/${courseId}`);
};

export const importCourses = async (
  courses: { name: string; cost: number }[]
): Promise<{ inserted: number; skipped: number }> => {
  const response = await api.post("/courses/import", courses);
  return response.data;
};


export const getCourses = async (
  page: number,
  limit: number
): Promise<PaginatedCourses> => {
  const res = await api.get(`/courses?page=${page}&limit=${limit}`);
  return res.data;
};

export const getAllCourses = async (): Promise<Course[]> => {
  const res = await api.get("/courses/all");
  return res.data;
};
