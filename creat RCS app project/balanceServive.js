</>JavaScript

// Balance Service

const userRepo = require('../repositories/userRepository');

exports.getBalance = async (phone) => {
    const user = await userRepo.findByPhone(phone);
    return `💰 Balance: R${user.balance}`;
};