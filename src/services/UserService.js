const UserRepository = require('../repositories/UserRepository');

class UserService {
  async createUser(userData) {
    // Aqui poderiam ser adicionadas validações de negócio
    return await UserRepository.create(userData);
  }

  async getAllUsers() {
    return await UserRepository.findAll();
  }

  async getUserById(id) {
    const user = await UserRepository.findById(id);
    if (!user) throw new Error('Usuário não encontrado');
    return user;
  }

  async updateUser(id, userData) {
    const user = await UserRepository.update(id, userData);
    if (!user) throw new Error('Usuário não encontrado para atualização');
    return user;
  }

  async deleteUser(id) {
    const deleted = await UserRepository.delete(id);
    if (!deleted) throw new Error('Usuário não encontrado para exclusão');
    return { message: 'Usuário excluído com sucesso' };
  }
}

module.exports = new UserService();
