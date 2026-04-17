const pool = require("./pool.js");

async function createNewUser(
  firstname,
  lastname,
  dateOfBirth,
  gender,
  email,
  password,
) {
  try {
    await pool.query(
      "INSERT INTO users (firstname, lastname, date_of_birth, gender, email, password) VALUES ($1, $2, $3, $4, $5, $6)",
      [firstname, lastname, dateOfBirth, gender, email, password],
    );
  } catch (err) {
    throw err;
  }
}

async function getUserPosts(userId) {
  try {
    const { rows } = await pool.query(
      "SELECT posts.*, users.id AS author_id, users.firstname, users.lastname FROM posts JOIN users ON posts.user_id = users.id WHERE user_id = $1",
      [userId],
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

async function createNewPost(content, userId, imageUrl) {
  try {
    await pool.query(
      "INSERT INTO posts (content, created_at, user_id, image_url) VALUES ($1, NOW(), $2, $3)",
      [content, userId, imageUrl],
    );
  } catch (err) {
    throw err;
  }
}

async function getPostComments(postId) {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM comments WHERE post_id = $1",
      [postId],
    );

    return rows;
  } catch (err) {
    console.log(err);
  }
}

async function createNewComment(postId, userId, content) {
  try {
    await pool.query(
      "INSERT INTO comments (post_id, user_id, created_at, content) VALUES ($1, $2, NOW(), $3)",
      [postId, userId, content],
    );
  } catch (err) {
    return err;
  }
}

async function createNewLike(postId, userId) {
  try {
    await pool.query("INSERT INTO likes (post_id, user_id) VALUES ($1, $2)", [
      postId,
      userId,
    ]);
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

async function deleteLike(postId, userId) {
  try {
    await pool.query("DELETE FROM likes WHERE post_id = $1 AND user_id = $2", [
      postId,
      userId,
    ]);
  } catch (err) {
    console.log(err);
  }
}

async function getLike(postId, userId) {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM likes WHERE post_id = $1 AND user_id = $2",
      [postId, userId],
    );

    return rows[0];
  } catch (err) {
    throw err;
  }
}

async function getOtherUsers(userId) {
  try {
    const { rows } = await pool.query(
      "SELECT id, firstname, lastname, profile_picture_url FROM users WHERE id <> $1",
      [userId],
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

async function getUserInvitations(userId) {
  try {
    const { rows } = await pool.query(
      "SELECT invitations.id, users.id AS user_id, users.firstname, users.lastname, users.profile_picture_url FROM invitations JOIN users ON invitations.invitation_sender_id = users.id WHERE invitations.user_id = $1",
      [userId],
    );
    return rows;
  } catch (err) {
    throw err;
  }
}

async function createNewInvitation(senderId, receiverId) {
  try {
    await pool.query(
      "INSERT INTO invitations (user_id, invitation_sender_id) VALUES ($1, $2)",
      [receiverId, senderId],
    );
  } catch (err) {
    throw err;
  }
}

async function deleteOneInvitation(invitationId) {
  try {
    await pool.query("DELETE FROM invitations WHERE id = $1", [invitationId]);
  } catch (err) {
    throw err;
  }
}

async function getUserFriends(userId) {
  try {
    const { rows } = await pool.query(
      "SELECT friends.id, users.firstname, users.lastname FROM friends JOIN users ON friends.friend_id = users.id WHERE user_id = $1",
      [userId],
    );

    return rows;
  } catch (err) {
    throw err;
  }
}

async function deleteOneFriend(friendId) {
  try {
    await pool.query("DELETE FROM friends WHERE id = $1", [friendId]);
  } catch (err) {
    throw err;
  }
}

async function createNewFriend(userId, friendId) {
  try {
    await pool.query(
      "INSERT INTO friends(user_id, friend_id) VALUES ($1, $2)",
      [userId, friendId],
    );
  } catch (err) {
    throw err;
  }
}

async function getPostsAll() {
  try {
    const { rows } = await pool.query(
      "SELECT posts.*, users.id AS author_id, users.firstname, users.lastname, users.profile_picture_url FROM posts JOIN users ON posts.user_id = users.id",
    );

    return rows;
  } catch (err) {
    throw err;
  }
}

async function getOnePost(postId) {
  try {
    const { rows } = await pool.query(
      "SELECT posts.*, users.id, users.firstname, users.lastname FROM posts JOIN users ON posts.user_id = users.id WHERE posts.id = $1",
      [postId],
    );
    const post = rows[0];

    return post;
  } catch (err) {
    throw err;
  }
}

async function getOneUser(userId) {
  try {
    const { rows } = await pool.query(
      "SELECT firstname, lastname, profile_picture_url, bio, date_of_birth, gender, living_city FROM users WHERE id =$1",
      [userId],
    );

    const user = rows[0];

    return user;
  } catch (err) {
    throw err;
  }
}

async function getOneCommentResponses(commentId) {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM comments_responses WHERE comment_id = $1",
      [commentId],
    );

    return rows;
  } catch (err) {
    throw err;
  }
}

async function createNewCommentResponse(content, commentId) {
  try {
    const { rows } = await pool.query(
      "INSERT INTO comments_responses (content, comment_id, created_at) VALUES ($1, $2, now()) RETURNING *",
      [content, commentId],
    );
    const newResponse = rows[0];
    return newResponse;
  } catch (err) {
    throw err;
  }
}

async function deleteOneCommentResponse(responseId) {
  try {
    const { rows } = await pool.query(
      "DELETE FROM comments_responses WHERE id = $1 RETURNING *",
      [responseId],
    );

    const deletedResponse = rows[0];
    return deletedResponse;
  } catch (err) {
    throw err;
  }
}

async function deleteOnePost(postId) {
  try {
    const { rows } = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [postId],
    );
    const deletedPost = rows[0];
    return deletedPost;
  } catch (err) {
    console.log(err);
  }
}

async function updatePost(postId, newContent, newImageUrl) {
  const { rows } = await pool.query(
    "UPDATE posts SET content=$1, image_url=$2 WHERE id=$3 RETURNING *",
    [newContent, newImageUrl, postId],
  );

  const updatedPost = rows[0];

  return updatedPost;
}

async function getAllResponses() {
  const { rows } = await pool.query("SELECT * FROM responses");

  return rows;
}

async function getPostResponses(postId) {
  const { rows } = await pool.query(
    "SELECT * FROM responses WHERE post_id = $1",
    [postId],
  );

  return rows;
}

async function createNewResponse(content, userId, postId, parentId) {
  if (parentId) {
    const { rows } = await pool.query(
      "INSERT INTO responses (content, user_id, post_id, parent_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [content, userId, postId, parentId],
    );

    return rows[0];
  }

  const { rows } = await pool.query(
    "INSERT INTO responses (content, user_id, post_id) VALUES ($1, $2, $3) RETURNING *",
    [content, userId, postId],
  );

  return rows[0];
}

async function deleteOneResponse(responseId) {
  const { rows } = await pool.query(
    "DELETE FROM responses WHERE id = $1 RETURNING *",
    [responseId],
  );

  return rows[0];
}

async function updateResponse(responseId, newContent) {
  const { rows } = await pool.query(
    "UPDATE responses SET content = $2 WHERE id = $1 RETURNING *",
    [responseId, newContent],
  );

  return rows[0];
}

module.exports = {
  createNewUser,
  getUserPosts,
  createNewPost,
  getPostComments,
  createNewComment,
  createNewLike,
  deleteLike,
  getLike,
  getOtherUsers,
  getUserInvitations,
  createNewInvitation,
  deleteOneInvitation,
  getUserFriends,
  deleteOneFriend,
  createNewFriend,
  getPostsAll,
  getOnePost,
  getOneUser,
  getOneCommentResponses,
  createNewCommentResponse,
  deleteOneCommentResponse,
  deleteOnePost,
  updatePost,
  getAllResponses,
  getPostResponses,
  deleteOneResponse,
  updateResponse,
  createNewResponse,
};
