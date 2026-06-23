import { readData, writeData, generateId } from '../utils/fileStore.js';

const VALID_CATEGORIES = ['Pizza', 'Burger', 'Pasta', 'Drinks', 'Desserts'];

export function getAllProducts(req, res) {
  try {
    const products = readData('products.json');
    const { category, search, featured } = req.query;

    let filtered = [...products];

    if (category && category !== 'all') {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          (p.nameAr && p.nameAr.includes(search)) ||
          (p.descriptionAr && p.descriptionAr.includes(search))
      );
    }

    if (featured === 'true') {
      filtered = filtered.filter((p) => p.featured);
    }

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
}

export function getProductById(req, res) {
  try {
    const products = readData('products.json');
    const product = products.find((p) => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch product', error: error.message });
  }
}

export function createProduct(req, res) {
  try {
    const { name, nameAr, description, descriptionAr, price, category, categoryAr, image, featured } = req.body;

    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ message: 'Name, description, price, category, and image are required' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
    }

    const products = readData('products.json');
    const newProduct = {
      id: generateId('prod'),
      name,
      nameAr: nameAr || name,
      description,
      descriptionAr: descriptionAr || description,
      price: parseFloat(price),
      category,
      categoryAr: categoryAr || category,
      image,
      featured: featured || false,
    };

    products.push(newProduct);
    writeData('products.json', products);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create product', error: error.message });
  }
}

export function updateProduct(req, res) {
  try {
    const products = readData('products.json');
    const index = products.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updated = { ...products[index], ...req.body, id: products[index].id };

    if (req.body.price) {
      updated.price = parseFloat(req.body.price);
    }

    if (req.body.category && !VALID_CATEGORIES.includes(req.body.category)) {
      return res.status(400).json({ message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
    }

    products[index] = updated;
    writeData('products.json', products);

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update product', error: error.message });
  }
}

export function deleteProduct(req, res) {
  try {
    const products = readData('products.json');
    const index = products.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const deleted = products.splice(index, 1)[0];
    writeData('products.json', products);

    res.json({ message: 'Product deleted', product: deleted });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete product', error: error.message });
  }
}

export { VALID_CATEGORIES };
