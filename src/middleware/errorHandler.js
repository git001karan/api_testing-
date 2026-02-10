module.exports = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        message: 'Internal Server Error'
    });
};
