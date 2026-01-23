import foodModel from "../models/foodModel.js";
import fs from 'fs';


// add food item
const addFood = async (req, res) => {
  try {
      const image = req.file ? req.file.filename : null;
      const { name, description, price, category } = req.body;

      const newFoodItem = new foodModel({ name, description, price, image, category});

      await foodModel.create(newFoodItem);
      res.status(200).json({ success: true, message: "Food Added" });
  } catch (error) {
      console.log("Error in addFood:- ", error.message);
      res.status(500).json({success:false, message:"Something went wrong. Please try again later."});
    
  };
}

// All food list
const foodList = async (req, res) => {
    try {
        const foods = await foodModel.find();

        res.status(200).json({ success: true, data: foods });
    } catch (error) {
        console.log("Error in foodList:- ", error.message);
        res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
    }
}

// remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => { });

        await foodModel.findByIdAndDelete(req.body.id);
        res.status(200).json({ success: true, message: "Food removed" });
    } catch (error) {
        console.log(("Error in removeFood:- ", error.message));
        res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
        
    }
}

export { addFood, foodList, removeFood};
// 4:07:31