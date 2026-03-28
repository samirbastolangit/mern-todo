const taskmodel = require("../utils/task-model");

// ADD TASK
const addtask = async (req, res) => {
  try {
    const { title, status, importance, date, description } = req.body;

    const taskAdded = await taskmodel.create({
      title,
      status,
      importance,
      date,
      description,
      userId: req.userId,
    });

    if (taskAdded) {
      res.status(200).json({
        message: "task added",
        tasks: taskAdded,
      });
    } 
    else {
      res.status(400).json({
        message: `problem generated while adding task`,
      });
    }
  } catch (error) {
    res.status(400).json({
      message: "problem generated while adding task",
      err: error,
    });
  }
};

// GET MY TASKS
const mytask = async (req, res) => {
  try {
    const tasks = await taskmodel.find({
      userId: req.userId,
    });
    res.status(200).json({
      message: "tasks fetched successfully",
      tasks: tasks,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
};

// UPDATE TASK
const updatetask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const { title, status, importance, date, description } = req.body;

    // only update task if it belongs to logged-in user
    const updatedTask = await taskmodel.findOneAndUpdate(
      { _id: taskId, userId: req.userId },
      { title, status, importance, date, description },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Error updating task",
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating task",
      err: error.message,
    });
  }
};

// DELETE TASK
const deletetask = async (req, res) => {
  try {
    const taskId = req.params.id;

    const deletedTask = await taskmodel.findOneAndDelete({
      _id: taskId,
      userId: req.userId,
    });

    if (!deletedTask) {
      return res.status(404).json({
        message: "Error deleting task",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task: deletedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task",
      err: error.message,
    });
  }
};

module.exports = { addtask, mytask, updatetask, deletetask };