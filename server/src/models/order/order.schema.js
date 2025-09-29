const mongoose = require( "mongoose" );
const { Schema } = mongoose;

const productSchema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "user", required: true },
        orderNumber: { type: String, unique: true },
        products: [
            {
                productId: { type: Schema.Types.ObjectId, ref: "product", required: true },
                name: { type: String },
                price: { type: Number },
                quantity: { type: Number, default: 1 },
            },
        ],
        amount: { type: Number, required: true },
        currency: { type: String, default: "INR" },
        paymentStatus: { type: String, default: "pending" },
        paymentIntentId: { type: String },
    },
    { timestamps: true }

);



module.exports = productSchema;