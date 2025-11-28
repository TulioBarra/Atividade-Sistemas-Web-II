const app = require("./app");

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Sales service running on port ${PORT}`);
});
