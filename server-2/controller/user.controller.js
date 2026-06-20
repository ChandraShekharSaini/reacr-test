export const SignUp = (req, res, next) => {
  try {
    res.status(201).json({
      message: "I am good",
    });
  } catch (error) {
    next(error.message);
  }
};
