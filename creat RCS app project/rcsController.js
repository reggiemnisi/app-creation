</> JavaScript

// src/controllers/rcsContollers.js

const balanceService = require('../services/balanceServices');
const transactionService = require('../service/transactionServive');
const formatRCS = require('../utils/formatter');

exports.handleMassage = async (req, res) => {
    const { text, phone } = req.body;

    let reply;

    switch (text.toLowerCase()){
        case "Balance":
       reply = await balanceService.getBalance(phone);
       break;
       
       case "transactions":
        reply = await transactionService.getTransaction(phone);
        break;

        case "where":
            reply = await transactionService.getLocation(phone);
            break;

            default:
                reply = "Welcome \nChoose:\n- Balance\n- Transaction\n- where";


    }
    res.json(formatRcs(reply));
};