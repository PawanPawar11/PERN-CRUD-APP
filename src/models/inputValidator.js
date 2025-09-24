import Joi from "joi";

const userSchema = Joi.object({
  username: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().max(50).required(),
});

const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      // the return keyword here is very important. If you don't put the return keyword, then it will be show the error message but it will
      // still insert the record within the table. If you don't want to insert the record in the table then add the return word, otherwise
      // only the error message will be displayed but the data will still get inserted in table.
      status: 400,
      message: error.details[0].message,
    });
  }
  // if you don't put the return keyword then it will show the error message and execute the next() function, the next function will insert
  // the invalid record due to not using returning the user at the time when his credentials were wrong.
  // the next() function will get executed if you don't put the return keyword.
  next();
};

export default validateUser;
