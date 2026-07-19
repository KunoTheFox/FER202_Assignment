/* ============================================
   EditProduct.jsx - Edit Existing Product Page
   ============================================ */

import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getProductById, updateProduct } from '../services/productService';
import '../styles/ProductForm.css';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [sizeSmall, setSizeSmall]       = useState(false);
  const [sizeMedium, setSizeMedium]     = useState(false);
  const [sizeLarge, setSizeLarge]       = useState(false);
  const [servingSize, setServingSize]   = useState('');
  const [available, setAvailable] = useState(true);

  const [nameError, setNameError] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [discountPriceError, setDiscountPriceError] = useState('');
  const [imageError, setImageError] = useState('');
  const [ingredientsError, setIngredientsError] = useState('');
  const [sizeError, setSizeError] = useState('');
  const [servingSizeError, setServingSizeError]   = useState('');

  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setFetchError('');
        const data = await getProductById(id);
        setName(data.name);
        setCategory(data.category);
        setDescription(data.description);
        setPrice(String(data.price));
        setDiscountPrice(String(data.discountPrice));
        setImage(data.image);
        setIngredients(data.ingredients || '');
        setSizeSmall(data.size?.includes('Small') || false);
        setSizeMedium(data.size?.includes('Medium') || false);
        setSizeLarge(data.size?.includes('Large') || false);
        setServingSize(data.servingSize || '');
        setAvailable(data.available !== undefined ? data.available : true);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  function validateForm() {
    let isValid = true;
    setNameError(''); setCategoryError(''); setDescriptionError('');
    setPriceError(''); setDiscountPriceError(''); setImageError('');
    setIngredientsError('');
    setSizeError('');
    setServingSizeError('');

    if (name.trim() === '') { setNameError('Product name is required.'); isValid = false; }
    if (category === '') { setCategoryError('Please select a category.'); isValid = false; }
    if (description.trim() === '') { setDescriptionError('Description is required.'); isValid = false; }

    const priceNumber = Number(price);
    if (price === '' || isNaN(priceNumber) || priceNumber <= 0) {
      setPriceError('Price must be a number greater than 0.'); isValid = false;
    }

    const discountPriceNumber = Number(discountPrice);
    if (discountPrice === '' || isNaN(discountPriceNumber) || discountPriceNumber <= 0) {
      setDiscountPriceError('Discount price must be a number greater than 0.'); isValid = false;
    }

    if (priceNumber > 0 && discountPriceNumber > 0 && discountPriceNumber > priceNumber) {
      setDiscountPriceError('Discount price cannot be higher than the original price.'); isValid = false;
    }

    if (image.trim() === '') { setImageError('Image URL is required.'); isValid = false; }
    if (ingredients.trim() === '') { setIngredientsError('Ingredients are required.'); isValid = false; }
    if (!sizeSmall && !sizeMedium && !sizeLarge) { setSizeError('At least one size is required.'); isValid = false; }
    if (servingSize.trim() === '') { setServingSizeError('Amount per serving is required.'); isValid = false; }

    return isValid;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    const updatedProduct = {
      name: name.trim(),
      category: category,
      description: description.trim(),
      price: Number(price),
      discountPrice: Number(discountPrice),
      image: image.trim(),
      ingredients: ingredients.trim(),
      size: [sizeSmall && 'Small', sizeMedium && 'Medium', sizeLarge && 'Large'].filter(Boolean).join(', '),
      servingSize: servingSize.trim(),
      available: available
    };

    try {
      setSubmitting(true);
      setSubmitError('');
      await updateProduct(id, updatedProduct);
      navigate('/manager'); // Redirect back to manager dashboard
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="page-container"><p className="status-loading">Loading product data...</p></div>;
  if (fetchError) return (
    <div className="page-container">
      <p className="status-error">{fetchError}</p>
      <Link to="/manager" className="btn btn-secondary" style={{ marginTop: '16px' }}>← Back to Dashboard</Link>
    </div>
  );

  return (
    <div className="page-container">
      <h1 className="form-page-title">Edit Product</h1>

      <div style={{ marginBottom: '20px' }}>
        <Link to="/manager" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#c27e36', fontWeight: 'bold', textDecoration: 'none' }}>
          ← Back to Products
        </Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} noValidate>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            {/* LEFT COLUMN */}
            <div>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Product Name *</label>
                <input
                  id="name"
                  type="text"
                  className={`form-input ${nameError ? 'form-input-error' : ''}`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {nameError && <p className="form-error-message">{nameError}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="category">Category *</label>
                <select
                  id="category"
                  className={`form-select ${categoryError ? 'form-input-error' : ''}`}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">-- Select a category --</option>
                  <option value="Bread">Bread</option>
                  <option value="Cookies">Cookies</option>
                  <option value="Pastries">Pastries</option>
                  <option value="Desserts">Desserts</option>
                </select>
                {categoryError && <p className="form-error-message">{categoryError}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  className={`form-textarea ${descriptionError ? 'form-input-error' : ''}`}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ minHeight: '130px' }}
                />
                {descriptionError && <p className="form-error-message">{descriptionError}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="ingredients">Ingredients *</label>
                <textarea
                  id="ingredients"
                  className={`form-textarea ${ingredientsError ? 'form-input-error' : ''}`}
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  style={{ minHeight: '130px' }}
                />
                {ingredientsError && <p className="form-error-message">{ingredientsError}</p>}
              </div>

              <div className="form-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                <input
                  id="available"
                  type="checkbox"
                  checked={available}
                  onChange={(e) => setAvailable(e.target.checked)}
                  style={{ width: '20px', height: '20px' }}
                />
                <label className="form-label" htmlFor="available" style={{ margin: 0 }}>Available In Stock</label>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="price">Price ($) *</label>
                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    className={`form-input ${priceError ? 'form-input-error' : ''}`}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  {priceError && <p className="form-error-message">{priceError}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="discountPrice">Discount Price ($) *</label>
                  <input
                    id="discountPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    className={`form-input ${discountPriceError ? 'form-input-error' : ''}`}
                    value={discountPrice}
                    onChange={(e) => setDiscountPrice(e.target.value)}
                  />
                  {discountPriceError && <p className="form-error-message">{discountPriceError}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Size Options *</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <label style={{ flex: 1, border: sizeSmall ? '2px solid var(--color-primary)' : '1px solid var(--color-border)', borderRadius: '6px', padding: '8px 5px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backgroundColor: sizeSmall ? '#fdf9f5' : '#fff', fontSize: '0.85rem' }}>
                    <input type="checkbox" checked={sizeSmall} onChange={(e) => setSizeSmall(e.target.checked)} style={{ marginRight: '5px' }} /> SMALL
                  </label>
                  <label style={{ flex: 1, border: sizeMedium ? '2px solid var(--color-primary)' : '1px solid var(--color-border)', borderRadius: '6px', padding: '8px 5px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backgroundColor: sizeMedium ? '#fdf9f5' : '#fff', fontSize: '0.85rem' }}>
                    <input type="checkbox" checked={sizeMedium} onChange={(e) => setSizeMedium(e.target.checked)} style={{ marginRight: '5px' }} /> MEDIUM
                  </label>
                  <label style={{ flex: 1, border: sizeLarge ? '2px solid var(--color-primary)' : '1px solid var(--color-border)', borderRadius: '6px', padding: '8px 5px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backgroundColor: sizeLarge ? '#fdf9f5' : '#fff', fontSize: '0.85rem' }}>
                    <input type="checkbox" checked={sizeLarge} onChange={(e) => setSizeLarge(e.target.checked)} style={{ marginRight: '5px' }} /> LARGE
                  </label>
                </div>
                {sizeError && <p className="form-error-message">{sizeError}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="servingSize">Amount per Serving *</label>
                <input
                  id="servingSize"
                  type="text"
                  placeholder="e.g. 1 loaf, 3 pieces"
                  className={`form-input ${servingSizeError ? 'form-input-error' : ''}`}
                  value={servingSize}
                  onChange={(e) => setServingSize(e.target.value)}
                />
                {servingSizeError && <p className="form-error-message">{servingSizeError}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="image">Image URL *</label>
                <input
                  id="image"
                  type="text"
                  className={`form-input ${imageError ? 'form-input-error' : ''}`}
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
                {imageError && <p className="form-error-message">{imageError}</p>}
              </div>

              <div style={{ marginTop: '20px' }}>
                {image ? (
                  <img src={image} alt="Preview" style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                ) : (
                  <div style={{ width: '100%', height: '240px', borderRadius: '8px', border: '1px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>No Image</div>
                )}
              </div>
            </div>
          </div>

          {submitError && <p className="form-submit-error">⚠️ {submitError}</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
            <Link to="/manager" className="btn btn-secondary">Cancel</Link>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditProduct;
