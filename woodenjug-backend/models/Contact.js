import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    inquiryType:{
        type:String,
        required:true
    },

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },
    phone:{
        type:Number
    },
    company:{
        type:String
    },
    subject:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },

},
{timestamps:true},
);

export default mongoose.model("Contact",contactSchema);