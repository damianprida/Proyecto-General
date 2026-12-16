import express from "express"
import authMiddleware from "../middlewares/auth.middleware.js"
import workspaceController from "../controllers/workspace.controller.js"

const workspaceRouter = express.Router()

workspaceRouter.post(
    '/',
    authMiddleware,
    workspaceController.crearEspacio
)

export default workspaceRouter
