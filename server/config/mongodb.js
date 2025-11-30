import mongoose from "mongoose";

const connectDB = async ()=>{

  mongoose.connection.on('connected',()=>{
    console.log("mongodb server activated")
  })
  mongoose.connect(`${process.env.MONGO_DB_URI}`)
}
export default connectDB;