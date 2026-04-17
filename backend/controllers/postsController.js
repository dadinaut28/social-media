const {
  getUserPosts,
  createNewPost,
  getPostComments,
  createNewComment,
  createNewLike,
  deleteLike,
  getLike,
  getPostsAll,
  getOnePost,
  getOneCommentResponses,
  createNewCommentResponse,
  deleteOnePost,
  updatePost,
} = require("../db/queries");

async function getPosts(req, res) {
  try {
    // to filter posts by user
    const { userId } = req.query;

    if (userId) {
      const posts = await getUserPosts(userId);
      return res.status(200).json({
        posts,
      });
    }

    const posts = await getPostsAll();

    res.status(200).json({
      posts,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !!",
    });
  }
}

async function createPost(req, res) {
  try {
    const { content, imageUrl } = req.body;

    const userId = req.user.id;
    // Set image url to null in the case post don't have image
    const url = imageUrl ? imageUrl : "NULL";
    await createNewPost(content, userId, url);

    res.status(200).json({
      message: "Le poste a été créé avec succès !",
    });
  } catch (err) {
    console.log(err);
    res.status(400).json({
      message: "Veuillez vérifier les entrées et réessayez !",
    });
  }
}

async function getComments(req, res) {
  try {
    const { postId } = req.params;

    if (Number.isNaN(Number(postId))) {
      return res.status(400).json({
        message: "Error !!",
      });
    }

    const comments = await getPostComments(postId);

    res.status(200).json({
      comments,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !",
    });
  }
}

async function postComment(req, res) {
  try {
    const { postId } = req.params;
    const userId = req.user.id;
    const { comment } = req.body;

    await createNewComment(postId, userId, comment);

    res.status(200).json({
      message: "Le commentaire a bien été créé !",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !!",
    });
  }
}

async function likePost(req, res) {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    await createNewLike(postId, userId);

    res.json({
      message: "Le poste a bien été liké",
    });
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !!",
    });
  }
}

async function removeLike(req, res) {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    await deleteLike(postId, userId);

    res.status(200).json({
      message: "Le like a bien été retiré !!",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !!",
    });
  }
}

// Verify if the connected user have already liked a post
async function verifyLike(req, res) {
  const { postId } = req.params;
  const userId = req.user.id;
  try {
    const like = await getLike(postId, userId);

    if (!like) {
      res.status(404).json({
        message: "L'utilisateur n'a pas encore liké le post !",
      });
    } else {
      res.status(200).json({
        message: "Le post a déjà été liké par l'utilisateur !",
      });
    }
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
    res.status(500).json({
      message: "Une erreur s'est produite !!",
    });
  }
}

async function getAllPosts(req, res) {
  try {
    const posts = await getPostsAll();
    res.status(200).json({
      posts,
    });
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
}

async function getPost(req, res) {
  try {
    const { postId } = req.params;
    const post = await getOnePost(postId);

    res.status(200).json({
      post,
    });
  } catch (err) {
    console.log(err);
    res.sendStatus(500);
  }
}

async function getCommentsResponses(req, res) {
  try {
    const { commentId } = req.params;
    console.log(commentId);

    const responses = await getOneCommentResponses(commentId);

    if (!responses) {
      return res.status(404).json({
        message: "Comment with this id has not been found !",
      });
    }

    res.status(200).json({
      message: "Comments responses returned successfully !",
      responses,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function postNewCommentResponse(req, res) {
  try {
    const { commentId } = req.params;
    const { content } = req.body;

    const newResponse = await createNewCommentResponse(content, commentId);

    res.status(201).json({
      message: "New comment response created successfully !",
      newResponse,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function deletePost(req, res) {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const post = await getOnePost(id);

    if (!post) {
      return res.status(404).json({
        message: `Post with id ${id} has not been found !`,
      });
    }

    if (post.user_id !== userId) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const deletedPost = await deleteOnePost(id);

    res.status(200).json({
      message: "Post deleted successfully !",
      deletedPost,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server error",
    });
  }
}

async function patchPost(req, res) {
  try {
    console.log(req.body);
    const { newContent, newImageUrl } = req.body;
    // Requesting user id
    const userId = req.user.id;
    const { id } = req.params;

    const post = await getOnePost(id);

    if (!post) {
      return res.status(404).json({
        message: `Post with id ${id} has not been found !`,
      });
    }
    // Case user requesting is not the post author
    if (post.user_id !== userId) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const updatedPost = await updatePost(id, newContent, post.image_url);

    res.status(200).json({
      message: "Post updated successfully !",
      updatedPost,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal Server error",
    });
  }
}

module.exports = {
  getPosts,
  createPost,
  deletePost,
  patchPost,
  getComments,
  postComment,
  likePost,
  removeLike,
  verifyLike,
  getAllPosts,
  getPost,
  getCommentsResponses,
  postNewCommentResponse,
};
