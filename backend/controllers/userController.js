const db = require("../config/db");

// REGISTER USER
const registerUser = (req, res) => {
    const { name, email, password, address } = req.body;

    const sql =
        "INSERT INTO users(name,email,password,address,role) VALUES(?,?,?,?,?)";

    db.query(
        sql,
        [name, email, password, address, "USER"],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered Successfully"
            });
        }
    );
};

// LOGIN USER
const loginUser = (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.json({
            message: "Login Successful",
            role: result[0].role,
            user: result[0]
        });
    });
};

// GET ALL STORES
const getAllStores = (req, res) => {

    const sql = "SELECT * FROM stores";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

const addRating = (req, res) => {

    const { user_id, store_id, rating } = req.body;

    const sql =
        "INSERT INTO ratings(user_id,store_id,rating) VALUES(?,?,?)";

    db.query(sql, [user_id, store_id, rating], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Rating Added Successfully"
        });
    });
};


const updateRating = (req, res) => {

    const { user_id, store_id, rating } = req.body;

    const sql =
        "UPDATE ratings SET rating=? WHERE user_id=? AND store_id=?";

    db.query(sql, [rating, user_id, store_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Rating Updated Successfully"
        });
    });
};

const getAverageRating = (req, res) => {

    const storeId = req.params.storeId;

    const sql =
        "SELECT AVG(rating) AS averageRating FROM ratings WHERE store_id=?";

    db.query(sql, [storeId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result[0]);
    });
};

const getDashboardStats = (req, res) => {

    const sql = `
    SELECT
    (SELECT COUNT(*) FROM users) AS totalUsers,
    (SELECT COUNT(*) FROM stores) AS totalStores,
    (SELECT COUNT(*) FROM ratings) AS totalRatings
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result[0]);
    });
};

const getStoreRatings = async (req, res) => {
  try {
    const [result] = await db.query(`
      SELECT
        stores.id,
        stores.name,
        ROUND(AVG(ratings.rating),1) as avgRating
      FROM stores
      LEFT JOIN ratings
      ON stores.id = ratings.store_id
      GROUP BY stores.id
    `);

    res.json(result);

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error"
    });
  }
};

const getAllStoresAdmin = (req, res) => {

    const sql =
        "SELECT id,name,email,address FROM stores";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

const getAllUsers = (req, res) => {

    const sql = "SELECT id,name,email,address,role FROM users";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};


module.exports = {
    registerUser,
    loginUser,
    getAllStores,
    addRating,
    updateRating,
    getAverageRating,
    getDashboardStats,
    getStoreRatings,
    getAllUsers,
    getAllStoresAdmin
};