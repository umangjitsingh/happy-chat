import jwt from "jsonwebtoken";

export function generateToken(id){
    return jwt.sign(
        { id }, 
        process.env.JWT_SECRET, 
        {
            expiresIn: '10d',
            algorithm: 'HS256'  // Explicitly specify signing algorithm
        }
    );
}

// Verify and decode token
export function verifyToken(token) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']  // Only allow HS256 algorithm
        });
    } catch (error) {
        throw new Error('Invalid or expired token');
    }
}