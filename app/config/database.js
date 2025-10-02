import mySql from "mysql2";

const Database= mySql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "nodewithmysql"
})


export default Database