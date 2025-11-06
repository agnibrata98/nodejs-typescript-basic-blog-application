// import { Request, Response } from "express";
// import { UserSchemaValidate } from "../../models/user.model";
// import { authRepositories } from "../../repositories/auth.repo";
// import _ from "lodash";

// class AuthController {
//   async register(req: Request, res: Response): Promise<any> {
//     try {
//       const { error, value } = UserSchemaValidate.validate(req.body);
//       if (error) {
//         return res.status(400).json({ message: error.details[0].message });
//       }

//       // Here you would typically call a service or repository to handle user registration
//       const newUser = await authRepositories.registerUser(value);

//       // implement lodash to check undefined fields
//       if (_.isObject(newUser) && newUser.id) {
//         return res
//           .status(201)
//           .json({ message: "User registered successfully", user: newUser });
//       } else {
//         return res.status(400).json({ message: "User registration failed" });
//       }
//     } catch (error) {
//       console.log(error);
//       return res.status(500).json({ message: "Internal server error" });
//     }
//   }

//   async login(req: Request, res: Response): Promise<any> {
//     try {
//       const { email, password } = req.body;
//       if (!email || !password) {
//         return res
//           .status(400)
//           .json({ message: "Email and password are required" });
//       }

//       const { token, user } = await authRepositories.loginUser(email, password);

//       return res.status(200).json({ message: "Login successful", token, user });
//     } catch (error) {
//       console.log(error);
//       return res.status(500).json({ message: "Internal server error" });
//     }
//   }
// }

// export const authController = new AuthController();

import { Request, Response } from "express";
import { UserSchemaValidate } from "../../models/user.model";
import { authRepositories } from "../../repositories/auth.repo";
import _ from "lodash";
import { StatusCode } from "../../helper/StatusCode";

class AuthController {
  /**
   * Register Controller
   */
  async register(req: Request, res: Response): Promise<any> {
    try {
      const { error, value } = UserSchemaValidate.validate(req.body);
      if (error) {
        return res.status(StatusCode.BAD_REQUEST).json({
          success: false,
          message: error.details[0].message
        });
      }

      const result = await authRepositories.registerUser(value);

      if (result.success) {
        return res
          .status(result.statusCode)
          .json({ success: true, message: result.message, user: result.user });
      } else {
        return res
          .status(result.statusCode)
          .json({ success: false, message: result.message });
      }
    } catch (error) {
      console.error("Register Error:", error);
      return res
        .status(StatusCode.SERVER_ERROR)
        .json({ message: "Internal server error" });
    }
  }

  /**
   * Login Controller
   */
  async login(req: Request, res: Response): Promise<any> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(StatusCode.BAD_REQUEST)
          .json({ success: false, message: "Email and password are required" });
      }

      const result = await authRepositories.loginUser(email, password);

      if (result.success) {
        return res.status(result.statusCode).json({
          success: true,
          message: result.message,
          token: result.token,
          user: result.user
        });
      } else {
        return res
          .status(result.statusCode)
          .json({ success: false, message: result.message });
      }
    } catch (error) {
      console.error("Login Error:", error);
      return res
        .status(StatusCode.SERVER_ERROR)
        .json({ success: false, message: "Internal server error" });
    }
  }
}

export const authController = new AuthController();
