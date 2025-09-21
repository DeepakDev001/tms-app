// ===== tokenHelper.js =====
import { jwtDecode } from "jwt-decode";


export const getAuthHeader = () => {
    const token = localStorage.getItem( "token" );
    return {
        "Content-Type": "application/json",
        "Authorization": token ? `Bearer ${ token }` : "",
    };
};

// ===== role from token =====
export const getUserRole = () => {
    const token = localStorage.getItem( "token" );
    if ( !token ) return null;
    try {
        const decoded = jwtDecode( token );
        return decoded.role || null;
    } catch ( err ) {
        console.error( "Invalid token", err );
        return null;
    }
};;

// ===== user info from token =====
export const getUserInfo = () => {
    const token = localStorage.getItem( "token" );
    if ( !token ) return null;
    try {
        const decoded = jwtDecode( token );
        return {
            _id: decoded._id || null,
            name: decoded.name || "",
            email: decoded.email || "",
            role: decoded.role || null,
        };
    } catch ( err ) {
        console.error( "Invalid token", err );
        return null;
    }
}