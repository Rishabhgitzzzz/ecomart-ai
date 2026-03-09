const mongoose = require("mongoose");

const port = process.env.PORT;

async function db(params) {

    mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("DB connected successfully");
        }).catch((err) => {
            console.log(err);
        })

}

module.exports = { db };