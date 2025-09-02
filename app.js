const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const port = 3000;
const Note = require('./models/noteSchema');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

// mongoose atlas variables
// mongoose atlas variables
const dbURI = "mongodb+srv://aman_new_sharenotes_owner:noteshare@cluster0.3kt5o4n.mongodb.net/sharenotes?retryWrites=true&w=majority";



mongoose.connect(dbURI)
.then(() => console.log("✅ Connected to MongoDB Atlas"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// // mongoose connection
// mongoose.connect(dbURI).then(() => {
//     console.log("Connected to MongoDB");
// }).catch(err => {
//     console.error("MongoDB connection error:", err);
// });

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));


// home route
app.get("/", (req, res) => {
    res.render('index');
});
// new note route
app.get("/notes/new", (req, res) => {
    res.render('new_note');
});

// display all notes
app.get("/notes", async (req, res) => {
    try {
        const notes = await Note.find({});
        res.render('notes', { notes }); // You'll need to create a notes.ejs file
    } 
    catch (err) {  res.status(500).send("Error retrieving notes");  }
});

app.get("/notes/edit/:id", async (req, res) => {
    const noteId = req.params.id;
    let note = await Note.findById(noteId);
    if (note) {
        res.render('edit_note', { note });
    } else {
        res.status(404).send("Note not found");
    }
});

// update note route
app.put("/notes/edit/:id", async (req, res) => {
    const noteId = req.params.id;
    const { title, content } = req.body;
    try {
        const note = await Note.findById(noteId);
        if (note) {
            note.title = title;
            note.content = content;
            await note.save();
            res.redirect("/notes");
        } else {
            res.status(404).send("Note not found");
        }
    } catch (err) {
        res.status(500).send("Error updating note");
    }
});

// post notes route
app.post("/notes", async (req, res) => {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    try {
        await newNote.save();
        res.redirect("/notes");
    } catch (err) {
        res.status(500).send("Error saving note");
    }
});

app.delete("/notes/delete/:id", async (req,res) => {
    const noteId = req.params.id;
    try {
        await Note.findByIdAndDelete(noteId);
        res.redirect("/notes");
    } catch (err) {
        res.status(500).send("Error deleting note");
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});







// adding sample Note 
// let sampleNote = new Note({
//     title: "Sample Note",
//     content: "This is a sample note content.",
// });
// sampleNote.save().then(() => {
//     console.log("Sample note saved");
// }).catch(err => {
//     console.error("Error saving sample note:", err);
// });
