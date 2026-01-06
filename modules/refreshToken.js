import mongoose from 'mongoose';

const refreshTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  token: String,
  is_revoked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  blacklistedToken: String
});

const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);

export default RefreshToken;