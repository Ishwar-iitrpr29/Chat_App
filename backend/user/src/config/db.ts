import mongoose from "mongoose";

const connectdb = async() =>{
    const url = process.env.MONGO_URL;

    if (!url){
        throw new Error("MONGO_URL is not found in env variables");
    }

    try{
        await mongoose.connect(url,{
            dbName : "Chatappmicroserviceapp"
        });
        console.log("Connected to MongoDb")
    }catch(error){
        console.error("failed to connect to Mongodb", error);
        process.exit(1);
    }
};

export default connectdb;