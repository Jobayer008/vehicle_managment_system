import { Request, Response } from "express";
import { vehicleServices } from "./vehicle.service";

const createVehicle =  async (req: Request, res: Response) => {

  try {
    const result =await vehicleServices.createVehicle(req.body);
    // console.log(result);
    res.status(201).json({
      success: true,
      message: "Data Instered Successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getVehicle = async (req: Request, res: Response) => {
  try {
    const result =await vehicleServices.getVehicle();

    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) { 
    res.status(500).json({
      success: false,
      message: err.message,
      datails: err,
    });
  }
}

const getSingleVehicle =  async (req: Request, res: Response) => {
  // console.log(req.params.userId);
  try {
    const result =await vehicleServices.getSingleVehicle(req.params.vehicleId as string)

    if(result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Vehicle fetched successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const updateVehicle =  async (req: Request, res: Response) => {
  // console.log(req.params.id);
  const { vehicle_name, type , registration_number, daily_rent_price, availability_status} = req.body;
  try {
    const result =await vehicleServices.updateVehicle(vehicle_name, type , registration_number, daily_rent_price, availability_status,req.params.vehicleId as string)

    if(result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const deleteVehicle = async (req: Request, res: Response) => {
  console.log(req.params.id);
  try {
    const result = await vehicleServices.deleteVehicle(req.params.vehicleId!);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Vehicle deleted successfully",
        data: result.rows,
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export const vehicleControllers = {
    createVehicle,deleteVehicle,updateVehicle,getVehicle,getSingleVehicle
}