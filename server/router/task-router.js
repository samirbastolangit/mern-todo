const express = require("express");
const router = express.Router();

const controller = require("../controller/task-controller");
const authMiddleware = require("../auth-middleware/auth-middleware");


router.route("/add-task").post(authMiddleware, controller.addtask);
router.route("/my-task").get(authMiddleware, controller.mytask );
router.put("/update-task/:id", authMiddleware, controller.updatetask);
router.delete("/delete-task/:id", authMiddleware, controller.deletetask);


module.exports = router;