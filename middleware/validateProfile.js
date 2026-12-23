function validateProfile(req, res, next) {
  const { name, email, professionalTitle, biography } = req.body || {};

  const missingFields = [];
  if (!name || typeof name !== 'string' || !name.trim()) {
    missingFields.push('name');
  }
  if (!email || typeof email !== 'string' || !email.trim()) {
    missingFields.push('email');
  }
  if (!professionalTitle || typeof professionalTitle !== 'string' || !professionalTitle.trim()) {
    missingFields.push('professionalTitle');
  }
  if (!biography || typeof biography !== 'string' || !biography.trim()) {
    missingFields.push('biography');
  }

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: `Missing or invalid required fields: ${missingFields.join(', ')}`
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Invalid email format'
    });
  }

  next();
}

module.exports = validateProfile;