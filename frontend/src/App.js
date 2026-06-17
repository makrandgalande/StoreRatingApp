import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [storeRatings, setStoreRatings] = useState([]);
  const [users, setUsers] = useState([]);
  const [allStores, setAllStores] = useState([]);
  const [isRegister, setIsRegister] = useState(false);
const [name, setName] = useState("");
const [address, setAddress] = useState("");

  const loadDashboardStats = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/api/users/dashboard-stats"
    );

    setStats(res.data);

  } catch (err) {
    console.log(err);
  }
};



  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        {
          email,
          password,
        }
      );

      alert(res.data.message);

      if (res.data.role === "ADMIN") {
  setUser({
    ...res.data.user,
    isAdmin: true,
  });
} 
else if (res.data.role === "OWNER") {
  setUser({
    ...res.data.user,
    isOwner: true,
  });
}
else {
  setUser(res.data.user);
}



      const storesRes = await axios.get(
        "http://localhost:5000/api/users/stores"
      );

      setStores(storesRes.data);

      loadDashboardStats();

      const usersRes = await axios.get(
  "http://localhost:5000/api/users/all-users"
);

setUsers(usersRes.data);

const storesAdminRes = await axios.get(
  "http://localhost:5000/api/users/all-stores"
);

setAllStores(storesAdminRes.data);

      const ratingsRes = await axios.get(
  "http://localhost:5000/api/users/store-ratings"
);

setStoreRatings(ratingsRes.data);

    } catch (err) {
      alert("Invalid Login");
      console.log(err);
    }
  };

  const handleRatingChange = (storeId, value) => {
  setRatings({
    ...ratings,
    [storeId]: value,
  });
};

  const addRating = async (storeId) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/users/rating",
      {
        user_id: user.id,
        store_id: storeId,
        rating: ratings[storeId] || 5,
      }
    );

    alert(res.data.message);

  } catch (err) {
    console.log(err);
    alert("Rating Failed");
  }
};
const registerUser = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/users/register",
      {
        name,
        email,
        password,
        address,
      }
    );

    alert(res.data.message);
    setIsRegister(false);

  } catch (err) {
    console.log(err);
    alert("Registration Failed");
  }
};

if (user?.isAdmin) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
      }}
    >
      <nav
        className="navbar navbar-dark"
        style={{
          background:
            "linear-gradient(135deg,#141e30,#243b55)",
        }}
      >
        <div className="container-fluid">
          <span className="navbar-brand">
            👑 Admin Dashboard
          </span>

          <button
            className="btn btn-outline-light"
            onClick={() => setUser(null)}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        <div
          className="mb-4 p-4"
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            borderRadius: "15px",
          }}
        >
          <h2>Welcome Admin</h2>
          <p>
            Manage users, stores and ratings
          </p>
        </div>

        <div className="row">

          <div className="col-md-4">
            <div
              className="card text-white"
              style={{
                background:
                  "linear-gradient(135deg,#4facfe,#00f2fe)"
              }}
            >
              <div className="card-body text-center">
                <h4>Total Users</h4>
                <h1>{stats.totalUsers}</h1>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card text-white"
              style={{
                background:
                  "linear-gradient(135deg,#43e97b,#38f9d7)"
              }}
            >
              <div className="card-body text-center">
                <h4>Total Stores</h4>
                <h1>{stats.totalStores}</h1>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card text-white"
              style={{
                background:
                  "linear-gradient(135deg,#fa709a,#fee140)"
              }}
            >
              <div className="card-body text-center">
                <h4>Total Ratings</h4>
                <h1>{stats.totalRatings}</h1>
              </div>
            </div>
          </div>

        </div>

        <div className="card mt-5">
  <div className="card-body">

    <h3>All Users</h3>

    <table className="table table-bordered">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.role}</td>
          </tr>
        ))}
      </tbody>
    </table>

  </div>
</div>

<div className="card mt-4">
  <div className="card-body">

    <h3>All Stores</h3>

    <table className="table table-bordered">

      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Address</th>
        </tr>
      </thead>

      <tbody>
        {allStores.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.address}</td>
          </tr>
        ))}
      </tbody>

    </table>

  </div>
</div>

      </div>
    </div>
  );
}

