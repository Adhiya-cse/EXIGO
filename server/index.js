import "dotenv/config";
import app from "./app.js";

const port = 5000;

app.listen(port, () => {
  console.log(`EXIGO backend listening on port ${port}`);
});
