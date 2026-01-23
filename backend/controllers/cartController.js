import userModel from '../models/userModel.js'


// Add items to user cart
const addToCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.userId);
        let cartData = await userData.cartData;

        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(req.userId, { cartData });
        res.status(200).json({ success: true, message: "Added To Cart" })
    } catch (error) {
        console.log("Error in addToCart:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
    }
}

// Remove items from user cart
const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.userId);
        let cartData = await userData.cartData;

        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1;
        }

        await userModel.findByIdAndUpdate(req.userId, { cartData });
        res.status(200).json({ success: true, message: "Removed from cart" });
    } catch (error) {
        console.log("Error in removeFromCart:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
    }
}

// Fetch user cart data
const getCart = async (req, res) => {
    try {
        const userData = await userModel.findById(req.userId);
        res.status(200).json({ success: true, cartData: userData.cartData });
    } catch (error) {
        console.log("Error in getCart:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
    }
}

export { addToCart, removeFromCart, getCart };