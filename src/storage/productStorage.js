// TODO: Implement localStorage-based persistence using JSON.parse / JSON.stringify.
// Use this key for storage:
export const STORAGE_KEY = 'a1_products';



// TODO: return an array of products from localStorage (or [] if none) Read Storage
export function getAllProducts() {
 try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// TODO: persist a product into storage
export function addProduct(product) {
  const products = getAllProducts();
  const newProduct = {
    ...product,
    id: Date.now().toString()
  };

  const updateProducts = [...products, newProduct];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updateProducts));
  return updateProducts;
}

// TODO: remove a product by id and persistf
export function removeProduct(id) {
  const products = getAllProducts();
  
  const updateProducts = products.filter (
    product => product.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updateProducts));
  return updateProducts;
}
