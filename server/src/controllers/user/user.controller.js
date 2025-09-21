const bcrypt = require( "bcryptjs" );
const jwt = require( "jsonwebtoken" );
const { userModel } = require( "../../models/index" );

// Register User
exports.registerUser = async ( req, res ) => {
    try {
        const { name, email, password, role } = req.body;

        //=== check dynamically fileds 
        const requiredFields = { name, email, password };
        for ( const [ key, value ] of Object.entries( requiredFields ) ) {
            if ( !value || value.toString().trim() === "" ) {
                return res.status( 400 ).json( {
                    success: false,
                    message: `${ key } is required`,
                } );
            }
        }

        //=== Check if user already exists
        const existingUser = await userModel.findOne( { email } );
        if ( existingUser ) {
            return res.status( 400 ).json( {
                success: false,
                message: `${ email } already registered. Please use a different email.`,
            } );
        }

        //===== Hash password before save
        const hashedPassword = await bcrypt.hash( password, 10 );

        const newUser = new userModel( {
            name,
            email,
            password: hashedPassword,
            role,
        } );

        const userData = await newUser.save();

        res.status( 201 ).json( {
            success: true,
            message: `User ${ name } added successfully!`,
            data: userData,
        } );

    } catch ( error ) {
        res.status( 500 ).json( {
            success: false,
            message: "Failed to register user. Error: " + error.message,
        } );
    }
};


exports.loginUser = async ( req, res ) => {
    try {
        const { email, password } = req.body;

        if ( !email || !password ) {
            return res.status( 400 ).json( {
                success: false,
                message: "Email and password are required",
            } );
        }

        const user = await userModel.findOne( { email } );
        if ( !user ) {
            return res.status( 401 ).json( {
                success: false,
                message: "Invalid email or password",
            } );
        }

        // Compare passwords
        const isMatch = await bcrypt.compare( password, user.password );
        if ( !isMatch ) {
            return res.status( 401 ).json( {
                success: false,
                message: "Invalid email or password",
            } );
        }

        // Generate JWT
        // const token = jwt.sign(
        //     { id: user._id, role: user.role },
        //     process.env.JWT_SECRET || "secretKey",
        //     { expiresIn: "1h" }
        // );

        const token = jwt.sign(
            { _id: user._id, name: user.name, email: user.email, role: user.role },
            process.env.JWT_SECRET || "secretKey",
            { expiresIn: "1h" }
        );
        // Remove password before returning user
        const userData = user.toObject();
        delete userData.password;

        res.status( 200 ).json( {
            success: true,
            message: "Login successful",
            token,
            user: userData,
        } );

    } catch ( error ) {
        res.status( 500 ).json( {
            success: false,
            message: "Login failed. Error: " + error.message,
        } );
    }
};

// Get All Registered Users
exports.getAllUsers = async ( req, res ) => {
    try {
        const users = await userModel.find().select( "-password" ); // exclude password

        if ( users.length > 0 ) {
            return res.status( 200 ).json( {
                success: true,
                message: "Users fetched successfully.",
                count: users.length,
                data: users,
            } );
        } else {
            return res.status( 200 ).json( {
                success: true,
                message: "No users found.",
                data: [],
            } );
        }

    } catch ( error ) {
        res.status( 500 ).json( {
            success: false,
            message: "Failed to get users. Error: " + error.message,
        } );
    }
};

