import { Course } from "../types/Course";

interface Props {
  courses: Course[];
}

export default function CoursesTable({ courses }: Props) {
  return (
    <table border={1} cellPadding={8}>
      <thead>
        <tr>
          <th>Course Name</th>
          <th>Cost (₹)</th>
        </tr>
      </thead>
      <tbody>
        {courses.map((course) => (
          <tr key={course.id}>
            <td>{course.name}</td>
            <td>{course.cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}