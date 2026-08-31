const crypto = require('crypto');

// Simulate multiple dice rolls
for (let i = 1; i <= 5; i++) {
    console.log("Roll", i + ":", crypto.randomInt(1, 7));
}