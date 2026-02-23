const express = require("express");
const path = require('path')
const { connectToMongoDB } = require("./connect");
urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter")
const URL = require("./models/url");

const app = express();
const PORT = 7000;

app.set("view engine", "ejs");
app.set("views", path.resolve('./views'))

connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("MonogoDB Connected"),
);

app.use(express.json());
app.use(express.urlencoded({extended:false}))

app.use("/url", urlRoute);
app.use ("/",staticRoute);

app.get("/url/:shortID", async (req, res) => {
  const shortID = req.params.shortID;

  const entry = await URL.findOneAndUpdate(
    { ShortID: shortID },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );

  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(entry.redirectURL);
});
app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));
