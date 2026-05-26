import prisma from "../config/prisma";

export const fetchApplications = async () => {
  console.log("Fetching applications from database");

  const applications = await prisma.jobApplication.findMany();

  return applications;
};
