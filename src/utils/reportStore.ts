export const saveReportData = (data: any) => {
  localStorage.setItem("farmerReportData", JSON.stringify(data));
};

export const getReportData = () => {
  const stored = localStorage.getItem("farmerReportData");
  return stored ? JSON.parse(stored) : null;
};
