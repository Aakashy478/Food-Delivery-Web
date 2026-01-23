import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KET);
 
// placing user order for frontend
const placeOrder = async (req, res) => {
    try {

        const frontend_url = "http://localhost:5174";

        const newOrder = new orderModel({
            userId: req.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        })

        await newOrder.save();
        await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

        const line_items = req.body.items.map((item) => ({
            price_data: {
                currency: "inr",
                    product_data: {
                    name: item.name,
                },
                unit_amount:item.price*100*80
            },
            quantity: item.quantity,
        }));

        line_items.push({
            price_data: {
                currency: "inr",
                product_data: {
                    name: "Delivery Charges"
                },
                unit_amount: 2 * 100 * 80
            },
            quantity: 1
        });

        const session = await stripe.checkout.sessions.create({
            line_items: line_items,
            mode: 'payment',
            success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`
        });
        res.status(200).json({ success:true,session_url:session.url });
    } catch (error) {
        console.log("Error in placeOrder:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
    }
}

const verifyOrder = async (req, res) => {
    try {
        const { orderId, success } = req.body;
        console.log(orderId,success);
        
        if (success == 'true') {
            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            res.status(200).json({ success: true, message: "Paid" });
        } else {
            const flag = await orderModel.findByIdAndDelete(orderId);
            console.log("delete:- ",flag);
            res.status(404).json({ success: true, message: "Not Paid" });
        }
    } catch (error) {
        console.log("Error in verifyOrder:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong .Please try again later." });        
    }
}

// user orders for frontend
const userOrder = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.userId });
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        console.log("Error in userOrders:- ",error.message);
        res.status(500).json({ success: false, message: "Something went wrong . Please try again later." });
    }
}

// Listing orders for admin panel
const listOrder = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.status(200).json({success:true, data:orders})
    } catch (error) {
        console.log("Error in listing Orders:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong . Please try again later." });
    }
}

// api for updating order status
const updateStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
        res.status(200).json({ success: true, message: "Status Updated" });
    } catch (error) {
        console.log("Error in update status:- ", error.message);
        res.status(500).json({ success: false, message: "Something went wrong . Please try again later." });
    }
}

export { placeOrder, verifyOrder, userOrder, listOrder,updateStatus };