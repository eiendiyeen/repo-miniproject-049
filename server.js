const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Halo Azure App Service");
});

app.get("/waktu", (req, res) => {
  res.json({
    serverTime: new Date().toISOString()
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server berjalan");
});
