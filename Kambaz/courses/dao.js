import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

const courseListProjection = {
  name: 1,
  description: 1,
  image: 1,
  startDate: 1,
  endDate: 1,
  number: 1,
  credits: 1,
  department: 1,
};

export default function CoursesDao() {
  function findAllCourses() {
    return model.find({}, courseListProjection);
  }

  function createCourse(course) {
    const { _id, ...rest } = course;
    const newCourse = {
      ...rest,
      _id: uuidv4(),
      modules: rest.modules ?? [],
    };
    return model.create(newCourse);
  }

  function deleteCourse(courseId) {
    return model.deleteOne({ _id: courseId });
  }

  function updateCourse(courseId, courseUpdates) {
    return model.findByIdAndUpdate(courseId, { $set: courseUpdates }, { new: true });
  }

  return {
    findAllCourses,
    createCourse,
    deleteCourse,
    updateCourse,
  };
}
