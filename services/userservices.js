import * as userModels from "../models/usermodels.js";
import ValidationError from "../utils/ValidationError.js";
import validator from "validator";
import bcrypt from "bcryptjs";

export const createaccount = async (user) => {
    const name = typeof user?.name === "string" ? user.name.trim() : "";
    const email = typeof user?.email === "string"
        ? user.email.trim().toLowerCase()
        : "";
    const password = typeof user?.password === "string"
        ? user.password
        : "";

    if (!name || !email || !password) {
        throw new ValidationError(
            400,
            "Name, email and password are required."
        );
    }

    if (!validator.isEmail(email)) {
        throw new ValidationError(
            400,
            "Invalid email format."
        );
    }

    if (!validator.isStrongPassword(password)) {
        throw new ValidationError(
            400,
            "Password is not strong enough."
        );
    }

    const existingUser = await userModels.findUserByEmail(email);

    if (existingUser) {
        throw new ValidationError(
            409,
            "An account with this email already exists."
        );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModels.insert(name, email, hashedPassword);

    return "Account created successfully!";
};

export const login = async (user) => {
    const email = typeof user?.email === "string"
        ? user.email.trim().toLowerCase()
        : "";
    const password = typeof user?.password === "string"
        ? user.password
        : "";

    if (!email || !password) {
        throw new ValidationError(
            400,
            "Email and password are required."
        );
    }

    const existingUser = await userModels.findUserByEmail(email);

    if (!existingUser) {
        throw new ValidationError(
            401,
            "Invalid email or password."
        );
    }

    const isCorrectPassword = await bcrypt.compare(
        password,
        existingUser.password
    );

    if (!isCorrectPassword) {
        throw new ValidationError(
            401,
            "Invalid email or password."
        );
    }

    return "Login successfully!";
};