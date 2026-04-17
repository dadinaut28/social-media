const { getPost } = require("../../frontend/src/queries");
const {
  createNewResponse,
  deleteOneResponse,
  getAllResponses,
  getPostResponses,
  updateResponse,
  getOnePost,
} = require("../db/queries");

async function getResponses(req, res) {
  try {
    const { post_id } = req.query;

    if (post_id) {
      const post = await getOnePost(post_id);

      if (!post) {
        return res.status(404).json({
          message: `Post with id ${post_id} has not been found !`,
        });
      }

      const responses = await getPostResponses(post_id);
      return res.status(200).json({
        message: "Responses returned successfully !",
        responses,
      });
    }

    const responses = await getAllResponses();
    res.status(200).json({
      message: "Responses returned successfully !",
      responses,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal server error !",
    });
  }
}

async function postResponse(req, res) {
  try {
    const { content, parentId, postId } = req.body;
    const userId = req.user.id;

    if (parentId) {
      const newResponse = await createNewResponse(
        content,
        userId,
        postId,
        parentId,
      );

      return res.status(201).json({
        message: "New response created successfully !",
        newResponse,
      });
    }
    const newResponse = await createNewResponse(content, userId, postId);

    return res.status(201).json({
      message: "New response created successfully !",
      newResponse,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal server error !",
    });
  }
}

async function deleteResponse(req, res) {
  try {
    const { id } = req.params;
    const deletedResponse = await deleteOneResponse(id);

    if (!deletedResponse) {
      return res.status(404).json({
        message: `Response with id ${id} has not been found !`,
      });
    }

    res.status(200).json({
      message: "Post deleted successfully !",
      deletedResponse,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal server error !",
    });
  }
}

async function patchResponse(req, res) {
  try {
    const { id } = req.params;
    const { newContent } = req.body;

    const updatedResponse = await updateResponse(id, newContent);

    if (!updatedResponse) {
      return res.status(404).json({
        message: `Response with id ${id} has not been found !`,
      });
    }

    res.status(200).json({
      message: "Response updated successfully !",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal server error !",
    });
  }
}

module.exports = {
  postResponse,
  getResponses,
  deleteResponse,
  patchResponse,
};
