import dotenv, { config } from "dotenv";

let NODE_ENV = process.env.NODE_ENV || 'development';

dotenv.config({
    path:`.env.${NODE_ENV}`
});

const configurations = {
    'API':{
        PORT:process.env.API_PORT || 3000,
    }
}

export default configurations;