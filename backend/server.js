const express = require("express");
const cors = require("cors");
const session = require("express-session");
const mysql = require("mysql2");


const app = express();

const db = mysql.createConnection({
    host: "localhost",
    user:"root",
    password: "",
    database : "library"
});

db.connect((err)=>{
    if(err)
        return console.log(err);
    else 
        console.log("MySQL Connected Successfully");
});

const multer = require("multer");

const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

app.use(express.static("public",{
    index:false
}));

app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false
    }
}));

app.use("/uploads", express.static("uploads"));

app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

function checkAdmin(req,res,next){
    if(req.session.user && req.session.user.role === "admin"){
        next();
    }else{
        res.status(401).send("Unauthorized");
    }
}

app.post("/register", (req, res) => {

    const { email, password } = req.body;

    const role = "student";

    db.query(
        "INSERT INTO users(email,password,role) VALUES(?,?,?)",
        [email, password, role],
        (err) => {

            if(err)
                return res.status(500).send(err);

            res.send("Registration Successful");

        }
    );

});

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {

            if (err)
                return res.status(500).send("Database Error");

            if (result.length > 0) {

                req.session.user = result[0];

                res.json({
                    message: "Login Successful",
                    role: result[0].role
                });

            } else {

                res.status(401).send("Invalid Email or Password");

            }

        }
    );

});

app.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Logout failed");
        }
        res.send("Logout successful");
    });
});

app.get("/check-session", (req, res) => {
    if (req.session.user) {
        res.json({
            loggedIn: true,
            role: req.session.user.role
        });
    } else {
        res.json({
            loggedIn: false
        });
    }
});

app.post("/books", checkAdmin, upload.single("image"), (req, res) => {

    const {
        title,
        description,
        price,
        status,
        quantity
    } = req.body;

    const image = req.file.filename;

    db.query(
        `INSERT INTO books
        (image, title, description, price, status, quantity)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            image,
            title,
            description,
            price,
            status,
            quantity
        ],
        (err) => {

            if (err)
                return res.status(500).send(err);

            res.send("Book Added Successfully");

        }
    );

});

app.get("/books", (req, res) => {

    db.query(
        "SELECT * FROM books",
        (err, result) => {

            if (err)
                return res.status(500).send(err);

            const books = result.map(book => ({
                ...book,
                image: `http://localhost:5000/uploads/${book.image}`
            }));

            res.json(books);

        }
    );

});

app.put("/books/:id",checkAdmin, (req, res) => {

    const id = req.params.id;

    const {
        title,
        description,
        price,
        status,
        quantity
    } = req.body;

    db.query(
        `UPDATE books
         SET
            title=?,
            description=?,
            price=?,
            status=?,
            quantity=?
         WHERE id=?`,
        [
            title,
            description,
            price,
            status,
            quantity,
            id
        ],
        (err) => {

            if (err)
                return res.status(500).send(err);

            res.send("Book Updated Successfully");

        }
    );

});

app.delete("/books/:id",checkAdmin, (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM books WHERE id=?",
        [id],
        (err) => {

            if (err)
                return res.status(500).send(err);

            res.send("Book Deleted Successfully");

        }
    );

});

app.listen(5000,()=>{
    console.log("Server Listening at 5000 port.");
})

app.get("/",(req,res)=>{
    res.send("Node server is running");
});