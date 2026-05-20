const express = require('express');
const app = express();
const routes = require('./routes');
const path = require('path');
const helmet = require('helmet');
const csrf = require('csurf');
const  { 
    meuMiddle, 
    checkError, 
    csrfMiddleware }   = require('./src/middlewares/middleware');

    app.use(helmet());
    
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
    app.use(express.static(path.resolve(__dirname, 'public')));
    
    app.set('views', path.resolve(__dirname, 'src', 'views'));
    app.set('view engine', 'ejs');
    
    app.use(csrf());

    app.use(meuMiddle);
    app.use(checkError);
    app.use(csrfMiddleware);

    app.use(routes);


app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
});
