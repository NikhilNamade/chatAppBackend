import { Request,Response, NextFunction } from "express";
interface CustomError extends Error {
    status?: number;
}
// middlewares/errorHandler.js
export const errorHandler = (err:CustomError, req:Request, res:Response, next:NextFunction) => {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};


export const wrapAsyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) => {
  return (req:Request, res:Response, next:NextFunction) => {
     Promise.resolve(fn(req, res, next)).catch(next);
  };
};
