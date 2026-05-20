import express from "express";
import morgan from "morgan";
import configurations from "../config.js";
import networkMantenimiento from "./components/mantenimiento/network.js";
const app = express();

app.use(morgan('dev'));
app.use(express.json());

//RUTAS
app.use('/api/v1/mantenimiento',networkMantenimiento);

app.listen(configurations['API'].PORT,()=>{
    console.log(`start api successfully [PORT]:${configurations['API'].PORT}`);
});