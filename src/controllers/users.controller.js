const db = require('../config/firebase');

// 📌 Obtener usuarios
const getUsers = async (req, res) => {
  try {
    const snapshot = await db.collection('users').get();

    const users = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// 📌 Crear usuario
const createUser = async (req, res) => {
  try {
    const docRef = await db.collection('users').add(req.body);

    res.json({
      id: docRef.id,
      ...req.body
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// 📌 Actualizar usuario
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection('users').doc(id).update(req.body);

    res.send('Usuario actualizado');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// 📌 Eliminar usuario
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection('users').doc(id).delete();

    res.send('Usuario eliminado');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser
};