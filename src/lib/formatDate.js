const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const formatDate = (dateString) => {
  const [year, month, day] = dateString.split("-");
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
};

export const getTomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};