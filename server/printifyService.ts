import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

// Use the Printify API token from environment or provided token
const PRINTIFY_API_TOKEN = process.env.PRINTIFY_API_TOKEN || 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6IjEwODljZjdkYzNlZDA4Y2QyNGExMmJhM2NmMjM5MGFhMjg5ODk3YmQ3M2ExNjc2ZDM3NjM0NDdmNjFmNGMyNTkzNWZjNzE5YzhjOTEwOTRmIiwiaWF0IjoxNzQ2MzQ1NDc2Ljc3Njg2NCwibmJmIjoxNzQ2MzQ1NDc2Ljc3Njg2NiwiZXhwIjoxNzc3ODgxNDc2Ljc3MDEwMiwic3ViIjoiMTM5MjExNTQiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.hbxh1XRxW13Jd7SKHpo2iTwhhWrdybB2hlbFT0-R6yMT2yFeQK1D29oyPoafR-nWruf4V4LHQvTULNJ3PAGETQ80u5FioQjrPQJeY-SMWe-AcioSnESQKFaws69dU2yWWfVzl8vuc_-vDqb3zG_Um78X-2MJihQ5xc1xAlot3RSYy3W7OGzdDDStloPwXXDfy5d5hQjuev9IEuASeuXQf2UEVMEmOUsXDWvRnuo2MtuBq0xf5eRv2TrnE_Cz1AnhQT_KvONG8R7ONbBojMx8eOimDo1j-zTTwQaHi8YZM7Tv7PKhFk5b7YFglMET8t50lnYrEUqjMLtnPsuZoP71NqfBjSqcz4oA9MzExUWQVW2Dy5Az5-xIayITCf_VUs4LmDONXUWBU3EDjJ10lUwpakHouMHNkz2SRL43BZwRMKUg6fprTbe_TGZtNedFLMsM-AOpszlisHRv_ykkiKQRXn3z6OdIEnj6bWDGxBz61O5JC8ShlmQcUceM0J2fldo5C-rsrjILaUnudOpV5nB6cFk46p9vwhTG4YsMvOT5TzlpDBg30QMgajJhJt-e1kL75tGflkxu5voooPWPUWR-3caco_jJvIyq5qdVweZm9iC7SyA8W9ox4fjr-eg8DvfSpZx59xEWFhxKh8l8kb0EVNZjZO2sCiS-c6MJImB1-iY';

// Printify API Base URL
const PRINTIFY_API_BASE = 'https://api.printify.com/v1';

/**
 * Printify Service - A wrapper for interacting with the Printify API
 */
class PrintifyService {
  private apiToken: string;
  
  constructor(apiToken: string) {
    this.apiToken = apiToken;
  }

