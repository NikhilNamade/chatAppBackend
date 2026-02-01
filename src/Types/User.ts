import { Request } from "express";
import { Multer } from "multer";

export interface UserType{
    _id:String,
    phoneNo:String,
    name?:String,
    proiflepic?:String
};

export interface FileRequest extends Request {
    file?: Express.Multer.File;
}