if (user?.isOwner) {
  return (
    <div className="container mt-5">

      <h1>🏪 Store Owner Dashboard</h1>

      <div className="card p-4 mt-4">
        <h3>My Store</h3>

        <p>
          Store Name: DMart
        </p>

        <p>
          Average Rating: ⭐ 4.5
        </p>

        <p>
          Total Reviews: 10
        </p>
      </div>

      <button
        className="btn btn-danger mt-3"
        onClick={() => setUser(null)}
      >
        Logout
      </button>

    </div>
  );
}

  if (user) {
  return (
    <div
  style={{
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
  }}
>

 <nav
  className="navbar navbar-dark"
  style={{
    background: "linear-gradient(135deg,#141e30,#243b55)",
  }}
>
        <div className="container-fluid">
          <span className="navbar-brand">
            ⭐ Store Rating Platform
          </span>

          <button
            className="btn btn-outline-light"
            onClick={() => setUser(null)}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        <div
  className="mb-4 p-4"
  style={{
    background: "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "white",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  }}
>
  <h2>Welcome, {user.name}</h2>
  <p className="mb-0">
    Rate your favorite stores and share feedback.
  </p>
</div>

        <div className="row mb-4">

  <div className="col-md-4">
  <div
    className="card text-white border-0 shadow-lg"
    style={{
      background: "linear-gradient(135deg,#4facfe,#00f2fe)",
      borderRadius: "15px",
    }}
  >
    <div className="card-body text-center">
      <h5>Total Users</h5>
      <h1>{stats.totalUsers}</h1>
    </div>
  </div>
</div>

<div className="col-md-4">
  <div
    className="card text-white border-0 shadow-lg"
    style={{
      background: "linear-gradient(135deg,#43e97b,#38f9d7)",
      borderRadius: "15px",
    }}
  >
    <div className="card-body text-center">
      <h5>Total Stores</h5>
      <h1>{stats.totalStores}</h1>
    </div>
  </div>
</div>

<div className="col-md-4">
  <div
    className="card text-white border-0 shadow-lg"
    style={{
      background: "linear-gradient(135deg,#fa709a,#fee140)",
      borderRadius: "15px",
    }}
  >
    <div className="card-body text-center">
      <h5>Total Ratings</h5>
      <h1>{stats.totalRatings}</h1>
    </div>
  </div>

</div>

</div></div>  
<div
  className="d-flex justify-content-center my-3"
>
  <input
    type="text"
    className="form-control shadow-sm"
    placeholder="🔍 Search Store..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "85%",
      height: "45px",
      borderRadius: "10px",
    }}
  />
</div>
 <h3
  className="text-center mb-5"
  style={{
    color: "white",
    fontSize: "42px",
    fontWeight: "bold",
  }}
>
  Available Stores
</h3>

        <div className="row justify-content-center">
         {stores
  .filter((store) =>
    store.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((store) => (
            <div className="col-md-3" key={store.id}>
              <div
  
  className="card shadow mb-4"
  style={{
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "20px",
  transition: "0.3s",
  maxWidth: "380px",
  margin: "auto",
  color: "white",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
}}
>

                <div className="card-body">

                 <h4
  style={{
    color: "#60a5fa",
    fontWeight: "bold",
  }}
>
  🏪 {store.name}
</h4>

                  <p style={{ color: "#e2e8f0" }}>
  <strong>Email:</strong> {store.email}
</p>

<p style={{ color: "#e2e8f0" }}>
  <strong>Address:</strong> {store.address}
</p>

<p>
  <strong>Average Rating:</strong>{" "}
  {
    storeRatings.find(
      (r) => r.id === store.id
    )?.avgRating || 0
  } ⭐
</p>
    <select
  className="form-select mb-3"
  style={{
    background: "rgba(255,255,255,0.1)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.2)",
  }}
>
  
                    <option value="1">⭐ 1 Star</option>
                    <option value="2">⭐⭐ 2 Star</option>
                    <option value="3">⭐⭐⭐ 3 Star</option>
                    <option value="4">⭐⭐⭐⭐ 4 Star</option>
                    <option value="5">⭐⭐⭐⭐⭐ 5 Star</option>
                  </select>

                  <button
                    className="btn btn-success w-100"
                    onClick={() => addRating(store.id)}
                  >
                    ⭐ Give Rating
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    
        );
      }

      if (isRegister) {
  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-md-5">

          <div className="card shadow p-5">

            <h2 className="text-center mb-4">
              Register User
            </h2>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
            />

            <button
              className="btn btn-success w-100"
              onClick={registerUser}
            >
              Register
            </button>

            <button
              className="btn btn-link mt-3"
              onClick={() =>
                setIsRegister(false)
              }
            >
              Back To Login
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}


  return (
  <div className="container">
    <div className="row justify-content-center mt-5">
      <div className="col-md-4">
        <div className="card shadow p-5">
          <h2 className="text-center mb-4">
            Store Rating Platform
          </h2>

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={loginUser}
            className="btn btn-primary w-100"
          >
            Login
          </button>

          <button
  className="btn btn-link mt-3"
  onClick={() => setIsRegister(true)}
>
  New User? Register Here
</button>
        </div>
      </div>
    </div>
  </div>
);
}



export default App;