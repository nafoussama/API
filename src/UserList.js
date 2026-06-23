import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">Liste des utilisateurs</h1>

      <div className="grid">
        {listOfUser.map((user) => (
          <div className="card" key={user.id}>
            <div className="avatar">
              {user.name.charAt(0)}
            </div>

            <div className="info">
              <h2>{user.name}</h2>
              <p>📧 {user.email}</p>
              <p>🏙️ {user.address.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;