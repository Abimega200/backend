const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    dob: Date,
    email: {type:String,unique:true},
    phone: String,
    address: String,
    company: String,
    position: String
});
module.exports = mongoose.model('User', userSchema);