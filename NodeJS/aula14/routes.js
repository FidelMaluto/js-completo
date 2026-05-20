const express = require('express');
const route = express.Router();
const homeControll = require('./src/controllers/homeControll');
const contatoControll = require('./src/controllers/contatoControll');

route.get('/', homeControll.paginaInicial);
route.post('/', homeControll.trataPost);
route.get('/contato', contatoControll.paginaInicial);

module.exports = route;
