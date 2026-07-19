// Primary profile image is expected in public/Rohit.jpg.
// This avoids CI build failures when the photo is not committed yet.
export const profileImage = `${import.meta.env.BASE_URL}Rohit.jpg`;
export const fallbackProfileImage = `${import.meta.env.BASE_URL}profile-placeholder.svg`;
