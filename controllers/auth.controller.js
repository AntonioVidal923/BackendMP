const { pool, poolConnect, sql } = require("../db");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    await poolConnect;

    const { Usuario, PasswordHash } = req.body;

    const result = await pool.request()
        .input("Usuario", sql.VarChar(50), Usuario)
        .input("PasswordHash", sql.VarChar(255), PasswordHash)
        .execute("sp_LoginUsuario");

    const user = result.recordset[0];

    if (!user) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Crear el token
    const token = jwt.sign(
        {
            id: user.IdUsuario,
            rol: user.Rol,
            nombre: user.Nombre
        },
        "MI_SECRETO", // cámbialo luego por process.env.JWT_SECRET
        { expiresIn: "8h" }
    );

    res.json({
        message: "Login exitoso",
        token,
        usuario: user
    });
};
