module.exports = (mongoose) => {
  const { Schema } = mongoose;

  const etudiantSchema = new Schema({
    nom: { type: String, required: true, trim: true, minlength: 2 },
    prenom: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    age: { type: Number, required: true, min: 16, max: 60 },
    niveau: {
      type: String,
      enum: ['L1', 'L2', 'L3', 'M1', 'M2'],
      required: true
    },
    formation: {
      type: Schema.Types.ObjectId,
      ref: 'Formation',
      required: true
    },
    photo: { type: String, default: '' }
  }, { timestamps: true });

  etudiantSchema.method('toJSON', function toJSON() {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  return mongoose.model('Etudiant', etudiantSchema);
};
