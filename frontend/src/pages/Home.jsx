import { useEffect, useState } from 'react';
import api from "../services/api";

function Home() {
    const [status, setStatus] = useState("checking status");

    const user = JSON.parse(localStorage.getItem("user") || "null"); // string to obj
    useEffect(() => {
        const checkApi = async () => {
            try{
                const response = await api.get("/check");
                setStatus(response.data.message);
            }catch(err) {
                console.error(err);
                setStatus("backend unavailabe");
            }
        };

        checkApi();
    },[])
  return (
    <main>
        <h1>Home page</h1>
        {(user?.name ? <p>User: {user.name}  </p> : <p>Status: {status}  </p>)}
    </main>
  )
}

export default Home