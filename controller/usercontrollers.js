import * as userServices from "../services/userservices.js";

export const createaccount = async (req, res) => {
    try {
        const result = await userServices.createaccount(req.body || {});

        res.status(201).json({
            success: true,
            message: result
        });
    } catch (error) {
        console.error(error);

        res.status(error.statusCode || 500).json({
            success: false,
            error: error.statusCode
                ? error.message
                : "Internal Server Error."
        });
    }
};

export const login = async (req, res) => {
    try {
        const result = await userServices.login(req.body || {});

        res.status(200).json({
            success: true,
            message: result
        });
    } catch (error) {
        console.error(error);

        res.status(error.statusCode || 500).json({
            success: false,
            error: error.statusCode
                ? error.message
                : "Internal Server Error."
        });
    }
};