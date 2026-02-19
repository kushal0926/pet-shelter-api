export const validateNumericId = (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        res.status(400).json({ message: "Pet ID must be a number" });
    }
    else {
        next();
    }
};
