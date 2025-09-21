const jwt = require( "jsonwebtoken" );
const { userModel } = require( "../models/index" );

const authMiddleware = ( req, res, next ) => {
    try {
        const token = req.header( "Authorization" )?.replace( "Bearer ", "" );
        if ( !token ) return res.status( 401 ).json( { success: false, message: "No token, access denied" } );

        const decoded = jwt.verify( token, process.env.JWT_SECRET || "secretKey" );

        // Attach full user info from JWT directly
        req.user = {
            _id: decoded._id,
            name: decoded.name,
            email: decoded.email,
            role: decoded.role
        };

        next();
    } catch ( error ) {
        res.status( 401 ).json( { success: false, message: "Invalid token" } );
    }
};



const checkRole = ( roles ) => {
    return ( req, res, next ) => {
        if ( !roles.includes( req.user.role ) ) {
            return res.status( 403 ).json( { success: false, message: "Access denied" } );
        }
        next();
    };
};



module.exports = { authMiddleware, checkRole };
