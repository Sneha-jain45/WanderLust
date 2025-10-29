const express=require("express")
const router=express.Router()
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const Listing=require("../models/listing.js")
const {isLoggedIn, isowner,validateListing}=require("../middleware.js")
const ListingController=require("../Controllers/listings.js")

// Index Route
router.get("/",wrapAsync(ListingController.index))

// new route
router.get("/new",isLoggedIn, ListingController.renderNewForm)

// show route
router.get("/:id" ,wrapAsync(ListingController.showListing))

// create route
router.post("/" ,isLoggedIn,  wrapAsync( ListingController.createListing))

// Edit route
router.get("/:id/edit",isLoggedIn, isowner, wrapAsync(ListingController.renderEditForm ))

// update route
router.patch("/:id",isLoggedIn, isowner,  wrapAsync( ListingController.updateListing))

// Delete Route
router.delete("/:id",isLoggedIn, isowner, wrapAsync( ListingController.destroyListing))

module.exports=router;