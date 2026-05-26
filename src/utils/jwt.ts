import jwt from "jsonwebtoken";

const JWT_SECRET: string = process.env.JWT_SECRET || "";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing");
}

interface JwtPayload {
  userId: string;
}

function generateToken(userId: string) {
  const payload: JwtPayload = {
    userId,
  };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "7d",
  });

  return token;
}

function verifyToken(token: string) {
  const decoded = jwt.verify(token, JWT_SECRET);

  return decoded;
}

export { generateToken, verifyToken };