import express from "express";
import { checkDBConnection, syncDBConnection } from "./DB/connection.db.js";
import userController from './modules/user/user.controller.js';
import postController from './modules/post/post.controller.js';
import commentController from './modules/comment/comment.controller.js';

async function bootstrap () {
  const app = express();
  const port = 3000;
  //DB
  await checkDBConnection()
  await syncDBConnection()
  //convert json buffer data
  app.use(express.json())
  //app-Route
  app.get("/", (req, res) => res.send("Hello World!"));
  app.use("/users" , userController)
  app.use("/posts" , postController)
  app.use("/comments" , commentController)
  app.listen(port, () => console.log(`Server app listening on port ${port}!`));
}

export default bootstrap
