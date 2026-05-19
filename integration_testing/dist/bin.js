"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("./index");
const db_1 = require("./db");
console.log(db_1.connectionString);
index_1.app.listen(3000);
