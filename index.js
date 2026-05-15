import express from "express";
import bodyParser from "body-parser";
 

const app = express();
const port = 3000;  
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
const API_URL = "https://api.animechan.io/v1";

app.get("/", (req, res) => {
    //use fetch to get a random anime quote from the API and render it on the page
    //api requires fetch to be used instead of axios, so we will use fetch instead of axios for this route
    fetch(API_URL + "/quotes/random")
        .then((response) => response.json())
        .then((data) => {
            res.render("index.ejs", { quote: data.data.content, character: data.data.character.name});
        })
        .catch((error) => {
            console.error("Error fetching random anime quote:", error);
            res.render("index.ejs", { quote: "Error fetching quote.", character: ""});
        });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);});