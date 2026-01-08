
const express = require("express");
const cors = require("cors");
const clientRoutes = require("./routes/clients");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static('.'));

app.use("/api/clients", clientRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ message: "Server Error", error: err.message });
});

app.listen(3000, () => console.log("Server running on port 3000"));
