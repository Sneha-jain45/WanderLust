const express=require("express")
const router=express.Router({mergeParams : true})
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const Review=require("../models/review.js")
const {reviewSchema}=require("../schema.js")
const Listing=require("../models/listing.js")
const ReviewController=require("../Controllers/reviews.js")

const validateReview = (req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(404,errMsg);
    }
    else{
        next();
    }
}


// Reviews  
router.post("/", validateReview , wrapAsync(ReviewController.createReview))

// Delete Review
router.delete("/:reviewId", wrapAsync(ReviewController.destroyReview))

module.exports=router;