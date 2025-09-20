// backend/index.js
import express from "express";
import jwt from "jsonwebtoken";
import cors from "cors";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { internData, companyData, InternshipPostData } from "./mongoose.js";

import dotenv from "dotenv";
dotenv.config();
console.log("ENV test:", process.env.TEST_ENV);

const app = express();
const PORT = process.env.PORT || 4000;
const SECRET = process.env.SECRET;

app.use(cors());
app.use(express.json());

// -------- Cloudinary Config --------
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

// -------- Multer Cloudinary Storage --------
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "resumes", // All uploads go into "resumes" folder
    resource_type: "auto", // auto-detect pdf, docx, image, etc.
    type: 'upload',
  },
});

const upload = multer({ storage });

// -------- File Upload Endpoint --------
app.post("/upload", authenticateToken, upload.single('file'), async (req, res) => {
  try {
    // await runMiddleware(req, res, myUploadMiddleware);

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    console.log("Uploaded file details:", JSON.stringify(req.file, null, 2));
    const interndata = await internData.findOneAndUpdate(
      { intern_username: req.user.name },
      { $set: { cv: req.file.path.toString() } },
      { new: true, upsert: false }
    )

    // cldRes.url is the public URL
    res.json({
      message: "File uploaded successfully",
      url: req.file.path,
      details: req.file,
    });
  } catch (error) {
    console.error("❌ Upload error:", error.stack || JSON.stringify(error, null, 2));
    res.status(500).json({ message: error.message });
  }
});

// -------- Intern Registration --------
app.post("/api/intern-register", async (req, res) => {
  try {
    const { username, password, resumeUrl } = req.body;
    const existing = await internData.findOne({ intern_username: username });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const created = await internData.create({
      intern_username: username,
      intern_id: password,
      cv: resumeUrl || "", // ✅ store Cloudinary resume link
    });

    const token = jwt.sign(
      { id: created._id, name: created.intern_username, role: "intern" },
      SECRET,
      { expiresIn: "1h" }
    );
    res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- Intern Login --------
app.post("/api/intern-login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await internData.findOne({ intern_username: username });
    if (!user || user.intern_id !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, name: user.intern_username, role: "intern" },
      SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- Company Registration --------
app.post("/api/company-register", async (req, res) => {
  try {
    const { companyname, password } = req.body;
    const existing = await companyData.findOne({ company_name: companyname });
    if (existing) return res.status(400).json({ message: "Company already exists" });

    const created = await companyData.create({
      company_name: companyname,
      password: password,
    });

    const token = jwt.sign(
      { id: created._id, name: created.company_name, role: "company" },
      SECRET,
      { expiresIn: "1h" }
    );
    res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- Company Login --------
app.post("/api/company-login", async (req, res) => {
  try {
    const { companyname, password } = req.body;
    const user = await companyData.findOne({ company_name: companyname });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, name: user.company_name, role: "company" },
      SECRET,
      { expiresIn: "1h" }
    );
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- JWT Middleware --------
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
}

// -------- Company Dashboard --------
app.get("/company-dashboard", authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.name}`, user: req.user });
});

// -------- Intern Dashboard --------
app.get("/intern-dashboard", authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.name}`, user: req.user });
});

// -------- Internships List --------
app.get("/internships", async (req, res) => {
  const data = await InternshipPostData.find({}).lean();
  res.json(data);
});

// -------- Admin Endpoint --------
app.get("/api/admin", authenticateToken, (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admins only" });
  res.json({ message: "Top secret admin data" });
});

// -------- Post Internship --------
app.post("/Submit-internship", authenticateToken, async (req, res) => {
  try {
    const { compdesc, role, stipend, duration, roledesc } = req.body;
    const comp = req.user.name;

    const created = await InternshipPostData.create({
      comp,
      compdesc,
      role,
      stipend,
      duration,
      roledesc,
    });

    res.status(201).json({ message: "Internship posted successfully", data: created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- Apply to Internship --------
app.post("/intern-apply", authenticateToken, async (req, res) => {
  try {
    const { id } = req.body
    const userid = req.user.id
    const internships = await InternshipPostData.findById(id).select('applicants -_id')
    if (!internships) return res.status(404).json({ applied: false });
    const applicants = internships.applicants
    for (const applicant of applicants) {
      if (applicant.toString() === userid) {
        return res.json({ applied: true })
      }
    }
    res.json({ applied: false })
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post('/apply', authenticateToken, async (req, res) => {
  try {
    const { id } = req.body
    const userid = req.user.id

    const userdetails = await internData.findById(userid).select('cv -_id')
    const cv = userdetails.cv
    if (!cv) {
      return res.json({ cv: false })
    }

    const user = await InternshipPostData.findOneAndUpdate({
      _id: id,
    },
      { $push: { applicants: userid } },
      { new: true }
    )
    if (!user) { console.log('failed') }

    const user1 = await internData.findOneAndUpdate({
      _id: userid
    },
      { $push: { applications: id } },
      { new: true }
    )

    if (user1 && user) {

      res.json({ remark: true })
    }
    else {
      res.json({ remark: false })
    }

  }
  catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
})

app.get('/internships-applied', authenticateToken, async (req, res) => {
  const userid = req.user.id
  let applied = []
  const allInternships = await InternshipPostData.find({}).lean();

  for (const internship of allInternships) {
    let applicants = internship.applicants
    for (const applicant of applicants) {
      if (applicant.toString() === userid) {
        applied.push(internship)
      }
    }
  }
  console.log(applied)
  res.json({applied: applied})

})

app.post('/internship-applicants', authenticateToken, async (req, res)=> {
  const {id}= req.body
  const internship= await InternshipPostData.findById(id)
  const applicants=internship.applicants
  let user=[]
  for (const applicant of applicants) {
    const applicantObject=await internData.findById(applicant)
    user.push(applicantObject)
  }
  res.json(user)
})

app.get('/get-internships', authenticateToken, async(req,res)=> {
  const company_name= req.user.name
  const internships= await InternshipPostData.find({comp:company_name })
  console.log(internships)
  res.json(internships)
})

app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
