const profileModel = require('../models/profileModel');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function getProfiles(req, res, next) {
  try {
    const profiles = profileModel.getAllProfiles();
    res.status(200).json({
    count: profiles.length,
    data: profiles
    });
  } catch(err) {
    next(err);
  }
}

function getProfile(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Profile ID must be a positive integer' });
    }

    const profile = profileModel.getProfileById(id);
    if (!profile) {
      return res.status(404).json({ error: `Profile with id ${id} not found` });
    }

    res.status(200).json({ data: profile });
  } catch (err) {
    next(err);
  }
}

function createProfile(req, res, next) {
  try {
    const created = profileModel.createProfile(req.body);
    res.status(201).json({
      message: 'Profile created successfully',
      data: created
    });
  } catch (err) {
    next(err);
  }
}

function updateProfile(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Profile ID must be a positive integer' });
    }

    const updated = profileModel.updateProfile(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: `Profile with id ${id} not found` });
    }

    res.status(200).json({
      message: 'Profile updated successfully',
      data: updated
    });
  } catch (err) {
    next(err);
  }
}

function deleteProfile(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Profile ID must be a positive integer' });
    }

    const deleted = profileModel.deleteProfile(id);
    if (!deleted) {
      return res.status(404).json({ error: `Profile with id ${id} not found` });
    }

    res.status(200).json({ message: `Profile with id ${id} deleted successfully` });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};