export const apiUrl = "http://localhost:8080";

export async function createUser(
  firstname,
  lastname,
  dateOfBirth,
  email,
  password,
  gender,
) {
  try {
    const response = await fetch(`${apiUrl}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        firstname,
        lastname,
        dateOfBirth,
        email,
        password,
        gender,
      }),
    });
    return response.status;
  } catch (err) {
    console.log(err);
  }
}

export async function authenticateUser(email, password) {
  try {
    const response = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const { token } = data;

      localStorage.setItem("dadinaut_social_media_auth_token", token);
    }

    return { status: response.status };
  } catch (err) {
    console.log(err);
  }
}

export async function isTokenValid() {
  const response = await fetch(`${apiUrl}/api/auth/verify`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      token: localStorage.getItem("dadinaut_social_media_auth_token"),
    }),
  });

  return response.status === 200;
}

export const createPost = async (content) => {
  const response = await fetch(`${apiUrl}/api/posts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      content,
    }),
  });

  console.log(response);
};

export async function getUserPosts(userId) {
  const response = await fetch(`${apiUrl}/api/posts?userId=${userId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
  });

  const data = await response.json();
  const { posts } = data;

  return posts;
}

export async function getUserInfos() {
  const response = await fetch(`${apiUrl}/api/users/me`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
  });

  const data = await response.json();

  return data.user;
}

export async function getPostComments(postId) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}/comments`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    const data = await response.json();

    return data.comments;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function createComment(postId, comment) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        comment,
      }),
    });
    console.log(response);
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function removeLike(postId) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}/like`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function likePost(postId) {
  try {
    await fetch(`${apiUrl}/api/posts/${postId}/like`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
        "Content-type": "application/json",
      },
    });
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function isPostAlreadyLiked(postId) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}/like`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    return response.status === 200;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function getAllUsers() {
  try {
    const response = await fetch(`${apiUrl}/api/users`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    const data = await response.json();
    return data.users;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function isUserFriend(potentialFriendId) {
  try {
    const response = await fetch(`${apiUrl}/api/users/friendship/verify`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        potentialFriendId,
      }),
    });

    return response.status === 200;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function getUserInvitations() {
  try {
    const response = await fetch(`${apiUrl}/api/invitations`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    const data = await response.json();
    return data.invitations;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function getUserFriends() {
  try {
    const response = await fetch(`${apiUrl}/api/friends`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    const data = await response.json();
    return data.friends;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function addNewFriend(friendId) {
  try {
    const response = await fetch(`${apiUrl}/api/friends`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
      body: JSON.stringify({
        friendId,
      }),
    });
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function removeFriend(friendId) {
  try {
    const response = await fetch(`${apiUrl}/api/friends/${friendId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });
  } catch (err) {
    console.log(err);
  }
}

export async function sendInvitation(receiverId) {
  try {
    const response = await fetch(`${apiUrl}/api/invitations`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
      body: JSON.stringify({
        receiverId,
      }),
    });
  } catch (err) {
    console.log(err);
  }
}

export async function deleteOneInvitation(invitationId) {
  try {
    const response = await fetch(`${apiUrl}/api/invitations/${invitationId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });
  } catch (err) {
    console.log(err);
  }
}

export async function getAllPosts() {
  try {
    const response = await fetch(`${apiUrl}/api/posts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });
    const data = await response.json();

    return data.posts;
  } catch (err) {
    // CONSOLE LOG
    console.log(err);
  }
}

export async function getPost(postId) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    const data = await response.json();
    return data.post;
  } catch (err) {
    console.log(err);
  }
}

export async function getUser(userId) {
  const response = await fetch(`${apiUrl}/api/users/${userId}`, {
    headers: {
      "Content-type": "application/json",
    },
  });

  const { user } = await response.json();
  return user;
}

export async function getCommentResponses(postId, commentId) {
  try {
    const response = await fetch(
      `${apiUrl}/api/posts/${postId}/comments/${commentId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
        },
      },
    );

    const data = await response.json();
    console.log(data);
    return data.responses;
  } catch (err) {
    console.log(err);
  }
}

export async function deleteOnePost(postId) {
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
    });

    return response;
  } catch (err) {
    console.log(err);
  }
}

export async function updatePost(postId, newContent) {
  console.log("From query: ", newContent);
  try {
    const response = await fetch(`${apiUrl}/api/posts/${postId}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
      },
      body: JSON.stringify({
        newContent,
      }),
    });

    return response.status;
  } catch (err) {
    console.log(err);
  }
}

export async function createNewResponse(content, postId, parentId) {
  const response = await fetch(`${apiUrl}/api/responses`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
    body: JSON.stringify({
      content,
      postId,
      parentId: parentId,
    }),
  });

  return response.status;
}

export async function getPostResponses(postId) {
  const response = await fetch(`${apiUrl}/api/responses?post_id=${postId}`, {
    headers: {
      Authorization: `${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
  });

  const data = response.json();
  return data.responses;
}

export async function deleteOneResponse(responseId) {
  const response = await fetch(`${apiUrl}/api/responses/${responseId}`, {
    method: "DELETE",
    headers: {
      Authorization: `${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
  });

  return response.status;
}

export async function updateResponse(responseId, newContent) {
  const response = await fetch(`${apiUrl}/api/responses/${responseId}`, {
    method: "PATCH",
    headers: {
      "Content-type": "application/json",
      Authorization: `${localStorage.getItem("dadinaut_social_media_auth_token")}`,
    },
    body: JSON.stringify({
      newContent,
    }),
  });

  return response.status;
}

// export async function getUserFriends() {
//   const response = await fetch(`${apiUrl}/api/friends`, {
//     headers: {
//       Authorization: `${localStorage.getItem("dadinaut_social_media_auth_token")}`,
//     },
//   });

//   const data = await response.json();
//   return data.friends;
// }
