import mongoose from 'mongoose';

const blacklistSchema = new mongoose.Schema({
    token: { type: String, required: true, index: true },
    createdAt: { type: Date, default: Date.now, expires: '1d' } //TTL 
});

const Blacklist = mongoose.model('Blacklist', blacklistSchema);
export default Blacklist;