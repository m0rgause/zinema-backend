/**
 * Base API Response structure
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ErrorDetails;
  message?: string;
  timestamp?: string;
}

/**
 * Paginated API Response
 */
export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  error?: ErrorDetails;
  message?: string;
  timestamp?: string;
}

/**
 * Error Details structure
 */
export interface ErrorDetails {
  code: string;
  message: string;
  details?: Record<string, any>;
  stack?: string;
}

/**
 * Success Response (for operations without data)
 */
export interface SuccessResponse {
  success: true;
  message: string;
  timestamp?: string;
}

/**
 * Error Response
 */
export interface ErrorResponse {
  success: false;
  error: ErrorDetails;
  timestamp?: string;
}

/**
 * Validation Error Response
 */
export interface ValidationErrorResponse {
  success: false;
  error: {
    code: "VALIDATION_ERROR";
    message: string;
    fields: Array<{
      field: string;
      message: string;
    }>;
  };
  timestamp?: string;
}
