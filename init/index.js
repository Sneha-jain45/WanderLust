const initData=require("./data.js")
const mongoose=require("mongoose")
const Listing=require("../models/listing.js")

main()
.then((res)=>{
    console.log("Connection successful");
})
.catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/airbnblite');
}

const initDb = async () =>{
    await Listing.deleteMany();
    initData.data=initData.data.map((obj)=> ({...obj , owner : "685bdf1657edc6d867f984b5"}))
    await Listing.insertMany(initData.data)
    console.log("Data initialized")
}

initDb();
