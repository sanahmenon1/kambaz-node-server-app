import model from "./model.js";

const courseListSelect =
  "_id name description image startDate endDate number credits department";

export default function EnrollmentsDao() {
  async function findCoursesForUser(userId) {
    const enrollments = await model
      .find({ user: userId })
      .populate({ path: "course", select: courseListSelect });
    return enrollments.map((e) => e.course).filter(Boolean);
  }

  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((e) => e.user).filter(Boolean);
  }

  function enrollUserInCourse(userId, courseId) {
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  }

  function unenrollUserFromCourse(userId, courseId) {
    return model.deleteOne({ user: userId, course: courseId });
  }

  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }

  return {
    findCoursesForUser,
    findUsersForCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
  };
}
