import { useEffect, useState } from 'react';
import api from "../services/api";

function Home() {
    const [status, setStatus] = useState("checking status");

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
        <p>Status: {status} </p>
    </main>
  )
}

export default Home