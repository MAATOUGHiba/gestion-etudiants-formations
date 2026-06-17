module.exports = (mongoose) => {
  const { Schema } = mongoose;

  const adminSchema = new Schema({
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true }
  }, { timestamps: true });

  adminSchema.method('toJSON', function toJSON() {
    const { __v, _id, password, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  return mongoose.model('Admin', adminSchema);
};
