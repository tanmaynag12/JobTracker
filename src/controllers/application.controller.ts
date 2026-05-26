import { Request, Response } from "express";
import { fetchApplications } from "../services/application.service";

export const getApplications = async (req: Request, res: Response) => {
  console.log("GET applications controller hit");

  const data = await fetchApplications();

  res.json(data);
};
export const createApplication = async (req: Request, res: Response) => {
  console.log("POST application controller hit");

  console.log(req.body);

  res.json({
    message: "Create application route hit",
  });
};
