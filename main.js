const readFilePromise = require("./readFile");

readFilePromise()
    .then((data) => {
        console.log("Welcoming:");
        console.log(data);
    })
    .catch((err) => {
        console.log("Error:", err);
    });