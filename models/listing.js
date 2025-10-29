const mongoose=require("mongoose")
const Review=require("./review.js")

// main()
// .then((res)=>{
//     console.log("Connection successful");
// })
// .catch((err)=>{
//     console.log(err);
// })

// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/airbnblite');
// }


const listingSchema=new mongoose.Schema({
    title : {
        type : String,
        required : true,
    },
    description : String,
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1750513309434-028e597d8f8f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        set: (v) => v === "" ? "https://images.unsplash.com/photo-1750513309434-028e597d8f8f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
    },
    price : Number,
    location : String,
    country : String, 
    reviews : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Review"
        }
    ],
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
})

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id : {$in : listing.reviews}})
    }
})
const Listing=mongoose.model("Listing", listingSchema);
module.exports = Listing;
