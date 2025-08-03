import app from "./app.js";

process.loadEnvFile();
app.get("/", (req, res) => res.send("Hello CRM!"));

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

