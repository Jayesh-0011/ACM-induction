import { application } from "express";
import mongoose, { Schema } from "mongoose";
import { string } from "three/tsl";
const MONGO_URI = "mongodb://127.0.0.1:27017/ACM-internDb";


mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const internSchemma= new mongoose.Schema ({
    intern_username: String,
    intern_id: String,
    cv: String,
    applications:[String]
})
const companySchema = new mongoose.Schema({
  company_name: String,
  password: String,
});

const InternshipPostSchema = new mongoose.Schema({
  comp: String,
  compdesc: String,
  role: String,
  stipend: Number,
  duration: Number,
  roledesc: String, 
  applicants: [String]
})
const companyData = mongoose.model("CompanyData", companySchema);
const internData = mongoose.model("internData", internSchemma);
const InternshipPostData= mongoose.model("InternshipPostData", InternshipPostSchema)
export {internData, companyData, InternshipPostData};
