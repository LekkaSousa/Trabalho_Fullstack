const ProductRepository = require('../repositories/ProductRepository');

class ProductService {
  async createProduct(productData) {
    // Validações de negócio, como preço não negativo
    if (productData.price < 0) {
      throw new Error('O preço do produto não pode ser negativo');
    }
    return await ProductRepository.create(productData);
  }

  async getAllProducts() {
    return await ProductRepository.findAll();
  }

  async getProductById(id) {
    const product = await ProductRepository.findById(id);
    if (!product) throw new Error('Produto não encontrado');
    return product;
  }

  async updateProduct(id, productData) {
    const product = await ProductRepository.update(id, productData);
    if (!product) throw new Error('Produto não encontrado para atualização');
    return product;
  }

  async deleteProduct(id) {
    const deleted = await ProductRepository.delete(id);
    if (!deleted) throw new Error('Produto não encontrado para exclusão');
    return { message: 'Produto excluído com sucesso' };
  }
}

module.exports = new ProductService();
