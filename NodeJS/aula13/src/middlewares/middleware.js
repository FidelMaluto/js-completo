module.exports = (req, res, next) => {
    console.log('Passando no middleware global.!');
    if(req.body){
        console.log(`Postaste ${req.body}`);
    }

    next();
};
