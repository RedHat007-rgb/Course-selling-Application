import express from "express";
import { userRouter } from "./routes/userRoute";
import { adminRouter } from "./routes/adminRoute";
import { connect } from "./db";

const app = express();

app.use(express.json());
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("hello world");
});

const main = async () => {
  try {
    await connect();
    app.listen(3000, () =>
      console.log("server is listening to port 3000......")
    );
  } catch (error) {
    console.log(error);
    return;
  }
};
main();