  /**
   * Make a request to the Printify API
   * @param endpoint The endpoint path (e.g., '/shops')
   * @param method HTTP method
   * @param body Request body (for POST/PUT requests)
   */
  async makeRequest(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
    body?: object
  ) {
    try {
      // Configure request options
      const options: any = {
        method,
        headers: {
          'Authorization': `Bearer ${this.apiToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      };

      // Add body for POST and PUT requests
      if ((method === 'POST' || method === 'PUT') && body) {
        options.body = JSON.stringify(body);
      }

      // Make the request
      console.log(`Making ${method} request to Printify: ${PRINTIFY_API_BASE}${endpoint}`);
      const response = await fetch(`${PRINTIFY_API_BASE}${endpoint}`, options);
      
      if (!response.ok) {
        let errorMessage = `Printify API request failed: ${response.status} ${response.statusText}`;
        try {
          const errorData = await response.json();
          errorMessage += ` - ${JSON.stringify(errorData)}`;
        } catch (e) {
          // If we can't parse the error as JSON, just use the status
        }
        throw new Error(errorMessage);
      }
      
      // For 204 No Content responses
      if (response.status === 204) {
        return { success: true };
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error making Printify API request:', error);
      throw error;
    }
  }

  /**
   * Get a list of shops
   */
  async getShops() {
    return this.makeRequest('/shops.json');
  }

  /**
   * Get a specific shop by ID
   * @param shopId The shop ID
   */
  async getShop(shopId: string) {
    return this.makeRequest(`/shops/${shopId}.json`);
  }

  /**
   * Get a list of products for a shop
   * @param shopId The shop ID
   */
  async getProducts(shopId: string) {
    return this.makeRequest(`/shops/${shopId}/products.json`);
  }

  /**
   * Get a specific product
   * @param shopId The shop ID
   * @param productId The product ID
   */
  async getProduct(shopId: string, productId: string) {
    return this.makeRequest(`/shops/${shopId}/products/${productId}.json`);
  }

  /**
   * Create a new product in a shop
   * @param shopId The shop ID
   * @param productData The product data
   */
  async createProduct(shopId: string, productData: any) {
    return this.makeRequest(`/shops/${shopId}/products.json`, 'POST', productData);
  }

  /**
   * Update an existing product
   * @param shopId The shop ID
   * @param productId The product ID
   * @param productData The updated product data
   */
  async updateProduct(shopId: string, productId: string, productData: any) {
    return this.makeRequest(`/shops/${shopId}/products/${productId}.json`, 'PUT', productData);
  }

  /**
   * Delete a product
   * @param shopId The shop ID
   * @param productId The product ID
   */
  async deleteProduct(shopId: string, productId: string) {
    return this.makeRequest(`/shops/${shopId}/products/${productId}.json`, 'DELETE');
  }

  /**
   * Publish a product
   * @param shopId The shop ID
   * @param productId The product ID
   * @param publishData Publishing options
   */
  async publishProduct(shopId: string, productId: string, publishData: any) {
    return this.makeRequest(`/shops/${shopId}/products/${productId}/publish.json`, 'POST', publishData);
  }

  /**
   * Get a list of catalog blueprints (product templates)
   */
  async getBlueprints() {
    return this.makeRequest('/catalog/blueprints.json');
  }

  /**
   * Get details for a specific blueprint
   * @param blueprintId The blueprint ID
   */
  async getBlueprint(blueprintId: number) {
    return this.makeRequest(`/catalog/blueprints/${blueprintId}.json`);
  }

  /**
   * Get print providers for a blueprint
   * @param blueprintId The blueprint ID
   */
  async getPrintProviders(blueprintId: number) {
    return this.makeRequest(`/catalog/blueprints/${blueprintId}/print_providers.json`);
  }

  /**
   * Get variants for a blueprint and print provider
   * @param blueprintId The blueprint ID
   * @param providerId The print provider ID
   */
  async getVariants(blueprintId: number, providerId: number) {
    return this.makeRequest(`/catalog/blueprints/${blueprintId}/print_providers/${providerId}/variants.json`);
  }

  /**
   * Upload an image to Printify
   * @param fileName The file name
   * @param imageUrl URL of the image to upload (must be accessible by Printify)
   */
  async uploadImageFromUrl(fileName: string, imageUrl: string) {
    const uploadData = {
      file_name: fileName,
      url: imageUrl
    };
    return this.makeRequest('/uploads/images.json', 'POST', uploadData);
  }

  /**
   * Get a list of orders for a shop
   * @param shopId The shop ID
   */
  async getOrders(shopId: string) {
    return this.makeRequest(`/shops/${shopId}/orders.json`);
  }

  /**
   * Get a specific order
   * @param shopId The shop ID
   * @param orderId The order ID
   */
  async getOrder(shopId: string, orderId: string) {
    return this.makeRequest(`/shops/${shopId}/orders/${orderId}.json`);
  }

  /**
   * Create a new order
   * @param shopId The shop ID
   * @param orderData The order data
   */
  async createOrder(shopId: string, orderData: any) {
    return this.makeRequest(`/shops/${shopId}/orders.json`, 'POST', orderData);
  }

  /**
   * Calculate shipping costs for an order
   * @param shopId The shop ID
   * @param shippingData The shipping data
   */
  async calculateShipping(shopId: string, shippingData: any) {
    return this.makeRequest(`/shops/${shopId}/orders/shipping.json`, 'POST', shippingData);
  }

  /**
   * Test the Printify API connection
   */
  async testConnection() {
    try {
      const shops = await this.getShops();
      return {
        success: true,
        message: 'Printify API connection successful',
        data: shops
      };
    } catch (error) {
      console.error('Printify API connection test failed:', error);
      return {
        success: false,
        message: 'Printify API connection failed',
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  /**
   * Create a festival-themed product
   * @param shopId The shop ID
   * @param festivalName The festival name
   * @param designImageUrl The design image URL
   * @param productType The product type (e.g., t-shirt, hoodie)
   * @param description Product description
   */
  async createFestivalProduct(
    shopId: string,
    festivalName: string,
    designImageUrl: string,
    productType: 'tshirt' | 'hoodie' | 'mug' | 'tote' | 'poster' | 'tank' | 'hat' | 'phonecase' = 'tshirt',
    description: string = ''
  ) {
    try {
      // Map product type to blueprint ID
      const blueprintMap: Record<string, number> = {
        tshirt: 9, // Women's Favorite Tee
        hoodie: 77, // Unisex Heavy Blend™ Hooded Sweatshirt
        mug: 68, // Mug 11oz
        tote: 238, // Organic Cotton Tote
        poster: 97, // Satin Posters
        tank: 141, // Women's Tri-Blend Racerback Tank
        hat: 403, // Dad Hat
        phonecase: 250 // iPhone Case
      };
      
      const blueprintId = blueprintMap[productType];
      if (!blueprintId) {
        throw new Error(`Invalid product type: ${productType}`);
      }
      
      // 1. Upload the design image
      const uploadResult = await this.uploadImageFromUrl(
        `${festivalName.replace(/\s+/g, '-')}-design.png`,
        designImageUrl
      ) as { id: string };
      
      if (!uploadResult.id) {
        throw new Error('Failed to upload design image');
      }
      
      // Get blueprint details and first print provider
      const blueprint = await this.getBlueprint(blueprintId);
      const providers = await this.getPrintProviders(blueprintId) as { id: number }[];
      
      if (!providers.length) {
        throw new Error('No print providers available for this product');
      }
      
      const providerId = providers[0].id;
      
      // Get variants for this blueprint and provider
      const variantsResponse = await this.getVariants(blueprintId, providerId) as { variants: any[] };
      
      // For products with many variants, we want to be selective to avoid API limits
      // Get only a subset of variants based on the product type
      let variantIds: number[] = [];
      
      if (variantsResponse.variants.length > 100) {
        // For products with many variants, select a smaller subset of popular sizes/colors
        const popularSizes = ['S', 'M', 'L', 'XL'];
        const popularColors = ['Black', 'White', 'Navy', 'Red'];
        
        // Filter for variants that match popular sizes and colors
        let filteredVariants = variantsResponse.variants.filter((variant: any) => {
          if (!variant.title) return false;
          
          const title = variant.title.toLowerCase();
          // Check if variant title contains any popular size
          const hasPopularSize = popularSizes.some(size => 
            title.includes(size.toLowerCase())
          );
          
          // Check if variant title contains any popular color
          const hasPopularColor = popularColors.some(color => 
            title.includes(color.toLowerCase())
          );
          
          return hasPopularSize && hasPopularColor;
        });
        
        // If we still have too many, take just the first 50
        if (filteredVariants.length > 50) {
          filteredVariants = filteredVariants.slice(0, 50);
        }
        
        variantIds = filteredVariants.map((v: any) => v.id);
      } else {
        // For products with fewer variants, use all of them
        variantIds = variantsResponse.variants.map((variant: any) => variant.id);
      }
      
      // Make sure we don't exceed API limits
      if (variantIds.length > 100) {
        variantIds = variantIds.slice(0, 100);
      }
      
      // Create product data
      const productData = {
        title: `${festivalName} ${productType.charAt(0).toUpperCase() + productType.slice(1)}`,
        description: description || `Official merchandise for ${festivalName}. Limited edition festival ${productType}.`,
        blueprint_id: blueprintId,
        print_provider_id: providerId,
        variants: variantsResponse.variants.map((variant: any, index) => {
          // Set appropriate prices based on product type
          let price = 2499; // Default $24.99
          
          switch(productType) {
            case 'mug':
              price = 1499; // $14.99
              break;
            case 'tote':
              price = 1999; // $19.99
              break;
            case 'hat':
              price = 2199; // $21.99
              break;
            case 'poster':
              price = 1899; // $18.99
              break;
            case 'phonecase':
              price = 2299; // $22.99
              break;
            case 'hoodie':
              price = 3499; // $34.99
              break;
            case 'tank':
              price = 2299; // $22.99
              break;
          }
          
          // Only enable variants that are in the variantIds array (max 100)
          const isEnabled = variantIds.includes(variant.id);
          
          return {
            id: variant.id,
            price: price,
            is_enabled: isEnabled
          };
        }),
        print_areas: {
          front: {
            variant_ids: variantIds,
            placeholders: [
              {
                position: "front",
                images: [
                  {
                    id: uploadResult.id,
                    x: 0,
                    y: 0,
                    scale: 1,
                    angle: 0
                  }
                ]
              }
            ]
          }
        }
      };
      
      // Create the product
      const product = await this.createProduct(shopId, productData) as { 
        id: string; 
        title: string; 
        images: { src: string }[];
        variants: any[];
      };
      
      // Return product information
      return {
        success: true,
        product_id: product.id,
        title: product.title,
        preview_url: product.images[0]?.src || "",
        variants: product.variants,
        message: `Successfully created ${festivalName} ${productType}`
      };
    } catch (error) {
      console.error('Error creating festival product:', error);
      return {
        success: false,
        message: 'Failed to create festival product',
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
}

// Create and export a singleton instance
export const printifyService = new PrintifyService(PRINTIFY_API_TOKEN);