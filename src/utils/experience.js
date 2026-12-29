const CAREER_START = new Date(2023, 9, 1);

export const getYearsOfExperience = () => {
  const now = new Date();
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
    (now.getMonth() - CAREER_START.getMonth());
  return Math.floor(months / 6) / 2;
};
