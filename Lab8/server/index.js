const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const posts = [];
const commentsByPostId = {};
let nextPostId = 1;

/** Find a post by route :id, sending 404 if not found. */
function getPostOr404(req, res) {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Post not found" });
    return null;
  }
  return { id, index, post: posts[index] };
}

app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

app.get("/posts/:id", (req, res) => {
  const found = getPostOr404(req, res);
  if (!found) return;
  res.status(200).json(found.post);
});

app.post("/posts", (req, res) => {
  const body = req.body ?? {};
  const name = body.name ?? body.title;
  const { content } = body;

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  const post = { id: nextPostId++, name, content };
  posts.push(post);
  commentsByPostId[post.id] = [];

  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const found = getPostOr404(req, res);
  if (!found) return;

  const body = req.body ?? {};
  const incomingName = body.name ?? body.title;

  if (incomingName !== undefined) {
    found.post.name = incomingName;
  }
  if (body.content !== undefined) {
    found.post.content = body.content;
  }

  res.status(200).json(found.post);
});

app.delete("/posts/:id", (req, res) => {
  const found = getPostOr404(req, res);
  if (!found) return;

  const [deleted] = posts.splice(found.index, 1);
  delete commentsByPostId[found.id];

  res.status(200).json(deleted);
});

app.get("/posts/:id/comments", (req, res) => {
  const found = getPostOr404(req, res);
  if (!found) return;

  res.status(200).json(commentsByPostId[found.id] || []);
});

app.post("/posts/:id/comments", (req, res) => {
  const found = getPostOr404(req, res);
  if (!found) return;

  const body = req.body ?? {};
  const { comment } = body;

  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  const newComment = { comment };
  commentsByPostId[found.id].push(newComment);

  res.status(201).json(newComment);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
