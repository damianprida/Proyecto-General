import express from "express"
import authController from "../controllers/auth.controller.js"

const authRouter = express.Router()

authRouter.post(
    "/register",
    authController.register
)

authRouter.post(
    '/login',
    authController.login
)

authRouter.get(
    '/verify-email/:token',
    authController.verifyEmail
)

authRouter.post(
    '/resend-verification-email',
    authController.resendVerificationEmail
)

authRouter.post(
    '/forgot-password',
    authController.forgotPassword
)

authRouter.post(
    '/reset-password/:resetToken',
    authController.resetPassword
)

export default authRouter
