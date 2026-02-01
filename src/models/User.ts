import mongoose,{Schema,Document} from "mongoose";

export interface IUser extends Document{
    phoneNo:String,
    name?:String,
    profilepic?:String
}

const User = new Schema<IUser>({
    phoneNo:{
        type:String,
        required:true,
        unique:true,
    },
    name:{
        type:String,
    },
    profilepic:{
        type:String,
    }
});

const UserSchema = mongoose.model<IUser>("User", User);
export default UserSchema;