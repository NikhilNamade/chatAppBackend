import mongoose from "mongoose";

const connectTomongoose = async()=>{
    await mongoose.connect(process.env.DB_URL!);
    console.log("Connected to mongoose");
}

export default connectTomongoose;