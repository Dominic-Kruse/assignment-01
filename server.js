import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let usersData = [];

async function loadUsers() {
    fetch("https://randomuser.me/api/?results=1000")
        .then(res => {
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`)
            }
            return res.json();
        })
        .then(data => {
            usersData = data.results;
            console.log(`Loaded ${usersData.length} users`);
            return usersData;
        })
        .catch(err => {
            console.error("Error Fetching users:", err)
            throw err;
        })
};

app.get("/users", (req, res) => {
    const count = parseInt(req.query.count) || 1;
    if (usersData.length === 0) {
        return res.status(503).json({ error: "Users not loaded yet. Try again later." });
    }
    const shuffled = [...usersData].sort(() => Math.random() - 0.5);
    const results = shuffled.slice(0,count) 
    res.status(200).json({ results });

});

loadUsers().then(() => {
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`))
    
});