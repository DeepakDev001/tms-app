const mongoose = require( "mongoose" );
const { Schema } = mongoose;

const productSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        price: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
            default: '',
        },
        image: {
            type: String,
            default: '',
        }
    },
    {
        timestamps: true,
    }
);



module.exports = productSchema;
