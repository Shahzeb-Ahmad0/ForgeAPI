import mongoose from "mongoose";
import apis from "./init.js";
import User from "./user.js";
import dotenv from "dotenv";
dotenv.config();

const dbUrl = process.env.DATABASE_URL;

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(dbUrl);
}

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    auth: {
        type: String,
        required: true, 
    },
    description: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        required: true, 
    },
    reviews: {
        type: Number,
        required: true,
    },
    premium: {
        type: Boolean,
        required: true,
    },
});

const Api = mongoose.model("Api", userSchema);


async function initialize() {
    await Api.deleteMany({});
    await Api.insertMany(apis);
}

export default Api;