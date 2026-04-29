/**
 * Product Color Swatches JavaScript
 * Devashish Enterprise - Custom Shopify Theme
 * Version: 1.0.0
 */

(function() {
  'use strict';
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwatches);
  } else {
    initSwatches();
  }
  
  function initSwatches() {
    const swatchContainers = document.querySelectorAll('.product-swatches');
    
    swatchContainers.forEach(container => {
      const swatchInputs = container.querySelectorAll('input[type="radio"]');
      const productId = swatchInputs[0]?.name.replace('color-swatch-', '');
      
      swatchInputs.forEach(input => {
        input.addEventListener('change', function() {
          handleSwatchChange(this, productId);
        });
      });
    });
  }
  
  function handleSwatchChange(input, productId) {
    if (!input.checked) return;
    
    const variantId = input.value;
    
    // Update hidden variant selector
    updateVariantSelector(variantId, productId);
    
    // Update product information
    updateProductInfo(variantId);
    
    // Trigger custom event for other scripts
    document.dispatchEvent(new CustomEvent('variant:changed', {
      detail: { variantId: variantId, productId: productId }
    }));
  }
  
  function updateVariantSelector(variantId, productId) {
    // Update main variant select
    const variantSelect = document.querySelector(`#ProductSelect-${productId}`);
    if (variantSelect) {
      variantSelect.value = variantId;
      variantSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    
    // Also update any other variant selects on the page
    const allSelects = document.querySelectorAll('select[name="id"]');
    allSelects.forEach(select => {
      if (select.querySelector(`option[value="${variantId}"]`)) {
        select.value = variantId;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }
  
  function updateProductInfo(variantId) {
    // This function integrates with your theme's variant change system
    // Most themes have their own variant change handlers
    
    // Try to find and update price
    updatePrice(variantId);
    
    // Update availability
    updateAvailability(variantId);
    
    // Update product images if needed
    updateProductImage(variantId);
  }
  
  function updatePrice(variantId) {
    // Get variant data from page
    const productData = getProductJSON();
    if (!productData) return;
    
    const variant = productData.variants.find(v => v.id == variantId);
    if (!variant) return;
    
    // Update price elements (adjust selectors based on your theme)
    const priceElements = document.querySelectorAll('.product-price, .price, [data-product-price]');
    priceElements.forEach(el => {
      const formattedPrice = formatMoney(variant.price);
      el.textContent = formattedPrice;
    });
    
    // Update compare at price if exists
    if (variant.compare_at_price > variant.price) {
      const compareElements = document.querySelectorAll('.compare-price, [data-compare-price]');
      compareElements.forEach(el => {
        const formattedCompare = formatMoney(variant.compare_at_price);
        el.textContent = formattedCompare;
        el.style.display = 'inline';
      });
    }
  }
  
  function updateAvailability(variantId) {
    const productData = getProductJSON();
    if (!productData) return;
    
    const variant = productData.variants.find(v => v.id == variantId);
    if (!variant) return;
    
    // Update add to cart button
    const addToCartBtn = document.querySelector('[name="add"], .product-form__submit, [data-add-to-cart]');
    if (addToCartBtn) {
      if (variant.available) {
        addToCartBtn.disabled = false;
        addToCartBtn.textContent = addToCartBtn.getAttribute('data-add-text') || 'Add to Cart';
      } else {
        addToCartBtn.disabled = true;
        addToCartBtn.textContent = addToCartBtn.getAttribute('data-sold-text') || 'Sold Out';
      }
    }
  }
  
  function updateProductImage(variantId) {
    const productData = getProductJSON();
    if (!productData) return;
    
    const variant = productData.variants.find(v => v.id == variantId);
    if (!variant || !variant.featured_image) return;
    
    // Find main product image
    const mainImage = document.querySelector('.product-image img, .product__media img');
    if (mainImage) {
      mainImage.src = variant.featured_image.src;
      mainImage.alt = variant.featured_image.alt || variant.name;
    }
  }
  
  function getProductJSON() {
    // Try to get product data from page
    const productScript = document.querySelector('[data-product-json], [id*="ProductJson"]');
    if (productScript) {
      try {
        return JSON.parse(productScript.textContent);
      } catch (e) {
        console.error('Error parsing product JSON:', e);
      }
    }
    return null;
  }
  
  function formatMoney(cents) {
    // Basic money formatting - adjust for your currency
    const amount = cents / 100;
    return '₹' + amount.toFixed(0);
  }
  
  // Public API
  window.DevashishSwatches = {
    init: initSwatches,
    updateVariant: function(variantId) {
      const input = document.querySelector(`input[value="${variantId}"]`);
      if (input) {
        input.checked = true;
        input.dispatchEvent(new Event('change'));
      }
    }
  };
  
})();
