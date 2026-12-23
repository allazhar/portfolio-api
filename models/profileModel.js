let profiles = [
  {
    id: 1,
    name: 'Allazhar Aldongarov',
    email: 'allazhar@example.com',
    professionalTitle: 'Junior Backend Developer',
    biography: 'Software Engineering student building REST APIs with Node.js and Express.'
  }
];

let nextId = 2;

function getAllProfiles() {
  return profiles;
}

function getProfileById(id) {
  return profiles.find((profile) => profile.id === id) || null;
}

function createProfile(data) {
  const newProfile = {
    id: nextId++,
    name: data.name.trim(),
    email: data.email.trim(),
    professionalTitle: data.professionalTitle.trim(),
    biography: data.biography.trim()
  };

  profiles.push(newProfile);
  return newProfile;
}

function updateProfile(id, data) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return null;
  }

  profiles[index] = {
    ...profiles[index],
    name: data.name.trim(),
    email: data.email.trim(),
    professionalTitle: data.professionalTitle.trim(),
    biography: data.biography.trim()
  };

  return profiles[index];
}

function deleteProfile(id) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return false;
  }

  profiles.splice(index, 1);
  return true;
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};