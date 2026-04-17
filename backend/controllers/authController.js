const { createNewUser } = require("../db/queries");
const bcrypt = require("bcryptjs");
const pool = require("../db/pool.js");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  try {
    const { firstname, lastname, dateOfBirth, gender, email, password } =
      req.body;

    if (
      !firstname ||
      !lastname ||
      !dateOfBirth ||
      !gender ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "Mauvaise entrée: vérifiez et réessayez",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await createNewUser(
      firstname,
      lastname,
      dateOfBirth,
      gender,
      email,
      hashedPassword,
    );

    res.status(201).json({
      message: "L'utilisateur a bien été créé !!",
    });
  } catch (err) {
    res.status(500).json({
      message: "Erreur interne",
    });
    console.log(err);
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    const user = rows[0];

    if (!user) {
      res.status(400).json({
        message: "L'adresse email est incorrecte !!",
      });
    } else {
      const matchPassword = await bcrypt.compare(password, user.password);

      if (!matchPassword) {
        res.status(400).json({
          message: "Le mot de passe est incorrect !!",
        });
      } else {
        const token = jwt.sign(user, process.env.JWT_SECRET_KEY);
        res.status(200).json({
          token,
        });
      }
    }
  } catch (err) {}
}

async function verifyTokenValidity(req, res) {
  const { token } = req.body;

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, payload) => {
    if (err) {
      res.status(400).json({
        message: "Le token n'est pas valide !!",
      });
    } else {
      res.status(200).json({
        message: "Le token est valide !!",
      });
    }
  });
}

module.exports = {
  registerUser,
  loginUser,
  verifyTokenValidity,
};
