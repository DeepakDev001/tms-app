import { createAsyncThunk } from "@reduxjs/toolkit";
import { base_url } from "../../../../../environment";
import { all_api_endpoit } from "../../../../../feture-module/api/all_api";
import { getAuthHeader } from "../../../../util/getAuthHeader";
import { addProductLocal, updateProductLocal, removeProductLocal } from "../../slices/product/productSlice";

const api = all_api_endpoit;

// === Save Product (Create or Edit)
export const saveProduct = createAsyncThunk(
  "product/saveProduct",
  async (productData, { dispatch, rejectWithValue }) => {
    try {
      const isEdit = !!productData._id;
      const url = isEdit
        ? `${base_url}${api.editProduct}${productData._id}`
        : `${base_url}${api.createProduct}`;
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
        body: JSON.stringify(productData),
      });

      const result = await response.json();
      if (!response.ok) return rejectWithValue(result.message || "Failed to save product");

      if (isEdit) dispatch(updateProductLocal(result.data));
      else dispatch(addProductLocal(result.data));

      return result.data;
    } catch (err) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// === Fetch All Products
export const fetchProductList = createAsyncThunk(
  "product/fetchProductList",
  async (page = 1, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${base_url}${api.listProduct}?page=${page}&limit=10`,
        {
          method: "GET",
          headers: getAuthHeader(),
        }
      );

      const result = await response.json();
      if (!response.ok) return rejectWithValue(result.message || "Failed to fetch products");

      return { productList: result.data, page: result.page, totalPages: result.totalPages };
    } catch (err) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// === Fetch Product By ID
export const fetchProductById = createAsyncThunk(
  "product/fetchProductById",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${base_url}${api.listProductGetById}${productId}`, {
        method: "GET",
        headers: getAuthHeader(),
      });

      const result = await response.json();
      if (!response.ok) return rejectWithValue(result.message || "Failed to fetch product");

      return result.data;
    } catch (err) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);

// === Delete Product
export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (productId, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(`${base_url}${api.deleteProduct}${productId}`, {
        method: "DELETE",
        headers: getAuthHeader(),
      });

      const result = await response.json();
      if (!response.ok) return rejectWithValue(result.message || "Failed to delete product");

      dispatch(removeProductLocal(productId));
      return { productId, message: result.message || "Product deleted successfully" };
    } catch (err) {
      return rejectWithValue(err.message || "Unexpected error");
    }
  }
);
