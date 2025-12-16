export const successResponse = (message, data) => {
  return {
    success: true,
    message: message,
    data: data,
    err: {},
  };
};

export const customErrorResponse = (error) => {
  return {
    success: false,
    message: error.message || "Something went wrong",
    data: {},
  };
};
