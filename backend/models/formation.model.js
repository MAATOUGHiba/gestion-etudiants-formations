module.exports = (mongoose) => {
  const { Schema } = mongoose;

  const formationSchema = new Schema({
    nom: { type: String, required: true, trim: true, minlength: 2 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    duree: { type: String, trim: true, maxlength: 50, default: '' },
    domaine: { type: String, trim: true, maxlength: 100, default: '' }
  }, { timestamps: true });

  formationSchema.method('toJSON', function toJSON() {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  return mongoose.model('Formation', formationSchema);
};
