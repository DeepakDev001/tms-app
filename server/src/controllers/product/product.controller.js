const { productModel } = require( "../../models/index" );


// === Create Product
exports.createProduct = async ( req, res ) => {
    try {
        const { name, price, description, image } = req.body;

        const product = new productModel( {
            name,
            price,
            description,
            image,
        } );

        await product.save();

        res.status( 201 ).json( {
            success: true,
            message: "Product created successfully",
            data: product,
        } );
    } catch ( error ) {
        res.status( 400 ).json( { success: false, message: error.message } );
    }
};

// === Get All Products (pagination)
exports.getProducts = async ( req, res ) => {
    try {
        const { page = 1, limit = 10 } = req.query;

        const products = await productModel
            .find()
            .skip( ( page - 1 ) * limit )
            .limit( Number( limit ) )
            .sort( { createdAt: -1 } );

        const count = await productModel.countDocuments();

        res.json( {
            success: true,
            message: "Products fetched successfully",
            page: Number( page ),
            totalPages: Math.ceil( count / limit ),
            count,
            data: products,
        } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};

// === Get Single Product by ID
exports.getProductById = async ( req, res ) => {
    try {
        const product = await productModel.findById( req.params.id );
        if ( !product )
            return res.status( 404 ).json( { success: false, message: "Product not found" } );

        res.json( { success: true, data: product } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};

// === Update Product
exports.updateProduct = async ( req, res ) => {
    try {
        const { name, price, description, image } = req.body;

        const product = await productModel.findByIdAndUpdate(
            req.params.id,
            { name, price, description, image },
            { new: true, runValidators: true }
        );

        if ( !product )
            return res.status( 404 ).json( { success: false, message: "Product not found" } );

        res.json( {
            success: true,
            message: "Product updated successfully",
            data: product,
        } );
    } catch ( error ) {
        res.status( 400 ).json( { success: false, message: error.message } );
    }
};

// === Delete Product
exports.deleteProduct = async ( req, res ) => {
    try {
        const product = await productModel.findByIdAndDelete( req.params.id );

        if ( !product )
            return res.status( 404 ).json( { success: false, message: "Product not found" } );

        res.json( { success: true, message: "Product deleted successfully" } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};
