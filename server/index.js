const mongoose = require('mongoose');

mongoose.connect(
  'mongodb+srv://jayshrishirsath1176:Jaya1176@grocerycluster.kvwwraq.mongodb.net/?retryWrites=true&w=majority&appName=GroceryCluster',
  {
    dbName: 'bookandgo', // ✅ This is required
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => {
  console.log('✅ MongoDB connected');
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err);
});
