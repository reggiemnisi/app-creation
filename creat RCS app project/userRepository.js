</> JavaScripts

// User Repository

const users = [
    {
        phone: "+27637485081",
        balance: 4520.75,
        transactions: [
            {merchant: "Checkers", amount: 350, location: "menlyn"},
            {merchant: "UNIQ", amount: 120.78, location: "centurion"}
        ]

    }
];

exports.findByPhone = async (phone) => {
    return users.find(u => u.phone === phone);
};