</> JavaScript

// Transaction Service

const userRepo = require('../repositories/repository');

exports.getTransaction = async (phone) => {
    const user = await userRepo.findByPhone(phone);
    return user.transactions.map(t => `${t.merchant}: R${t.amount}`).join('\n');
};

exports.getLocations = async (phone) => {
    const user = await userRepo.findByPhone(phone);
    return user.transactions.map(t => `📍 ${t.location} - R${t.amount}`).join('\n');
}