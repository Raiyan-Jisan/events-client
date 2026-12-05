const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const formatDate = (dateString) => {
  const [year, month, day] = dateString.split("-");
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
};