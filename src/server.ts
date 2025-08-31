/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server: Server;
const stateServer = async () => {
  try {


    await mongoose.connect(envVars.DB_URL);

    console.log("Connect To Db");

    server = app.listen(envVars.PORT, () => {
      console.log(`Server Is Listing On Port ${envVars.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

stateServer();

// UnhandelRejection Error

process.on("unhandledRejection", (err) => {
  console.log(
    "Unhandel Rejection Detedted ............ Server Shutting Down",
    err
  );

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
// Promise.reject(new Error("I Forgote to catch this promise"))

process.on("uncaughtException", (err) => {
  console.log("UncaughtException Detedted ............ Server shutting down", err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });

    process.exit(1);
  }
});

// throw new Error("I Forgot to handel this local error")


process.on("SIGTERM", (err) =>{
   console.log("SIGTERM Detedted ...........  server shutting down", err);
   if(server){
      server.close(()=>{
         process.exit(1)
      })
   }

   process.exit(1)

})