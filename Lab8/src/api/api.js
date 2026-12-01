const MOCK_SERVER_URL = "https://2ed0ede1-ed65-4a97-870c-896daa36b457.mock.pstmn.io";

async function request(path, options) {
  const response = await fetch(`${MOCK_SERVER_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} on ${options?.method ?? "GET"} ${path}`);
  }
  return response;
}

function postJson(path, data) {
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export const getAllPosts = async () => {
  try {
    const response = await request("/posts");
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    throw error;
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postRes, commentsRes] = await Promise.all([
      request(`/posts/${postId}`),
      request(`/posts/${postId}/comments`),
    ]);
    const [post, comments] = await Promise.all([
      postRes.json(),
      commentsRes.json(),
    ]);
    return { post, comments };
  } catch (error) {
    console.error(`Failed to fetch details for post ${postId}:`, error);
    throw error;
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await postJson("/posts", newPostData);
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error("Failed to create post:", error);
    throw error;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await postJson(`/posts/${postId}/comments`, newCommentData);
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error(`Failed to create comment for post ${postId}:`, error);
    throw error;
  }
};
