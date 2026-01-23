import mongoose from "mongoose";

export const connectDB = async () => {
    // await mongoose.connect('mongodb+srv://aakashy9083:tiger@cluster0.kxefy.mongodb.net/food-del');
    await mongoose.connect("mongodb://localhost:27017/food-delivery");
    console.log("DB connected");
}