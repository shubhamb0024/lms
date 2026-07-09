import { useState, useEffect } from "react";
import axios from "axios";

import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {

    const [page, setPage] = useState("register");
    const [userRole, setUserRole] = useState("");

    useEffect(() => {
        // Redirect to dashboard only if user is already logged in
        axios.get("http://localhost:5000/check-session", { withCredentials: true })
            .then((res) => {
                if (res.data.loggedIn) {
                    setPage("dashboard");
                    setUserRole(res.data.role);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (

        <div>

            {
                page === "register"

                ?

                <Register
                    setPage={setPage}
                />

                :

                page === "login"

                ?

                <Login
                    setPage={setPage}
                    setUserRole={setUserRole}
                />

                :

                <Dashboard 
                    setPage={setPage}
                    userRole={userRole}
                />

            }

        </div>

    );

}

export default App;