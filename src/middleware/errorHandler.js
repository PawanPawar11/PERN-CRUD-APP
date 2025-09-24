const errorHandler = (err, req, res, next) => {
  console.log("Error stack is: ", err.stack);

  res.status(500).json({
    status: 500,
    message: "Sorry, something went wrong! ☹️",
    error: err.message,
  });
};

export default errorHandler;
