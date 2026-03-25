const mongoose = require('mongoose');

mongoose.connect('YOUR_MONGODB_URI')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

module.exports = mongoose;