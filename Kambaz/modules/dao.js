import { v4 as uuidv4 } from "uuid";
import model from "../courses/model.js";

export default function ModulesDao() {
  async function findModulesForCourse(courseId) {
    const course = await model.findById(courseId);
    return course?.modules ?? [];
  }

  async function createModule(courseId, module) {
    const { course: _c, editing, _id, ...rest } = module;
    const newModule = { ...rest, _id: uuidv4() };
    await model.updateOne({ _id: courseId }, { $push: { modules: newModule } });
    return newModule;
  }

  async function deleteModule(courseId, moduleId) {
    return model.updateOne(
      { _id: courseId },
      { $pull: { modules: { _id: moduleId } } }
    );
  }

  async function updateModule(courseId, moduleId, moduleUpdates) {
    const course = await model.findById(courseId);
    if (!course) return null;
    const sub = course.modules.id(moduleId);
    if (!sub) return null;
    const { editing, course: _c, _id, ...updates } = moduleUpdates;
    Object.assign(sub, updates);
    await course.save();
    return sub;
  }

  return {
    findModulesForCourse,
    createModule,
    deleteModule,
    updateModule,
  };
}
