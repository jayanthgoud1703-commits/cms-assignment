const Page = require("../models/Page");

const getPages = async (req, res) => {
  const pages = await Page.find().sort({ createdAt: -1 });

  res.json(pages);
};

const getPage = async (req, res) => {
  const page = await Page.findById(req.params.id);

  if (!page) {
    return res.status(404).json({
      message: "Page not found",
    });
  }

  res.json(page);
};

const createPage = async (req, res) => {
  const page = await Page.create(req.body);

  res.status(201).json(page);
};

const updatePage = async (req, res) => {
  const page = await Page.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
    }
  );

  res.json(page);
};

const deletePage = async (req, res) => {
  await Page.findByIdAndDelete(req.params.id);

  res.json({
    message: "Page deleted",
  });
};

module.exports = {
  getPages,
  getPage,
  createPage,
  updatePage,
  deletePage,
};