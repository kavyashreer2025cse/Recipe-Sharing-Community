const mongoose = require('mongoose')

const recipeSchema = mongoose.Schema({
    title : {
        type : String,
        required : [true,"Please Enter the title of Dish"]
    },
    description : {
        type : String,
        required : [true,"Please Enter the description of Dish"]
    },
    image : {
        type : String,
        required : [true,"Please Enter the image of Dish"]
    },
    ingredients : {
        type : [String],
        required : [true,"Please Enter the ingredients of Dish"]
    },
    instructions : {
        type : [String],
        required : [true,"Please Enter the instructions of Dish"]
    },
    category : {
        type : String,
        enum: ["Breakfast", "Lunch", "Dinner", "Snacks", "Drinks", "Dessert"],
        required : [true,"Please Enter the category of Dish"]
    },
    cookingTime : {
        type : Number,
        required : [true,"Please Enter the cooking Time of Dish"]
    },

    //timestamp gives created and updated time not user id who created it
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},{timestamp : true})

const recipesModel = mongoose.model("Recipes",recipeSchema)

module.exports = recipesModel